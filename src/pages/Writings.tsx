import React, { useState, useEffect } from 'react';
import { BookOpen, ArrowRight, FileText, ChevronDown, ChevronUp, Scroll, HelpCircle, Sigma, Plus, Edit } from 'lucide-react';
import { WritingItem } from '../data/writingsData';
import { useDb } from '../context/DbContext';
import { WritingItemEditModal } from '../components/AdminEditorModals';

interface WritingsProps {
  onOpenWriting: (writingId: string) => void;
}

export const Writings: React.FC<WritingsProps> = ({ onOpenWriting }) => {
  const { writings, editModeActive, siteSettings, setSiteSettingsTab } = useDb();
  
  // Mobile accordion state. Starts with first drawer expanded.
  const [expandedCategory, setExpandedCategory] = useState<string | null>('mathematics');

  // State to manage edit popups
  const [editingItem, setEditingItem] = useState<WritingItem | null | undefined>(undefined);

  const categories = [
    {
      id: 'mathematics',
      title: 'Mathematics Research & Problems',
      icon: Sigma,
      color: 'border-l-indigo-600 bg-indigo-50/20 text-indigo-900',
      tagColor: 'text-indigo-800 bg-indigo-50 border-indigo-200',
      description: 'Orthogonality derivations, singular bounds, Jacobi parameters, and infinite projection sheets.',
    },
    {
      id: 'poetic',
      title: 'Poetic Writings',
      icon: Scroll,
      color: 'border-l-emerald-600 bg-emerald-50/20 text-emerald-900',
      tagColor: 'text-emerald-800 bg-emerald-50 border-emerald-200',
      description: 'Bilingual meditations in English and Kannada, exploring symmetry, circles, limits, and breath.',
    },
    {
      id: 'stories',
      title: 'Stories & Fictional Essays',
      icon: FileText,
      color: 'border-l-amber-600 bg-amber-50/20 text-amber-900',
      tagColor: 'text-amber-800 bg-amber-50 border-amber-200',
      description: 'Solitary narratives, field research chronicles in Sagar/Heggodu, and South Indian coordinates.',
    },
  ];

  const handleToggleCategory = (catId: string) => {
    if (expandedCategory === catId) {
      setExpandedCategory(null);
    } else {
      setExpandedCategory(catId);
    }
  };

  const getFilteredItems = (catId: string) => {
    return writings.filter((item) => item.category === catId);
  };

  return (
    <div
      id="writings-page-container"
      className="space-y-12 py-10 w-full max-w-[1600px] mx-auto px-4 md:px-8 lg:px-12 select-text selection:bg-emerald-100 relative"
    >
      {/* DESKTOP VIEW: Continuous Three-Column Grid Layout */}
      <div className="hidden md:grid grid-cols-3 gap-8 items-start">
        {categories.map((cat) => {
          const CatIcon = cat.icon;
          const items = getFilteredItems(cat.id);

          return (
            <div
              key={cat.id}
              id={`desktop-column-${cat.id}`}
              className="space-y-6 flex flex-col h-full bg-white border border-stone-200 p-6 rounded-2xl shadow-xs"
            >
              {/* Column Category Title Block */}
              <div className="space-y-2 pb-4 border-b border-stone-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <div className="p-2 border border-stone-150 rounded-lg bg-stone-50">
                      <CatIcon className="w-5 h-5 text-stone-700" />
                    </div>
                    <h3 className="font-display font-bold text-stone-900 text-base tracking-tight leading-tight">
                      {cat.title}
                    </h3>
                  </div>

                  {/* Add document trigger */}
                  {editModeActive && (
                    <button
                      onClick={() => setEditingItem(null)} // Null means Add New
                      className="p-1 px-2 border border-emerald-200 bg-emerald-50 rounded-lg text-emerald-700 cursor-pointer hover:bg-emerald-100 transition-colors"
                      title="Insert document"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <p className="text-[11px] text-stone-400 leading-normal font-sans">
                  {cat.description}
                </p>
              </div>

              {/* Publication Article Stack */}
              <div className="space-y-4 flex-1">
                {items.length === 0 ? (
                  <p className="text-xs text-stone-400 font-mono italic">No documents listed.</p>
                ) : (
                  items.map((item) => (
                    <div
                      key={item.id}
                      id={`writing-card-${item.id}`}
                      onClick={() => onOpenWriting(item.id)}
                      className="group p-5 bg-stone-50/50 hover:bg-white border border-stone-150/70 hover:border-emerald-600/35 rounded-xl transition-all hover:shadow-md cursor-pointer flex flex-col justify-between h-44 border-l-4 hover:border-l-emerald-600 relative overflow-hidden"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className={`text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${cat.tagColor}`}>
                            {cat.id}
                          </span>
                          <span className="text-[10px] text-stone-400 font-mono">{item.date}</span>
                        </div>
                        
                        <div className="flex items-start justify-between gap-1">
                          <h4 className="font-display font-bold text-stone-900 text-sm leading-snug group-hover:text-emerald-700 transition-colors line-clamp-2">
                            {item.title}
                          </h4>

                          {/* Quick Edit */}
                          {editModeActive && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setEditingItem(item);
                              }}
                              className="p-1 border border-stone-250 hover:bg-emerald-50 rounded text-stone-500 hover:text-emerald-800 transition-colors shrink-0 cursor-pointer"
                              title="Edit item specs"
                            >
                              <Edit className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                        
                        <p className="text-[11px] text-stone-500 line-clamp-2 font-sans leading-normal">
                          {item.summary}
                        </p>
                      </div>

                      {/* Read button anchor */}
                      <div className="flex items-center space-x-1.5 text-xs text-stone-400 group-hover:text-emerald-700 transition-colors font-semibold self-start pt-1 font-sans">
                        <span>Read Manuscript</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* MOBILE VIEW: Collapsible Vertical Accordion Trays */}
      <div className="md:hidden space-y-4">
        {categories.map((cat) => {
          const CatIcon = cat.icon;
          const items = getFilteredItems(cat.id);
          const isExpanded = expandedCategory === cat.id;

          return (
            <div
              key={cat.id}
              id={`mobile-accordion-${cat.id}`}
              className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs"
            >
              {/* Accordion header button click trigger */}
              <div
                id={`accordion-trigger-${cat.id}`}
                className="w-full flex items-center justify-between p-5 text-left border-b border-stone-100 bg-stone-50/50 cursor-pointer"
                onClick={() => handleToggleCategory(cat.id)}
              >
                <div className="flex items-center space-x-3 pr-2">
                  <CatIcon className="w-5 h-5 text-stone-700 shrink-0" />
                  <div className="space-y-0.5">
                    <span className="font-display font-bold text-stone-900 text-sm leading-tight">
                      {cat.title}
                    </span>
                    <span className="block text-[10px] text-stone-400 font-mono tracking-tight font-medium">
                      {items.length} Elements Listed
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {editModeActive && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingItem(null); // Null means Add New
                      }}
                      className="p-1 px-1.5 border border-emerald-200 bg-emerald-50 rounded-lg text-emerald-700 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  )}
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-stone-500" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-stone-500" />
                  )}
                </div>
              </div>

              {/* Collapsed container tray */}
              {isExpanded && (
                <div className="p-5 space-y-4 bg-white">
                  {items.length === 0 ? (
                    <p className="text-xs text-stone-400 font-mono italic">No documents listed.</p>
                  ) : (
                    items.map((item) => (
                      <div
                        key={item.id}
                        id={`writing-card-${item.id}`}
                        onClick={() => onOpenWriting(item.id)}
                        className="group p-5 bg-stone-50 rounded-xl border border-stone-150 border-l-4 border-l-emerald-600 transition-all cursor-pointer space-y-2.5 relative"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] text-stone-400 font-mono">{item.date}</span>
                          
                          {editModeActive && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setEditingItem(item);
                              }}
                              className="p-1 border border-stone-250 bg-white rounded text-stone-500 hover:text-emerald-800 transition-colors cursor-pointer"
                            >
                              <Edit className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                        <h4 className="font-display font-bold text-stone-900 text-sm leading-snug">
                          {item.title}
                        </h4>
                        <p className="text-xs text-stone-500 font-sans leading-normal">
                          {item.summary}
                        </p>
                        
                        <div className="flex items-center space-x-1 border-t border-stone-150 pt-2.5 text-xs text-emerald-800 font-semibold font-sans">
                          <span>Open Manuscript</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {editingItem !== undefined && (
        <WritingItemEditModal 
          item={editingItem} 
          onClose={() => setEditingItem(undefined)} 
        />
      )}

    </div>
  );
};
