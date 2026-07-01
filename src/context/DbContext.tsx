import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { 
  User, 
  onAuthStateChanged, 
  signInWithPopup, 
  signOut 
} from 'firebase/auth';
import { 
  collection, 
  doc, 
  onSnapshot, 
  setDoc, 
  deleteDoc, 
  getDoc,
  getDocs
} from 'firebase/firestore';
import { auth, db, googleProvider, isUserAdmin, handleFirestoreError, OperationType } from '../lib/firebase';

// Raw backup datasets to seed Firestore if empty
import { PHOTOGRAPHY_DATA, DRAWINGS_DATA, GalleryImage } from '../data/galleryData';
import { WRITINGS_DATA, WritingItem } from '../data/writingsData';

export interface CVProfile {
  name: string;
  role: string;
  affiliation: string;
  researchDomain: string;
  supervisors: string;
  languages: string;
  coordinates: string;
  timelineRegistration: string;
  timelineSubmission: string;
  avatarUrl?: string;
}

export interface CVSimpleBlock {
  id: string;
  type: 'present-role' | 'publication' | 'experience' | 'qualification' | 'achievement' | 'conference' | 'skill';
  title: string;
  subtitle: string;
  date: string;
  desc: string;
  meta?: string;
}

export interface Announcement {
  id: string;
  date: string;
  title: string;
  desc: string;
  targetPage: string;
}

export interface SiteSettings {
  homeHeaderTitle: string;
  homeHeaderDesc: string;
  photoHeaderDesc: string;
  drawingsHeaderDesc: string;
  writingsHeaderDesc: string;

  // Header / Branding fields:
  headerBrandLogo?: string;
  headerBrandName?: string;
  headerBrandSub?: string;

  // Page Hero Image background URLs:
  homeHeroBg?: string;
  cvHeroBg?: string;
  photoHeroBg?: string;
  drawingsHeroBg?: string;
  writingsHeroBg?: string;

  // Page Hero Titles & Descriptions:
  cvHeaderTitle?: string;
  cvHeaderDesc?: string;
  photoHeaderTitle?: string;
  drawingsHeaderTitle?: string;
  writingsHeaderTitle?: string;

  // Page Intro card content:
  welcomeTitle?: string;
  welcomeDesc?: string;
}

interface DbContextType {
  // Auth
  user: User | null;
  isAdmin: boolean;
  editModeActive: boolean;
  setEditModeActive: (active: boolean) => void;
  authLoading: boolean;
  loginWithGoogle: () => Promise<void>;
  logoutUser: () => Promise<void>;
  authError: string | null;
  setAuthError: (error: string | null) => void;

  // Site Settings Tab controller
  siteSettingsTab: 'branding' | 'heroes' | null;
  setSiteSettingsTab: (tab: 'branding' | 'heroes' | null) => void;

  // Firestore States
  gallery: GalleryImage[];
  writings: WritingItem[];
  announcements: Announcement[];
  cvProfile: CVProfile | null;
  cvSections: CVSimpleBlock[];
  siteSettings: SiteSettings | null;
  dbLoading: boolean;

  // Mutator Actions
  saveGalleryItem: (item: GalleryImage) => Promise<void>;
  deleteGalleryItem: (id: string) => Promise<void>;
  saveWritingItem: (item: WritingItem) => Promise<void>;
  deleteWritingItem: (id: string) => Promise<void>;
  saveAnnouncement: (item: Announcement) => Promise<void>;
  deleteAnnouncement: (id: string) => Promise<void>;
  saveCVProfile: (profile: CVProfile) => Promise<void>;
  saveCVSectionItem: (item: CVSimpleBlock) => Promise<void>;
  deleteCVSectionItem: (id: string) => Promise<void>;
  saveSiteSettings: (settings: SiteSettings) => Promise<void>;
}

const DbContext = createContext<DbContextType | undefined>(undefined);

