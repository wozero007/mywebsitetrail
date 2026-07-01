export interface GalleryImage {
  id: string;
  titleKn: string;      // Kannada Caption
  titleEn: string;      // English Caption
  desc: string;         // Extended description
  category: 'nature' | 'architecture' | 'geometry' | 'math-art' | 'scenic' | 'sketch';
  imageUrlCompressed: string;
  imageUrlOriginal: string;
  aspectRatio: '4:3' | '16:9' | '1:1' | '3:4';
  isArchive?: boolean;  // Saved for secondary load-archives view
}

// Generates stable unsplash/picsum URLs representing mathematical structures, scenic symmetry, and organic art
export const PHOTOGRAPHY_DATA: GalleryImage[] = [
  {
    id: "photo-10",
    titleKn: "ವೀಳೆಯದೆಲೆ",
    titleEn: "Beetle leaves",
    desc: "ನಮ್ಮ ಮನೆಯ ಮುಂದಿನ ವೀಳೆಯದೆಲೆ",
    category: "nature",
    imageUrlCompressed: "https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&q=80&w=800",
    imageUrlOriginal: "https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&q=80&w=1920",
    aspectRatio: "4:3",
    isArchive: false
  },
  {
    id: "photo-1",
    titleKn: "ಅನಂತ ಪ್ರತಿಬಿಂಬ",
    titleEn: "Infinite Reflection",
    desc: "A vertical symmetry composition captured on a serene lake at dawn, reflecting geometric lines of reeds.",
    category: "scenic",
    imageUrlCompressed: "https://picsum.photos/id/10/800/600",
    imageUrlOriginal: "https://picsum.photos/id/10/1920/1440",
    aspectRatio: "4:3",
    isArchive: false
  },
  {
    id: "photo-2",
    titleKn: "ರೇಖಾಗಣಿತದ ನೆರಳುಗಳು",
    titleEn: "Geometric Shadows",
    desc: "Hard diagonal shadow casting on a brutalist concrete staircase, expressing perfect linear equations in real-world spaces.",
    category: "architecture",
    imageUrlCompressed: "https://picsum.photos/id/1016/800/600",
    imageUrlOriginal: "https://picsum.photos/id/1016/1920/1440",
    aspectRatio: "4:3",
    isArchive: false
  },
  {
    id: "photo-3",
    titleKn: "ನಿಸರ್ಗದ ಸುರುಳಿ ಧಾತು",
    titleEn: "Nature's Spiral Element",
    desc: "A close-up macro shot of a Fibonacci spiral pattern in an alpine succulent flower.",
    category: "nature",
    imageUrlCompressed: "https://picsum.photos/id/152/800/800",
    imageUrlOriginal: "https://picsum.photos/id/152/1600/1600",
    aspectRatio: "1:1",
    isArchive: false
  },
  {
    id: "photo-4",
    titleKn: "ಗೋಪುರದ ರೇಖಾಕೃತಿ",
    titleEn: "Symmetry of Temple Spire",
    desc: "Looking directly upward at the symmetrical stone carvings of a traditional South Indian temple ceiling, showcasing fractals.",
    category: "architecture",
    imageUrlCompressed: "https://picsum.photos/id/160/800/600",
    imageUrlOriginal: "https://picsum.photos/id/160/1920/1440",
    aspectRatio: "4:3",
    isArchive: false
  },
  {
    id: "photo-5",
    titleKn: "ಪ್ರಶಾಂತ ಬೆಟ್ಟ",
    titleEn: "Serene Ridge",
    desc: "Minimalist landscape of clean mountain silhouettes layered in blue-grey gradients at sunset.",
    category: "scenic",
    imageUrlCompressed: "https://picsum.photos/id/116/800/450",
    imageUrlOriginal: "https://picsum.photos/id/116/1920/1080",
    aspectRatio: "16:9",
    isArchive: false
  },
  {
    id: "photo-6",
    titleKn: "ಬನದ ಹೆಜ್ಜೆಗಳು",
    titleEn: "Forest Footsteps",
    desc: "Linear tree trunks forming a natural parallel grid system, decorated by autumnal moss and golden light shafts.",
    category: "nature",
    imageUrlCompressed: "https://picsum.photos/id/28/800/600",
    imageUrlOriginal: "https://picsum.photos/id/28/1920/1440",
    aspectRatio: "4:3",
    isArchive: false
  },
  {
    id: "photo-7",
    titleKn: "ನದಿಯ ಜ್ಯಾಮಿತೀಯ ಪ್ರವಾಹ",
    titleEn: "Geometric River Flow",
    desc: "ಶರಾವತಿ ನದಿಯ ಶಾಂತ ತರಂಗಗಳು ಮತ್ತು ದಡದ ರೇಖಾಗಣಿತದ ವಿನ್ಯಾಸ. A tranquil composition of symmetric ripples and clean geometric shorelines along the Sharavathi River near Sagar.",
    category: "scenic",
    imageUrlCompressed: "https://images.unsplash.com/photo-1437482012196-cc97b3d29115?auto=format&fit=crop&q=80&w=800",
    imageUrlOriginal: "https://images.unsplash.com/photo-1437482012196-cc97b3d29115?auto=format&fit=crop&q=80&w=1920",
    aspectRatio: "4:3",
    isArchive: false
  },
  {
    id: "photo-8",
    titleKn: "ಮಲೆನಾಡಿನ ಸುರುಳಿ ವಿಸ್ಮಯ",
    titleEn: "Malnad's Spiral Wonder",
    desc: "ಮಲೆನಾಡಿನ ಕಾಡುಗಳಲ್ಲಿ ಕಂಡುಬರುವ ನೈಸರ್ಗಿಕ ಸುರುಳಿಯಾಕಾರದ ಎಲೆಗಳ ಫಿಬೊನಾಚಿ ಮಾದರಿಗಳು. Detailed spiral patterns on endemic plant foliage in Sagar region, highlighting natural Fibonacci sequences.",
    category: "nature",
    imageUrlCompressed: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=800",
    imageUrlOriginal: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=1600",
    aspectRatio: "4:3",
    isArchive: false
  },
  {
    id: "photo-9",
    titleKn: "ದೇಗುಲದ ಭಿನ್ನರಾಶಿ ಶಿಲ್ಪ",
    titleEn: "Fractal Architecture of Keladi",
    desc: "ಕೇಲದಿ ರಾಮೇಶ್ವರ ದೇವಸ್ಥಾನದ ಜ್ಯಾಮಿತೀಯ ಸಮ್ಮಿತಿ ಮತ್ತು ಕಲ್ಲಿನ ಭಿನ್ನರಾಶಿ ಕೆತ್ತನೆಗಳು. The rich fractal stone carvings of Sri Rameshwara Temple in Keladi, mapping polar coordinate waves on basalt.",
    category: "architecture",
    imageUrlCompressed: "https://images.unsplash.com/photo-1601042879364-f3947d3f9c16?auto=format&fit=crop&q=80&w=800",
    imageUrlOriginal: "https://images.unsplash.com/photo-1601042879364-f3947d3f9c16?auto=format&fit=crop&q=80&w=1920",
    aspectRatio: "4:3",
    isArchive: false
  },
  
  // PHOTOGRAPHY ARCHIVE - Loaded only on clicking "Load Archives"
  {
    id: "photo-archive-1",
    titleKn: "ಮಂಜಿನ ಪ್ರಭಾತ",
    titleEn: "The Misty Horizon",
    desc: "Soft fog rolling over still backwaters, diffusing morning sunlight in smooth gaussian curves.",
    category: "scenic",
    imageUrlCompressed: "https://picsum.photos/id/46/800/600",
    imageUrlOriginal: "https://picsum.photos/id/46/1920/1440",
    aspectRatio: "4:3",
    isArchive: true
  },
  {
    id: "photo-archive-2",
    titleKn: "ಪತ್ರ ಗಣಿತ",
    titleEn: "Leaf Mathematics",
    desc: "Radial fractal veins branching out in absolute mathematical perfection across a translucent green leaf.",
    category: "nature",
    imageUrlCompressed: "https://picsum.photos/id/124/800/600",
    imageUrlOriginal: "https://picsum.photos/id/124/1920/1440",
    aspectRatio: "4:3",
    isArchive: true
  },
  {
    id: "photo-archive-3",
    titleKn: "ಕಲ್ಲಿನ ಲಯ",
    titleEn: "Rhythm in Stone",
    desc: "Concentric rings carved into ancient basalt rock, expressing polar coordinate wave propagation.",
    category: "geometry",
    imageUrlCompressed: "https://picsum.photos/id/184/800/600",
    imageUrlOriginal: "https://picsum.photos/id/184/1920/1440",
    aspectRatio: "4:3",
    isArchive: true
  }
];

