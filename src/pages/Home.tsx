import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Bell, ArrowRight, Camera, Palette, FileText, Landmark, Plus, Edit3 } from 'lucide-react';
import { Carousel } from '../components/Carousel';
import { PageType } from '../hooks/useHashRouter';
import { useDb } from '../context/DbContext';
import { AnnouncementEditModal } from '../components/AdminEditorModals';
import { ProgressiveImage } from '../components/ProgressiveImage';

interface HomeProps {
  onNavigate: (page: PageType) => void;
  onOpenImage: (imgId: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate, onOpenImage }) => {
  const { gallery, announcements, editModeActive, isAdmin, siteSettings, setSiteSettingsTab } = useDb();
  const [editingAnnouncement, setEditingAnnouncement] = useState<any | undefined>(undefined);

  // Recent highlights datasets (e.g. first 3 items)
  const recentPhotos = gallery.filter(p => p.category !== 'sketch' && !p.isArchive).slice(0, 3);
  const recentDrawings = gallery.filter(p => p.category === 'sketch' && !p.isArchive).slice(0, 3);
  const featuredPhotos = gallery.filter(p => p.category !== 'sketch');

  return (
    <div id="home-page-container" className="space-y-16 py-10 w-full max-w-[1600px] mx-auto px-4 md:px-8 lg:px-12 selection:bg-emerald-100 relative">
      
      {/* SECTION 1: Carousel and Latest Announcements Grid banner */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Left column: 5 slots Carousel Slider */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center space-x-2 pb-1">
            <Camera className="w-5 h-5 text-emerald-600" />
            <h2 className="font-display font-extrabold text-stone-900 text-xl tracking-tight">
              Featured Photographs
            </h2>
          </div>
          <Carousel images={featuredPhotos} onImageClick={onOpenImage} />
        </div>

        {/* Right column: Highlights and Announcements List */}
        <div className="space-y-6 lg:h-full flex flex-col justify-between">
          <div className="space-y-4 relative">
            <div className="flex items-center justify-between pb-1">
              <div className="flex items-center space-x-2">
                <Bell className="w-4 h-4 text-emerald-600" />
                <h2 className="font-display font-extrabold text-stone-900 text-xl tracking-tight">
                  Latest Announcements
                </h2>
              </div>

              {/* Add Announcement Trigger */}
              {editModeActive && (
                <button
                  onClick={() => setEditingAnnouncement(null)}
                  className="px-2.5 py-1 bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100 font-mono text-[10px] font-bold rounded-lg flex items-center space-x-1 cursor-pointer transition-colors"
                >
                  <Plus className="w-3 h-3 text-emerald-600" />
                  <span>Post Bullet</span>
                </button>
              )}
            </div>
            
            {/* Announcements Card rows */}
            <div className="space-y-4">
              {announcements.length === 0 ? (
                <div className="p-6 text-center border border-dashed border-stone-200 rounded-2xl">
                  <p className="text-xs text-stone-400 font-sans italic">No active bulletins published.</p>
                </div>
              ) : (
                announcements.map((ann) => (
                  <div
                    key={ann.id}
                    className="p-5 bg-white border border-stone-200 rounded-2xl shadow-xs space-y-3 hover:shadow-md transition-shadow relative"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[9px] uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full font-bold">
                        {ann.date}
                      </span>

                      {/* Edit Announcement Button overlay */}
                      {editModeActive && (
                        <button
                          onClick={() => setEditingAnnouncement(ann)}
                          className="p-1 px-2 border border-emerald-300 text-emerald-700 hover:bg-emerald-50 rounded-lg text-[10px] font-mono font-bold flex items-center space-x-1 cursor-pointer"
                        >
                          <Edit3 className="w-3 h-3" />
                          <span>Edit</span>
                        </button>
                      )}
                    </div>
                    <h4 className="font-display font-bold text-stone-900 text-sm md:text-base tracking-tight leading-snug">
                      {ann.title}
                    </h4>
                    <p className="text-xs text-stone-500 font-sans leading-relaxed">
                      {ann.desc}
                    </p>
                    
                    {/* Redirect Anchor Link */}
                    <button
                      onClick={() => onNavigate(ann.targetPage)}
                      className="inline-flex items-center space-x-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800 transition-colors cursor-pointer"
                    >
                      <span>Inspect Section</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Scholars Welcome widget */}
          <div className="p-6 bg-stone-900 text-white rounded-2xl shadow-md border border-stone-800 space-y-3.5 mt-4">
            <div className="flex items-center justify-between">
              <Landmark className="w-5 h-5 text-emerald-400" />
              {editModeActive && (
                <button
                  onClick={() => setSiteSettingsTab('branding')}
                  className="px-2.5 py-1 text-[10px] font-mono font-semibold border border-emerald-500 text-emerald-300 bg-emerald-950/40 hover:bg-emerald-950 rounded-lg cursor-pointer transition-colors flex items-center space-x-1"
                  title="Configure homepage welcome title & description"
                >
                  <Edit3 className="w-3 h-3" />
                  <span>Edit Welcome</span>
                </button>
              )}
            </div>
            <h4 className="font-display font-medium text-sm md:text-base leading-snug">
              {siteSettings?.welcomeTitle || 'Special Functions & Geometries'}
            </h4>
            <p className="text-[11px] text-stone-400 font-sans leading-relaxed">
              {siteSettings?.welcomeDesc || 'Explore the interlinking boundary of Jacobi orthogonality and visual symmetry. This portfolio showcases mathematical research along with physical expressions of geometry in pencil sketches and digital photography.'}
            </p>
            <button
              onClick={() => onNavigate('cv')}
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 transition-all text-xs font-bold text-white rounded-full cursor-pointer shadow-sm mt-1"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Academic Curriculum Vitae</span>
            </button>
          </div>
        </div>

      </div>

      {/* SECTION 2: Photos Recent Highlights Grid */}
      <div className="space-y-6 pt-4 border-t border-stone-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Camera className="w-5 h-5 text-stone-700" />
            <h2 className="font-display font-extrabold text-stone-900 text-xl md:text-2xl tracking-tight">
              Recent Photography Highlights
            </h2>
          </div>
          <button
            onClick={() => onNavigate('photography')}
            className="group inline-flex items-center space-x-1.5 text-xs font-semibold text-stone-600 hover:text-stone-900 cursor-pointer"
          >
            <span>Explore Entire Gallery</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Thumbnail Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentPhotos.length === 0 ? (
            <div className="col-span-3 p-12 text-center border border-dashed border-stone-200 bg-stone-50/50 rounded-2xl">
              <p className="text-xs text-stone-400 font-sans italic">No photographs added to deep storage. Log in as admin to publish.</p>
            </div>
          ) : (
            recentPhotos.map((photo) => (
              <div
                key={photo.id}
                className="group bg-white border border-stone-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all"
              >
                <div
                  className="relative overflow-hidden cursor-zoom-in brightness-[0.98] group-hover:brightness-100 transition-all h-60"
                  onClick={() => onOpenImage(photo.id)}
                >
                  <ProgressiveImage
                    src={photo.imageUrlCompressed}
                    alt={photo.titleEn}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                {/* Bilingual Caption Card Footer */}
                <div className="p-4 select-text space-y-1">
                  <p className="font-mono text-[10px] tracking-widest text-emerald-700 uppercase font-bold">
                    PHOTOGRAPH HIGHLIGHT
                  </p>
                  <h4 className="font-display font-bold text-stone-900 text-base tracking-tight">
                    {photo.titleKn}
                  </h4>
                  <h4 className="font-display font-bold text-stone-900 text-base tracking-tight">
                    {photo.titleEn}
                  </h4>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* SECTION 3: Art Recent Highlights Grid */}
      <div className="space-y-6 pt-12 border-t border-stone-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Palette className="w-5 h-5 text-stone-700" />
            <h2 className="font-display font-extrabold text-stone-900 text-xl md:text-2xl tracking-tight">
              Recent Penciled Sketches
            </h2>
          </div>
          <button
            onClick={() => onNavigate('drawings')}
            className="group inline-flex items-center space-x-1.5 text-xs font-semibold text-stone-600 hover:text-stone-900 cursor-pointer"
          >
            <span>Explore Pencil Artworks</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Art Card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentDrawings.length === 0 ? (
            <div className="col-span-3 p-12 text-center border border-dashed border-stone-200 bg-stone-50/50 rounded-2xl">
              <p className="text-xs text-stone-400 font-sans italic">No hand sketches published. Log in as admin to publish.</p>
            </div>
          ) : (
            recentDrawings.map((draw) => (
              <div
                key={draw.id}
                className="group bg-white border border-stone-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all"
              >
                <div
                  className="relative overflow-hidden cursor-zoom-in brightness-[0.98] group-hover:brightness-100 transition-all h-60"
                  onClick={() => onOpenImage(draw.id)}
                >
                  <ProgressiveImage
                    src={draw.imageUrlCompressed}
                    alt={draw.titleEn}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Bilingual Art Captions */}
                <div className="p-4 select-text space-y-1">
                  <p className="font-mono text-[10px] tracking-widest text-stone-400 uppercase font-semibold">
                    GRAPHITE DRAWING
                  </p>
                  <h4 className="font-display font-bold text-stone-900 text-base tracking-tight">
                    {draw.titleKn}
                  </h4>
                  <h4 className="font-display font-bold text-stone-900 text-base tracking-tight">
                    {draw.titleEn}
                  </h4>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {editingAnnouncement !== undefined && (
        <AnnouncementEditModal 
          item={editingAnnouncement} 
          onClose={() => setEditingAnnouncement(undefined)} 
        />
      )}

    </div>
  );
};