export const DbProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [editModeActive, setEditModeActive] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [siteSettingsTab, setSiteSettingsTab] = useState<'branding' | 'heroes' | null>(null);

  // Firestore values initialized with standard fallbacks
  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [writings, setWritings] = useState<WritingItem[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [cvProfile, setCvProfile] = useState<CVProfile | null>(null);
  const [cvSections, setCvSections] = useState<CVSimpleBlock[]>([]);
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null);
  const [dbLoading, setDbLoading] = useState(true);

  // Auth monitoring effect
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (usr) => {
      if (usr) {
        const isEmailAdmin = isUserAdmin(usr.email, usr.emailVerified);
        if (!isEmailAdmin) {
          setUser(null);
          setIsAdmin(false);
          setEditModeActive(false);
          setAuthError('Access Denied: Only manjuoffi@gmail.com is authorized to log in.');
          try {
            await signOut(auth);
          } catch (signOutErr) {
            console.error('Error signing out unauthorized user:', signOutErr);
          }
        } else {
          setUser(usr);
          setIsAdmin(true);
          setAuthError(null);
        }
      } else {
        setUser(null);
        setIsAdmin(false);
        setEditModeActive(false);
      }
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const loginWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.error('Google Sign-In fails:', err);
    }
  };

  const logoutUser = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error('Sign-out fails:', err);
    }
  };

  // Seeding system to guarantee non-empty portfolio experience on clean Firebase database setup
  const seedDatabaseIfNeeded = useCallback(async () => {
    try {
      // 1. Check & Seed Gallery
      const gallerySnap = await getDocs(collection(db, 'gallery'));
      if (gallerySnap.empty) {
        console.log('Seeding gallery database...');
        const allLocal = [...PHOTOGRAPHY_DATA, ...DRAWINGS_DATA];
        for (const item of allLocal) {
          await setDoc(doc(db, 'gallery', item.id), item);
        }
      }

      // 2. Check & Seed Writings
      const writingsSnap = await getDocs(collection(db, 'writings'));
      if (writingsSnap.empty) {
        console.log('Seeding writings database collection...');
        for (const item of WRITINGS_DATA) {
          await setDoc(doc(db, 'writings', item.id), item);
        }
      }

      // 3. Check & Seed Announcements
      const announcementsSnap = await getDocs(collection(db, 'announcements'));
      if (announcementsSnap.empty) {
        console.log('Seeding announcements database...');
        const defaultAnns: Announcement[] = [
          {
            id: 'ann-1',
            date: 'May 2026',
            title: 'New Sketch Series Uploaded',
            desc: 'An ink perspective architectural rendering and Fibonacci spiral drawings have been added to the Drawings portfolio.',
            targetPage: 'drawings'
          },
          {
            id: 'ann-2',
            date: 'April 2026',
            title: 'Bounds paper accepted for publication',
            desc: 'Our derivation "Orthogonality and Singular integral Bounds of Jacobi Polynomials" has been accepted. Check out the math proof outlines in the writings section.',
            targetPage: 'writings'
          }
        ];
        for (const item of defaultAnns) {
          await setDoc(doc(db, 'announcements', item.id), item);
        }
      }

      // 4. Check & Seed CV Profile
      const cvProfileDoc = await getDoc(doc(db, 'cv', 'profile'));
      if (!cvProfileDoc.exists()) {
        console.log('Seeding CV profile sidebar...');
        const defaultProfile: CVProfile = {
          name: 'Manjunatha P.',
          role: 'Senior Research Fellow',
          affiliation: 'Department of Mathematics, University Campus',
          researchDomain: 'Properties of Special Functions, Generalized Hypergeometric Polynomials Orthogonality, and Symmetrical Differential Bounds.',
          supervisors: 'Dr. R. Acharya (Principal Supervisor)\nDr. S. Kanth (Co-Supervisor)',
          languages: 'Kannada (Primary Native), English (Academic Fluency).',
          coordinates: 'manjuoffi@gmail.com\nmanjunath.math@university.edu',
          timelineRegistration: 'Registration: July 2021',
          timelineSubmission: 'Submission Period: December 2026 (Expected)',
          avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300&h=300'
        };
        await setDoc(doc(db, 'cv', 'profile'), defaultProfile);
      }

      // 5. Check & Seed CV Sections
      const cvSectionsSnap = await getDocs(collection(db, 'cv', 'sections', 'items'));
      if (cvSectionsSnap.empty) {
        console.log('Seeding CV Section simple blocks...');
        const defaultBlocks: CVSimpleBlock[] = [
          {
            id: 'cv-present-role',
            type: 'present-role',
            title: 'Doctoral Research Fellow (Ph.D. Candidateship)',
            subtitle: 'University Mathematics Portal',
            date: 'July 2021 — Ongoing',
            desc: 'Examining boundaries for classical weight variants on the domain [-1, 1] under generalized hypergeometrics and orthogonal expansions. Focuses on producing bounded error margins in numerical PDE schemas.'
          },
          {
            id: 'cv-pub-1',
            type: 'publication',
            title: 'Orthogonality and Singular integral Bounds of Jacobi Polynomials',
            subtitle: 'Journal of Special Functions and Approximation Theory',
            date: 'April 2026',
            desc: 'Published in the Journal of Special Functions and Approximation Theory. Rigorously analyzes stationary phases and Darboux-Laplace estimations on unit boundaries.',
            meta: 'Journal Paper / Vol 42'
          },
          {
            id: 'cv-pub-2',
            type: 'publication',
            title: 'Asymptotics of Fractional Hypergeometric Operators on Hilbert Subspaces',
            subtitle: 'National Seminar on Advanced Algorithmic Geometry',
            date: 'July 2024',
            desc: 'Featured in the proceedings of the National Seminar on Advanced Algorithmic Geometry. Establishes convergence parameters for dual-singular kernels.',
            meta: 'Conference Series / Vol 11'
          },
          {
            id: 'cv-exp-1',
            type: 'experience',
            title: 'Senior Quantitative Analyst',
            subtitle: 'Algorithm Research Lab, Bangalore',
            date: 'Jan 2019 — June 2021',
            desc: 'Developed geometric modeling systems and numerical simulations to estimate complex risk variables. Implemented custom scripts in Python for parallel data crunching.'
          },
          {
            id: 'cv-qual-1',
            type: 'qualification',
            title: 'Master of Science (M.Sc.) — Pure Mathematics',
            subtitle: 'State University Campus',
            date: 'Class of 2018',
            desc: 'First Class with Distinction (Rank Holder) • State University Campus\nHypothesis/Thesis: "Boundary Analysis of Hypergeometric Orthogonal Expansions"'
          },
          {
            id: 'cv-qual-2',
            type: 'qualification',
            title: 'Bachelor of Science (B.Sc.) — Mathematics, Physics, Computer Science',
            subtitle: 'Sardar Patel Institute of Sciences, Sagar Division',
            date: 'Class of 2016',
            desc: 'Sardar Patel Institute of Sciences, Sagar Division'
          },
          {
            id: 'cv-ach-1',
            type: 'achievement',
            title: 'National Graduate Fellowship (SRF)',
            subtitle: 'Government Council of Scientific Research',
            date: '2023',
            desc: 'Government Council of Scientific Research'
          },
          {
            id: 'cv-ach-2',
            type: 'achievement',
            title: 'Best Presentation Award',
            subtitle: 'Symmetric Geometries Conference, Kochi',
            date: '2025',
            desc: 'Symmetric Geometries Conference, Kochi'
          },
          {
            id: 'cv-conf-1',
            type: 'conference',
            title: 'Annual Symposium on Advanced Mathematics (ASAM 2025)',
            subtitle: 'ASAM 2025',
            date: 'November 2025',
            desc: 'Spectral Decay Bounds for Boundary Kernels of Special Equations\nTalk on Dirichlet boundaries and asymptotes of Jacobi expansions.'
          },
          {
            id: 'cv-conf-2',
            type: 'conference',
            title: 'National Technical Seminar on Special Polynomial Equations',
            subtitle: 'Seminar',
            date: 'March 2024',
            desc: 'Convergence Parameters of Multi-Variable Hypergeometric Polynomials\nTalk on analytical solutions of Laplace-type integrals with high vertical vertical singular bounds.'
          },
          {
            id: 'cv-skill-1',
            type: 'skill',
            title: 'Languages & Math Scripting',
            subtitle: 'Python, Julia, MATLAB, LaTeX, Bash scripting',
            date: '',
            desc: ''
          },
          {
            id: 'cv-skill-2',
            type: 'skill',
            title: 'Automation, Testing, & Styling',
            subtitle: 'PyTest, Selenium automation, Tailwind CSS, Vite, React/TS',
            date: '',
            desc: ''
          }
        ];
        for (const item of defaultBlocks) {
          await setDoc(doc(db, 'cv', 'sections', 'items', item.id), item);
        }
      }

      // 6. Check & Seed Site settings
      const siteSettingsDoc = await getDoc(doc(db, 'siteSettings', 'texts'));
      if (!siteSettingsDoc.exists()) {
        console.log('Seeding site settings...');
        const defaultSettings: SiteSettings = {
          homeHeaderTitle: 'Symmetry in Motion',
          homeHeaderDesc: 'Academic Profile, Geometric Photography & Fine Art Pencil Sketches Portfolio of Manjunatha P.',
          photoHeaderDesc: 'This digital gallery maps natural geometries and quiet, rural spaces captured across Sagar, Heggodu, and Western South India.',
          drawingsHeaderDesc: 'This sketches folder tracks studies in perspective, logarithmic spirals, sacred geometry mandalas, and natural fractals.',
          writingsHeaderDesc: 'Welcome to my written directory. Here you will find peer-reviewed research drafts, solution keys, bilingual poems, and essays.',

          // Header / Branding:
          headerBrandLogo: 'M',
          headerBrandName: 'Manjunatha P.',
          headerBrandSub: 'ಮಂಜುನಾಥ ಪಿ. • SRF Math',

          // Hero Background URLs:
          homeHeroBg: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=1920&h=600',
          cvHeroBg: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=1920&h=650',
          photoHeroBg: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1920&h=600',
          drawingsHeroBg: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=1920&h=600',
          writingsHeroBg: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=1920&h=600',

          // Page Hero Titles:
          cvHeaderTitle: 'Curriculum Vitae',
          cvHeaderDesc: 'Academic Qualifications, Research Contributions, & Technical Competencies',
          photoHeaderTitle: 'Photography Portfolio',
          drawingsHeaderTitle: 'Graphite & Ink Sketches',
          writingsHeaderTitle: 'Selected Writings',

          // Page Intro Cards:
          welcomeTitle: 'Special Functions & Geometries',
          welcomeDesc: 'Explore the interlinking boundary of Jacobi orthogonality and visual symmetry. This portfolio showcases mathematical research along with physical expressions of geometry in pencil sketches and digital photography.'
        };
        await setDoc(doc(db, 'siteSettings', 'texts'), defaultSettings);
      }
    } catch (e) {
      console.warn('Silent issue seeding setup. Proceeding normally.', e);
    }
  }, []);

  // Listeners to pull data dynamically from Firestore
  useEffect(() => {
    // Run seed checking on component startup
    seedDatabaseIfNeeded().then(() => {
      // Sub 1: Gallery
      const unshGallery = onSnapshot(collection(db, 'gallery'), (snap) => {
        const list: GalleryImage[] = [];
        snap.forEach((doc) => {
          list.push(doc.data() as GalleryImage);
        });
        setGallery(list);
      }, (err) => {
        handleFirestoreError(err, OperationType.LIST, 'gallery');
      });

      // Sub 2: Writings
      const unshWritings = onSnapshot(collection(db, 'writings'), (snap) => {
        const list: WritingItem[] = [];
        snap.forEach((doc) => {
          list.push(doc.data() as WritingItem);
        });
        setWritings(list);
      }, (err) => {
        handleFirestoreError(err, OperationType.LIST, 'writings');
      });

      // Sub 3: Announcements
      const unshAnn = onSnapshot(collection(db, 'announcements'), (snap) => {
        const list: Announcement[] = [];
        snap.forEach((doc) => {
          list.push(doc.data() as Announcement);
        });
        setAnnouncements(list);
      }, (err) => {
        handleFirestoreError(err, OperationType.LIST, 'announcements');
      });

      // Sub 4: CV Profile
      const unshProfile = onSnapshot(doc(db, 'cv', 'profile'), (snapshot) => {
        if (snapshot.exists()) {
          setCvProfile(snapshot.data() as CVProfile);
        }
      }, (err) => {
        handleFirestoreError(err, OperationType.GET, 'cv/profile');
      });

      // Sub 5: CV Sections
      const unshCVSections = onSnapshot(collection(db, 'cv', 'sections', 'items'), (snap) => {
        const list: CVSimpleBlock[] = [];
        snap.forEach((doc) => {
          list.push(doc.data() as CVSimpleBlock);
        });
        setCvSections(list);
      }, (err) => {
        handleFirestoreError(err, OperationType.LIST, 'cv/sections/items');
      });

      // Sub 6: Site Settings text
      const unshSettings = onSnapshot(doc(db, 'siteSettings', 'texts'), (snapshot) => {
        if (snapshot.exists()) {
          setSiteSettings(snapshot.data() as SiteSettings);
        }
        setDbLoading(false);
      }, (err) => {
        handleFirestoreError(err, OperationType.GET, 'siteSettings/texts');
      });

      return () => {
        unshGallery();
        unshWritings();
        unshAnn();
        unshProfile();
        unshCVSections();
        unshSettings();
      };
    });
  }, [seedDatabaseIfNeeded]);

  // MUTATOR WRITERS (Administrators only allowed)
  const saveGalleryItem = async (item: GalleryImage) => {
    try {
      await setDoc(doc(db, 'gallery', item.id), item);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `gallery/${item.id}`);
    }
  };

  const deleteGalleryItem = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'gallery', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `gallery/${id}`);
    }
  };

  const saveWritingItem = async (item: WritingItem) => {
    try {
      await setDoc(doc(db, 'writings', item.id), item);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `writings/${item.id}`);
    }
  };

  const deleteWritingItem = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'writings', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `writings/${id}`);
    }
  };

  const saveAnnouncement = async (item: Announcement) => {
    try {
      await setDoc(doc(db, 'announcements', item.id), item);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `announcements/${item.id}`);
    }
  };

  const deleteAnnouncement = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'announcements', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `announcements/${id}`);
    }
  };

  const saveCVProfile = async (profile: CVProfile) => {
    try {
      await setDoc(doc(db, 'cv', 'profile'), profile);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'cv/profile');
    }
  };

  const saveCVSectionItem = async (item: CVSimpleBlock) => {
    try {
      await setDoc(doc(db, 'cv', 'sections', 'items', item.id), item);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `cv/sections/items/${item.id}`);
    }
  };

  const deleteCVSectionItem = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'cv', 'sections', 'items', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `cv/sections/items/${id}`);
    }
  };

  const saveSiteSettings = async (settings: SiteSettings) => {
    try {
      await setDoc(doc(db, 'siteSettings', 'texts'), settings);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'siteSettings/texts');
    }
  };

  return (
    <DbContext.Provider value={{
      user,
      isAdmin,
      editModeActive,
      setEditModeActive,
      authLoading,
      loginWithGoogle,
      logoutUser,
      authError,
      setAuthError,

      siteSettingsTab,
      setSiteSettingsTab,

      gallery,
      writings,
      announcements,
      cvProfile,
      cvSections,
      siteSettings,
      dbLoading,

      saveGalleryItem,
      deleteGalleryItem,
      saveWritingItem,
      deleteWritingItem,
      saveAnnouncement,
      deleteAnnouncement,
      saveCVProfile,
      saveCVSectionItem,
      deleteCVSectionItem,
      saveSiteSettings
    }}>
      {children}
    </DbContext.Provider>
  );
};

export const useDb = () => {
  const context = useContext(DbContext);
  if (!context) {
    throw new Error('useDb must be used under a DbProvider');
  }
  return context;
};
