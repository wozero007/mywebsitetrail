import React, { useState } from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Award, Briefcase, Calendar, Award as Ribbon, BookOpen, Contact, ShieldCheck, ExternalLink, Globe2, Edit, Plus } from 'lucide-react';
import { useDb, CVSimpleBlock, CVProfile } from '../context/DbContext';
import { CVProfileEditModal, CVSectionEditModal } from '../components/AdminEditorModals';
import { ProgressiveImage } from '../components/ProgressiveImage';

export const CV: React.FC = () => {
  const { cvProfile, cvSections, editModeActive } = useDb();

  // State to manage edit popups
  const [editingProfile, setEditingProfile] = useState<CVProfile | null | undefined>(undefined);
  const [editingSectionItem, setEditingSectionItem] = useState<CVSimpleBlock | null | undefined>(undefined);
  const [defaultSectionType, setDefaultSectionType] = useState<CVSimpleBlock['type']>('experience');

  const getFilteredSections = (typeId: CVSimpleBlock['type']) => {
    return cvSections.filter(item => item.type === typeId);
  };

  return (
    <div
      id="cv-page-container"
      className="space-y-12 py-10 w-full max-w-[1600px] mx-auto px-4 md:px-8 lg:px-12 select-text selection:bg-emerald-100 relative"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Bio Card Sidebar (4 cols on lg) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm space-y-6 relative">
            
            {/* Visual Headshot and Role details */}
            <div className="text-center space-y-3 pb-6 border-b border-stone-150 relative">
              <div className="relative w-32 h-32 mx-auto group/avatar">
                <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-stone-155 shadow-md">
                  <ProgressiveImage
                    src={cvProfile?.avatarUrl || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300&h=300"}
                    alt="Manjunatha P. Profile"
                    className="w-full h-full object-cover filter contrast-[1.02]"
                    referrerPolicy="no-referrer"
                  />
                </div>
                {editModeActive && cvProfile && (
                  <button
                    onClick={() => setEditingProfile(cvProfile)}
                    className="absolute inset-0 bg-stone-900/60 text-white rounded-full flex flex-col items-center justify-center opacity-0 group-hover/avatar:opacity-100 transition-opacity duration-200 cursor-pointer text-[10px] font-mono font-bold tracking-tight px-2"
                    title="Change Profile Picture"
                  >
                    <Edit className="w-4 h-4 mb-1" />
                    <span>Change Photo</span>
                  </button>
                )}
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-center space-x-1">
                  <h2 className="font-display font-black text-xl text-stone-900 tracking-tight">
                    {cvProfile?.name || 'Manjunatha P.'}
                  </h2>

                  {editModeActive && cvProfile && (
                    <button
                      onClick={() => setEditingProfile(cvProfile)}
                      className="p-1 text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg cursor-pointer transition-colors"
                      title="Edit Profile Info"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <p className="text-xs font-mono font-bold text-emerald-800 bg-emerald-50 inline-block px-3 py-1 rounded-full uppercase tracking-wider">
                  {cvProfile?.role || 'Senior Research Fellow'}
                </p>
                <p className="text-xs text-stone-500 font-sans mt-1">
                  {cvProfile?.affiliation || 'Department of Mathematics, University Campus'}
                </p>
              </div>
            </div>

            {/* Quick Bio Specs Grid */}
            <div className="space-y-4">
              <div className="space-y-1">
                <h4 className="text-[10px] uppercase font-mono tracking-widest text-stone-400 font-bold">
                  Research Domain
                </h4>
                <p className="text-xs text-stone-800 leading-relaxed font-sans font-medium whitespace-pre-line">
                  {cvProfile?.researchDomain || 'Properties of Special Functions, Generalized Hypergeometric Polynomials Orthogonality, and Symmetrical Differential Bounds.'}
                </p>
              </div>

              <div className="space-y-1">
                <h4 className="text-[10px] uppercase font-mono tracking-widest text-stone-400 font-bold">
                  Ph.D. Academic Supervisors
                </h4>
                <p className="text-xs text-stone-800 leading-relaxed font-sans font-medium whitespace-pre-line">
                  {cvProfile?.supervisors || 'Dr. R. Acharya (Principal Supervisor)\nDr. S. Kanth (Co-Supervisor)'}
                </p>
              </div>

              <div className="space-y-1">
                <h4 className="text-[10px] uppercase font-mono tracking-widest text-stone-400 font-bold">
                  Primary Language Competence
                </h4>
                <p className="text-xs text-stone-800 leading-relaxed font-sans select-all font-medium whitespace-pre-line">
                  {cvProfile?.languages || 'Kannada (Primary Native), English (Academic Fluency).'}
                </p>
              </div>

              <div className="space-y-1">
                <h4 className="text-[10px] uppercase font-mono tracking-widest text-stone-400 font-bold">
                  Contact Coordinates
                </h4>
                <p className="text-xs text-stone-800 font-mono leading-relaxed select-all whitespace-pre-line">
                  {cvProfile?.coordinates || 'manjuoffi@gmail.com\nmanjunath.math@university.edu'}
                </p>
              </div>

              <div className="space-y-1">
                <h4 className="text-[10px] uppercase font-mono tracking-widest text-stone-400 font-bold">
                  Scholastic Timeline (Ph.D.)
                </h4>
                <p className="text-xs text-stone-800 leading-relaxed font-sans font-medium">
                  {cvProfile?.timelineRegistration || 'Registration: July 2021'}
                  <br/>
                  {cvProfile?.timelineSubmission || 'Submission Period: December 2026 (Expected)'}
                </p>
              </div>
            </div>

            {/* Verification badging */}
            <div className="pt-4 border-t border-stone-150 flex items-center justify-between text-stone-400">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span className="text-[10px] font-mono tracking-wider uppercase font-semibold text-stone-500">
                  Verified Fellow Record
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT COLUMN: Nested Career Accomplishments Sections (8 cols on lg) */}
        <div className="lg:col-span-8 space-y-10">
          
          {/* Section 1: Present Role */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-stone-200 pb-2">
              <div className="flex items-center space-x-2">
                <Contact className="w-5 h-5 text-emerald-700" />
                <h3 className="font-display font-extrabold text-stone-900 text-xl tracking-tight">
                  Present Role & Active Focus
                </h3>
              </div>

              {editModeActive && (
                <button
                  onClick={() => {
                    setDefaultSectionType('present-role');
                    setEditingSectionItem(null);
                  }}
                  className="p-1 border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 rounded text-emerald-700 cursor-pointer flex items-center space-x-1 inline-flex text-xs font-bold font-mono transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span className="text-[10px]">Add</span>
                </button>
              )}
            </div>
            
            <div className="space-y-4">
              {getFilteredSections('present-role').length === 0 ? (
                <p className="text-xs text-stone-400 font-mono italic p-4 bg-stone-50 rounded-xl">No roles listed.</p>
              ) : (
                getFilteredSections('present-role').map((item) => (
                  <div key={item.id} className="p-5 bg-white border border-stone-200 rounded-2xl shadow-xs space-y-3 relative group">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-display font-bold text-stone-900 text-base">
                        {item.title}
                      </h4>
                      
                      <div className="flex items-center space-x-2 shrink-0">
                        <span className="font-mono text-xs font-medium text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full select-none shrink-0">
                          {item.date}
                        </span>

                        {editModeActive && (
                          <button
                            onClick={() => setEditingSectionItem(item)}
                            className="p-1 text-emerald-750 bg-emerald-50 rounded cursor-pointer hover:bg-emerald-100 transition-colors"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-stone-500 font-sans leading-relaxed">
                      {item.desc}
                    </p>
                    <div className="flex flex-wrap gap-4 items-center pt-1 text-xs">
                      <span className="text-stone-500">
                        Affiliation:{' '}
                        <span className="text-emerald-700 font-semibold">
                          {item.subtitle}
                        </span>
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Section 2: Peer-Reviewed Publications */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-stone-200 pb-2">
              <div className="flex items-center space-x-2">
                <BookOpen className="w-5 h-5 text-emerald-700" />
                <h3 className="font-display font-extrabold text-stone-900 text-xl tracking-tight">
                  Peer-Reviewed Publications
                </h3>
              </div>

              {editModeActive && (
                <button
                  onClick={() => {
                    setDefaultSectionType('publication');
                    setEditingSectionItem(null);
                  }}
                  className="p-1 border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 rounded text-emerald-700 cursor-pointer flex items-center space-x-1 inline-flex text-xs font-bold font-mono transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span className="text-[10px]">Add</span>
                </button>
              )}
            </div>
            
            <div className="space-y-4">
              {getFilteredSections('publication').length === 0 ? (
                <p className="text-xs text-stone-400 font-mono italic p-4 bg-stone-50 rounded-xl">No publications published.</p>
              ) : (
                getFilteredSections('publication').map((item) => (
                  <div key={item.id} className="p-5 bg-white border border-stone-200 rounded-2xl shadow-xs space-y-2 relative">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[9px] uppercase tracking-wider font-bold text-emerald-800 bg-emerald-50 px-2 rounded">
                        {item.subtitle || 'Journal Paper'}
                      </span>
                      
                      <div className="flex items-center space-x-2 shrink-0">
                        <span className="text-xs text-stone-400 font-mono">{item.date}</span>
                        {editModeActive && (
                          <button
                            onClick={() => setEditingSectionItem(item)}
                            className="p-1 text-emerald-750 bg-emerald-55 rounded cursor-pointer hover:bg-emerald-110 transition-colors"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                    <h4 className="font-display font-bold text-stone-900 text-base leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-xs text-stone-500 font-sans leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Section 3: Professional & Industry History */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-stone-200 pb-2">
              <div className="flex items-center space-x-2">
                <Briefcase className="w-5 h-5 text-emerald-700" />
                <h3 className="font-display font-extrabold text-stone-900 text-xl tracking-tight">
                  Professional Industry Experience
                </h3>
              </div>

              {editModeActive && (
                <button
                  onClick={() => {
                    setDefaultSectionType('experience');
                    setEditingSectionItem(null);
                  }}
                  className="p-1 border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 rounded text-emerald-700 cursor-pointer flex items-center space-x-1 inline-flex text-xs font-bold font-mono transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span className="text-[10px]">Add</span>
                </button>
              )}
            </div>
            
            <div className="space-y-4">
              {getFilteredSections('experience').length === 0 ? (
                <p className="text-xs text-stone-400 font-mono italic p-4 bg-stone-50 rounded-xl">No corporate or engineering records.</p>
              ) : (
                getFilteredSections('experience').map((item) => (
                  <div key={item.id} className="p-5 bg-white border border-stone-200 rounded-2xl shadow-xs space-y-3 relative">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-display font-bold text-stone-900 text-base">
                          {item.title}
                        </h4>
                        <span className="text-xs text-stone-500 font-sans whitespace-pre-line">
                          {item.subtitle}
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-2 shrink-0">
                        <span className="font-mono text-xs text-stone-400 shrink-0">
                          {item.date}
                        </span>
                        {editModeActive && (
                          <button
                            onClick={() => setEditingSectionItem(item)}
                            className="p-1 text-emerald-750 bg-emerald-55 rounded cursor-pointer hover:bg-emerald-110"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-stone-500 font-sans leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Section 4: Academic Background */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-stone-250 pb-2">
              <div className="flex items-center space-x-2">
                <GraduationCap className="w-5 h-5 text-emerald-700" />
                <h3 className="font-display font-extrabold text-stone-900 text-xl tracking-tight">
                  Scholastic Qualifications
                </h3>
              </div>

              {editModeActive && (
                <button
                  onClick={() => {
                    setDefaultSectionType('qualification');
                    setEditingSectionItem(null);
                  }}
                  className="p-1 border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 rounded text-emerald-700 cursor-pointer flex items-center space-x-1 inline-flex text-xs font-bold font-mono transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span className="text-[10px]">Add</span>
                </button>
              )}
            </div>
            
            <div className="space-y-4">
              {getFilteredSections('qualification').length === 0 ? (
                <p className="text-xs text-stone-400 font-mono italic p-4 bg-stone-50 rounded-xl">No degrees added.</p>
              ) : (
                getFilteredSections('qualification').map((item) => (
                  <div key={item.id} className="p-5 bg-white border border-stone-200 rounded-2xl shadow-xs space-y-1 relative">
                    <div className="flex items-center justify-between gap-4">
                      <h4 className="font-display font-bold text-stone-900 text-base leading-snug">
                        {item.title}
                      </h4>
                      
                      <div className="flex items-center space-x-2 shrink-0">
                        <span className="font-mono text-xs text-stone-400">{item.date}</span>
                        {editModeActive && (
                          <button
                            onClick={() => setEditingSectionItem(item)}
                            className="p-1 text-emerald-750 bg-emerald-55 rounded cursor-pointer hover:bg-emerald-110"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-stone-500 font-sans leading-tight">
                      {item.subtitle}
                    </p>
                    {item.desc && (
                      <p className="text-[11px] text-stone-400 font-mono mt-1 whitespace-pre-line">
                        {item.desc}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Section 5: Achievements & Fellowships */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-stone-200 pb-2">
              <div className="flex items-center space-x-2">
                <Ribbon className="w-5 h-5 text-emerald-700" />
                <h3 className="font-display font-extrabold text-stone-900 text-xl tracking-tight">
                  Achievements & Fellowships
                </h3>
              </div>

              {editModeActive && (
                <button
                  onClick={() => {
                    setDefaultSectionType('achievement');
                    setEditingSectionItem(null);
                  }}
                  className="p-1 border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 rounded text-emerald-700 cursor-pointer flex items-center space-x-1 inline-flex text-xs font-bold font-mono transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span className="text-[10px]">Add</span>
                </button>
              )}
            </div>
            
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {getFilteredSections('achievement').length === 0 ? (
                <p className="col-span-2 text-xs text-stone-400 font-mono italic p-4 bg-stone-50 rounded-xl">No fellowships added.</p>
              ) : (
                getFilteredSections('achievement').map((item) => (
                  <li key={item.id} className="p-4 bg-white border border-stone-200 rounded-2xl shadow-xs flex items-start justify-between relative group">
                    <div className="flex items-start space-x-3 pr-2">
                      <Calendar className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                      <div className="space-y-0.5">
                        <p className="text-xs font-bold text-stone-905 leading-snug">{item.title}</p>
                        <p className="text-[11px] text-stone-500">
                          {item.desc} {item.date && `• ${item.date}`}
                        </p>
                      </div>
                    </div>

                    {editModeActive && (
                      <button
                        onClick={() => setEditingSectionItem(item)}
                        className="p-1 text-emerald-750 bg-emerald-55 rounded cursor-pointer opacity-80 hover:opacity-100 shrink-0"
                      >
                        <Edit className="w-3 h-3" />
                      </button>
                    )}
                  </li>
                ))
              )}
            </ul>
          </div>

          {/* Section 6: Seminars, Workshops & Presentations */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-stone-200 pb-2">
              <div className="flex items-center space-x-2">
                <Globe2 className="w-5 h-5 text-emerald-700" />
                <h3 className="font-display font-extrabold text-stone-900 text-xl tracking-tight">
                  Conferences, Presentations, & Workshops
                </h3>
              </div>

              {editModeActive && (
                <button
                  onClick={() => {
                    setDefaultSectionType('conference');
                    setEditingSectionItem(null);
                  }}
                  className="p-1 border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 rounded text-emerald-700 cursor-pointer flex items-center space-x-1 inline-flex text-xs font-bold font-mono transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span className="text-[10px]">Add</span>
                </button>
              )}
            </div>
            
            <div className="p-5 bg-white border border-stone-200 rounded-2xl shadow-xs space-y-4">
              {getFilteredSections('conference').length === 0 ? (
                <p className="text-xs text-stone-400 font-mono italic">No seminar history.</p>
              ) : (
                getFilteredSections('conference').map((item, index) => (
                  <div key={item.id} className={`space-y-1.5 relative ${index > 0 ? 'pt-4 border-t border-stone-100' : ''}`}>
                    <div className="flex items-center justify-between gap-4">
                      <h4 className="font-display font-bold text-stone-900 text-sm md:text-base">
                        {item.title}
                      </h4>

                      <div className="flex items-center space-x-2 shrink-0">
                        <span className="text-xs text-stone-400 font-mono">{item.date}</span>
                        {editModeActive && (
                          <button
                            onClick={() => setEditingSectionItem(item)}
                            className="p-1 text-emerald-750 bg-emerald-55 rounded cursor-pointer hover:bg-emerald-110"
                          >
                            <Edit className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-stone-400 font-mono">
                      {item.subtitle || 'Speaker / Presenter'}
                    </p>
                    <p className="text-xs text-stone-600 font-sans whitespace-pre-line leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Section 7: Technical and Computational Competents */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-stone-200 pb-2">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-5 h-5 text-emerald-700" />
                <h3 className="font-display font-extrabold text-stone-900 text-xl tracking-tight">
                  Technical Competencies
                </h3>
              </div>

              {editModeActive && (
                <button
                  onClick={() => {
                    setDefaultSectionType('skill');
                    setEditingSectionItem(null);
                  }}
                  className="p-1 border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 rounded text-emerald-700 cursor-pointer flex items-center space-x-1 inline-flex text-xs font-bold font-mono transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span className="text-[10px]">Add</span>
                </button>
              )}
            </div>
            
            <div className="p-5 bg-white rounded-2xl border border-stone-200 shadow-xs grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
              {getFilteredSections('skill').length === 0 ? (
                <p className="col-span-2 text-xs text-stone-400 font-mono italic">No skill tags registered.</p>
              ) : (
                getFilteredSections('skill').map((item) => (
                  <div key={item.id} className="space-y-1.5 p-3 border border-stone-100 bg-stone-50/50 rounded-xl relative group">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold text-stone-900">{item.title}</p>
                      {editModeActive && (
                        <button
                          onClick={() => setEditingSectionItem(item)}
                          className="p-1 text-emerald-750 bg-emerald-55 rounded cursor-pointer hover:bg-emerald-100"
                        >
                          <Edit className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                    
                    <p className="text-[11px] text-stone-500 font-sans leading-snug">
                      {item.desc}
                    </p>
                    
                    {item.subtitle && (
                      <div className="flex flex-wrap gap-1 pt-1.5">
                        {item.subtitle.split(',').map(tag => (
                          <span key={tag} className="text-[9px] font-mono font-medium bg-white text-stone-600 px-2 py-0.5 rounded border border-stone-150">
                            {tag.trim()}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

      </div>

      {editingProfile !== undefined && cvProfile && (
        <CVProfileEditModal 
          profile={editingProfile} 
          onClose={() => setEditingProfile(undefined)} 
        />
      )}

      {editingSectionItem !== undefined && (
        <CVSectionEditModal 
          item={editingSectionItem} 
          defaultType={defaultSectionType} 
          onClose={() => setEditingSectionItem(undefined)} 
        />
      )}

    </div>
  );
};
