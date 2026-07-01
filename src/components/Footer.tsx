import React from 'react';
import { Linkedin, GraduationCap, Award, Mail } from 'lucide-react';
import { useDb } from '../context/DbContext';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { user, isAdmin, loginWithGoogle } = useDb();

  const academicProfiles = [
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com',
      icon: Linkedin,
      color: 'hover:text-blue-600 hover:bg-blue-50 hover:border-blue-200',
    },
    {
      name: 'Google Scholar',
      href: 'https://scholar.google.com',
      icon: GraduationCap,
      color: 'hover:text-amber-700 hover:bg-amber-50 hover:border-amber-200',
    },
    {
      name: 'ORCID ID',
      href: 'https://orcid.org',
      icon: Award,
      color: 'hover:text-emerald-600 hover:bg-emerald-50 hover:border-emerald-200',
    },
  ];

  return (
    <footer
      id="site-footer"
      className="bg-white border-t border-stone-100 mt-20 py-12 md:py-16 select-text"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
          
          {/* Column 1: Academic Identity */}
          <div className="text-center md:text-left space-y-2">
            <h3 className="font-display font-bold text-stone-900 text-lg">
              Manjunatha P.
            </h3>
            <p className="text-xs text-stone-500 font-sans leading-relaxed">
              Senior Research Fellow in Special Functions & Geometric Symmetries.<br />
              PhD Candidate • Sagar research archives.
            </p>
          </div>

          {/* Column 2: Quick Contacts */}
          <div className="flex flex-col items-center justify-center space-y-3">
            <a
              id="footer-contact-mail"
              href="mailto:manjuoffi@gmail.com"
              className="inline-flex items-center space-x-2 px-4 py-2 text-sm font-medium text-stone-700 bg-stone-50 border border-stone-100 rounded-full hover:bg-stone-100 hover:text-stone-900 transition-all shadow-xs"
            >
              <Mail className="w-4 h-4 text-emerald-600" />
              <span>manjuoffi@gmail.com</span>
            </a>
            <span className="text-[10px] text-stone-400 font-mono uppercase tracking-wider">
              Primary Academic Contact
            </span>
          </div>

          {/* Column 3: Academic & Professional Network Connections */}
          <div className="flex flex-col items-center md:items-end space-y-4">
            <div className="flex items-center space-x-3">
              {academicProfiles.map((profile) => {
                const Icon = profile.icon;
                return (
                  <a
                    key={profile.name}
                    id={`footer-profile-${profile.name.toLowerCase().replace(' ', '-')}`}
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2.5 rounded-full border border-stone-150 text-stone-500 transition-all duration-200 ${profile.color}`}
                    title={profile.name}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
            <span className="text-[10px] uppercase text-stone-400 tracking-widest font-mono">
              Academic Profiles
            </span>
          </div>

        </div>

        {/* Bottom Legal bar */}
        <div className="mt-12 pt-8 border-t border-stone-100 flex flex-col md:flex-row items-center justify-between text-xs text-stone-400 font-sans">
          <p>
            © {currentYear} Manjunatha P. All Rights Reserved. Fully Encoded & Managed.
          </p>
          <div className="mt-2 md:mt-0 flex items-center space-x-4">
            <span className="font-mono text-[10px] uppercase tracking-wider text-stone-300">
              Jacobi Bounds Study
            </span>
            <span className="text-stone-200 select-none">•</span>
            {user ? (
              <span className="text-[11px] text-stone-400 select-none font-mono">
                {isAdmin ? '🔒 Admin Active' : 'Logged In'}
              </span>
            ) : (
              <button
                onClick={loginWithGoogle}
                className="text-[11px] text-stone-400 hover:text-emerald-700 font-mono flex items-center space-x-1 cursor-pointer hover:underline transition-all"
                title="Google Authentication for Portfolio Administrator"
              >
                <span>🔑 Admin login</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
