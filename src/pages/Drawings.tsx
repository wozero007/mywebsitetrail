import React, { useState, useEffect } from 'react';
import { Palette, Compass, Languages, Share2, Check, HelpCircle, Plus, Edit } from 'lucide-react';
import { GalleryImage } from '../data/galleryData';
import { useDb } from '../context/DbContext';
import { GalleryItemEditModal } from '../components/AdminEditorModals';
import { ProgressiveImage } from '../components/ProgressiveImage';
import { triggerHaptic } from '../utils/haptics';

interface DrawingsProps {
  onOpenImage: (imgId: string, originalMode?: boolean) => void;
}

export const Drawings: React.FC<DrawingsProps> = ({ onOpenImage }) => {
  const { gallery, editModeActive, siteSettings, setSiteSettingsTab } = useDb();
  
  const [shuffledDrawings, setShuffledDrawings] = useState<GalleryImage[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // State to manage edit popups
  const [editingItem, setEditingItem] = useState<GalleryImage | null | undefined>(undefined);

  const [translatedDescriptions, setTranslatedDescriptions] = useState<Record<string, { text: string; lang: string }>>({});
  const [translatingIds, setTranslatingIds] = useState<Record<string, boolean>>({});

  const handleTranslate = async (id: string, text: string) => {
    if (translatingIds[id]) return;
    triggerHaptic('click');
    
    // Determine target language of browser/system
    const targetLang = navigator.language ? navigator.language.split('-')[0].toLowerCase() : 'en';
    
    setTranslatingIds(prev => ({ ...prev, [id]: true }));
    try {
      // First try Google Translate free API GTX (most robust and reliable)
      const googleUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`;
      const res = await fetch(googleUrl);
      if (!res.ok) throw new Error('Google Translate request failed');
      const data = await res.json();
      
      if (data && data[0]) {
        const translatedText = data[0].map((item: any) => item[0]).join('');
        triggerHaptic('success');
        setTranslatedDescriptions(prev => ({
          ...prev,
          [id]: {
            text: translatedText,
            lang: targetLang.toUpperCase()
          }
        }));
      } else {
        throw new Error('Google Translate parsing failed');
      }
    } catch (error) {
      console.error('Google Translate error, trying fallback MyMemory:', error);
      try {
        const myMemoryUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=auto|${targetLang}`;
        const res = await fetch(myMemoryUrl);
        const data = await res.json();
        if (data?.responseData?.translatedText) {
          triggerHaptic('success');
          setTranslatedDescriptions(prev => ({
            ...prev,
            [id]: {
              text: data.responseData.translatedText,
              lang: targetLang.toUpperCase()
            }
          }));
        } else {
          throw new Error('MyMemory translation failed');
        }
      } catch (fallbackError) {
        console.error('All translation APIs failed:', fallbackError);
        triggerHaptic('error');
        setTranslatedDescriptions(prev => ({
          ...prev,
          [id]: {
            text: `[Translation failed. Original: ${text}]`,
            lang: targetLang.toUpperCase()
          }
        }));
      }
    } finally {
      setTranslatingIds(prev => ({ ...prev, [id]: false }));
    }
  };

  useEffect(() => {
    const drawings = gallery.filter((img) => img.category === 'sketch');
    setShuffledDrawings(drawings);
  }, [gallery]);

  const handleShare = async (e: React.MouseEvent, imgId: string) => {
    e.stopPropagation();
    triggerHaptic('click');
    const deepLinkUrl = `${window.location.origin}${window.location.pathname}#img=${imgId}`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Manjunatha Creative Sketches Directory',
          text: `Check out this graphite and ink sketch on the gallery`,
          url: deepLinkUrl,
        });
        triggerHaptic('success');
        return;
      } catch (err) {
        // Fallback to copying
      }
    }

    try {
      await navigator.clipboard.writeText(deepLinkUrl);
      triggerHaptic('success');
      setCopiedId(imgId);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      triggerHaptic('error');
    }
  };

  return (
    <div
      id="drawings-page-container"
      className="space-y-12 py-10 w-full max-w-[1600px] mx-auto px-4 md:px-8 lg:px-12 select-text selection:bg-emerald-100 relative"
    >
      {/* Main Grid display area */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Compass className="w-5 h-5 text-emerald-700" />
            <h3 className="font-display font-extrabold text-stone-900 text-lg md:text-xl tracking-tight">
              Graphite Drawings Catalogue
            </h3>
          </div>

          {/* Add Sketch Button */}
          {editModeActive && (
            <button
              onClick={() => setEditingItem(null)}
              className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 font-mono text-xs font-bold text-white rounded-full cursor-pointer flex items-center space-x-1.5 shadow"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Insert Sketch</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {shuffledDrawings.length === 0 ? (
            <div className="col-span-3 p-12 text-center border border-dashed border-stone-200 bg-stone-50/50 rounded-2xl">
              <p className="text-xs text-stone-400 font-sans italic">No graphite or ink sketches in collection. Log in as admin to publish drawings.</p>
            </div>
          ) : (
            shuffledDrawings.map((draw, index) => {
              const isEager = index < 3; // Initial cards load eagerly

              return (
                <div
                  key={draw.id}
                  id={`drawings-card-${draw.id}`}
                  className="group bg-white border border-stone-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative"
                >
                  {/* Image thumb clickable panel */}
                  <div
                    className="relative overflow-hidden cursor-zoom-in brightness-[0.98] group-hover:brightness-100 transition-all aspect-video sm:aspect-square bg-stone-100"
                    onClick={() => {
                      triggerHaptic('pop');
                      onOpenImage(draw.id, false);
                    }}
                  >
                    <ProgressiveImage
                      src={draw.imageUrlCompressed}
                      alt={draw.titleEn}
                      loading={isEager ? 'eager' : 'lazy'}
                      className="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-[1.025]"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Card Details and Interactive toggles footer */}
                  <div className="p-5 space-y-4">
                    <div className="space-y-1">
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <h4 className="font-display font-bold text-stone-900 text-lg tracking-tight">
                            {draw.titleKn}
                          </h4>
                          <h4 className="font-display font-bold text-stone-900 text-lg tracking-tight">
                            {draw.titleEn}
                          </h4>
                        </div>

                        {/* Edit Item button inline overlay */}
                        {editModeActive && (
                          <button
                            onClick={() => setEditingItem(draw)}
                            className="p-1.5 bg-emerald-55 hover:bg-emerald-100 border border-emerald-300 rounded-lg text-emerald-700 cursor-pointer transition-colors shrink-0 ml-2"
                            title="Edit sketch specifications"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    {translatedDescriptions[draw.id] ? (
                      <div className="space-y-2">
                        <p className="text-xs text-stone-600 font-sans leading-relaxed bg-emerald-50/50 border border-emerald-100/50 p-2.5 rounded-xl">
                          {translatedDescriptions[draw.id].text}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] font-mono font-bold text-emerald-700 uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded">
                            Translated to {translatedDescriptions[draw.id].lang}
                          </span>
                          <button
                            onClick={() => {
                              setTranslatedDescriptions(prev => {
                                const updated = { ...prev };
                                delete updated[draw.id];
                                return updated;
                              });
                            }}
                            className="text-[9px] font-mono font-bold text-stone-400 hover:text-stone-600 uppercase tracking-wider cursor-pointer underline"
                          >
                            Show Original
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-xs text-stone-500 font-sans leading-relaxed">
                        {draw.desc}
                      </p>
                    )}

                    <div className="flex items-center justify-between pt-2 border-t border-stone-100">
                      
                      {/* Translate button */}
                      <button
                        id={`gallery-preview-btn-${draw.id}`}
                        onClick={() => handleTranslate(draw.id, draw.desc)}
                        disabled={translatingIds[draw.id]}
                        className="inline-flex items-center space-x-1.5 text-xs font-semibold text-stone-600 hover:text-emerald-700 hover:bg-emerald-50 px-3 py-1.5 rounded-full transition-all cursor-pointer disabled:opacity-50"
                      >
                        <Languages className="w-3.5 h-3.5" />
                        <span>{translatingIds[draw.id] ? 'Translating...' : 'Translate'}</span>
                      </button>

                      {/* Share action copies Link */}
                      <button
                        id={`gallery-share-btn-${draw.id}`}
                        onClick={(e) => handleShare(e, draw.id)}
                        className="p-2 border border-stone-150 rounded-full text-stone-500 hover:text-white hover:bg-stone-900 hover:border-stone-900 transition-all cursor-pointer relative"
                        title="Share link"
                      >
                        {copiedId === draw.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                        ) : (
                          <Share2 className="w-3.5 h-3.5" />
                        )}

                        {copiedId === draw.id && (
                          <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-stone-900 text-white text-[8px] font-mono px-1.5 py-0.5 rounded shadow">
                            LINK COPIED
                          </span>
                        )}
                      </button>

                    </div>
                  </div>

                </div>
              );
            })
          )}
        </div>
      </div>

      {editingItem !== undefined && (
        <GalleryItemEditModal 
          item={editingItem} 
          defaultCategory="sketch" 
          onClose={() => setEditingItem(undefined)} 
        />
      )}

    </div>
  );
};