export const DRAWINGS_DATA: GalleryImage[] = [
  {
    id: "draw-1",
    titleKn: "ಶಂಖದ ಸುರುಳಿ ರಚನೆ",
    titleEn: "Logarithmic Spiral Sketch",
    desc: "Fine pencil rendering modeling the equiangular spiral of a chambered nautilus shell.",
    category: "sketch",
    imageUrlCompressed: "https://picsum.photos/id/613/800/600",
    imageUrlOriginal: "https://picsum.photos/id/613/1920/1440",
    aspectRatio: "4:3",
    isArchive: false
  },
  {
    id: "draw-2",
    titleKn: "ನೆನಪಿನ ಕೋಣೆ",
    titleEn: "Perspective Study",
    desc: "A charcoal and ink study of a classical library hall exploring two-point perspective lines fading to vanishing points.",
    category: "sketch",
    imageUrlCompressed: "https://picsum.photos/id/367/800/600",
    imageUrlOriginal: "https://picsum.photos/id/367/1920/1440",
    aspectRatio: "4:3",
    isArchive: false
  },
  {
    id: "draw-3",
    titleKn: "ಮುಖಾಭಿಮುಖ",
    titleEn: "Portrait of Contemplation",
    desc: "Cross-hatched pencil portrait detailing expression and shading on a contemplative face.",
    category: "sketch",
    imageUrlCompressed: "https://picsum.photos/id/64/800/600",
    imageUrlOriginal: "https://picsum.photos/id/64/1920/1440",
    aspectRatio: "4:3",
    isArchive: false
  },
  {
    id: "draw-4",
    titleKn: "ಜ್ಯಾಮಿತೀಯ ಕಮಲ",
    titleEn: "Geometric Mandala",
    desc: "Detailed ink circles and intersecting lines mapping out a precise sacred geometry layout based on Golden Ratio overlays.",
    category: "sketch",
    imageUrlCompressed: "https://picsum.photos/id/345/800/800",
    imageUrlOriginal: "https://picsum.photos/id/345/1600/1600",
    aspectRatio: "1:1",
    isArchive: false
  },
  {
    id: "draw-5",
    titleKn: "ಮರಗಳ ಜಾಲ",
    titleEn: "Skeletal Tree Study",
    desc: "A winter charcoal drawing mapping branching structures as a fractal network model.",
    category: "sketch",
    imageUrlCompressed: "https://picsum.photos/id/139/800/600",
    imageUrlOriginal: "https://picsum.photos/id/139/1920/1440",
    aspectRatio: "4:3",
    isArchive: false
  }
];
