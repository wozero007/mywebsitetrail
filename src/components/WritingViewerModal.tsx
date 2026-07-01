import React, { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, BookOpen, Link2, Undo2, Calendar, FileText } from 'lucide-react';
import { WritingItem, WRITINGS_DATA } from '../data/writingsData';
import { MathRenderer } from './MathRenderer';

interface WritingViewerModalProps {
  openWritingId: string | null;
  subSolutionIndex: number | null; // Deep link sub index
  onClose: () => void;
  onNavigateWriting: (writingId: string, subIndex: number | null) => void;
}

export const WritingViewerModal: React.FC<WritingViewerModalProps> = ({
  openWritingId,
  subSolutionIndex,
  onClose,
  onNavigateWriting,
}) => {
  const [currentSolutionIdx, setCurrentSolutionIdx] = useState<number | null>(subSolutionIndex);

  // Sync state with deep link changes
  useEffect(() => {
    setCurrentSolutionIdx(subSolutionIndex);
  }, [openWritingId, subSolutionIndex]);

  if (!openWritingId) return null;

  const activeArticle = WRITINGS_DATA.find((w) => w.id === openWritingId);
  if (!activeArticle) return null;

  // Find all articles in the same category to handle sequence navigation
  const categoryArticles = WRITINGS_DATA.filter((w) => w.category === activeArticle.category);
  const activeIndex = categoryArticles.findIndex((w) => w.id === openWritingId);

  const handleNextArticle = () => {
    const nextIdx = (activeIndex + 1) % categoryArticles.length;
    onNavigateWriting(categoryArticles[nextIdx].id, null);
  };

  const handlePrevArticle = () => {
    const prevIdx = (activeIndex - 1 + categoryArticles.length) % categoryArticles.length;
    onNavigateWriting(categoryArticles[prevIdx].id, null);
  };

  const selectSolution = (idx: number | null) => {
    setCurrentSolutionIdx(idx);
    onNavigateWriting(openWritingId, idx);
  };

  // Prevent background body scroll when active
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  // Determine what document content is actually displaying (original vs solution sheet)
  const isViewingSolution = currentSolutionIdx !== null && activeArticle.solutions && activeArticle.solutions[currentSolutionIdx];
  const displayTitle = isViewingSolution
    ? `${activeArticle.solutions![currentSolutionIdx!].title}`
    : activeArticle.title;
  const displayContent = isViewingSolution
    ? activeArticle.solutions![currentSolutionIdx!].content
    : activeArticle.content;

  return (
    <div
      id="writings-viewer-scrim"
      className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      {/* Centered Academic Manuscript Card */}
      <div
        id="writings-manuscript-card"
        className="relative bg-stone-50 w-full max-w-4xl h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-stone-200"
        onClick={(e) => e.stopPropagation()} // Prevent closing on clicking card surface
      >
        
        {/* Modal Top Control Header Toolbar */}
        <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-stone-150 relative z-10 selection:bg-emerald-100">
          <div className="flex items-center space-x-2">
            <BookOpen className="w-5 h-5 text-emerald-600" />
            <span className="font-mono text-xs uppercase text-stone-500 tracking-wider">
              Scholar Document View / {activeArticle.category}
            </span>
          </div>

          <div className="flex items-center space-x-3.5">
            {/* Close trigger button */}
            <button
              id="writings-viewer-close"
              onClick={onClose}
              className="p-1 px-2.5 rounded-full text-xs font-semibold font-sans hover:bg-stone-100 text-stone-600 hover:text-stone-900 border border-transparent hover:border-stone-250 transition-all cursor-pointer flex items-center space-x-1.5"
            >
              <span>Close Document</span>
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Document Manuscript Stage */}
        <div className="flex-1 overflow-y-auto px-6 py-10 md:px-14 md:py-16 bg-stone-50 selection:bg-emerald-150 selection:text-emerald-950">
          
          {/* Solution Sheet Return toggle bar if active */}
          {isViewingSolution && (
            <div className="mb-6">
              <button
                id="writings-solution-back"
                onClick={() => selectSolution(null)}
                className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full border border-emerald-200 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 transition-all cursor-pointer"
              >
                <Undo2 className="w-3.5 h-3.5" />
                <span>Back to Original Article</span>
              </button>
            </div>
          )}

          {/* Document Heading Details Block */}
          <div className="border-b border-stone-200 pb-6 mb-8 text-center">
            
            {/* Bilingual Header Tag */}
            {!isViewingSolution && (
              <div className="flex items-center justify-center space-x-2 mb-2">
                <Calendar className="w-3.5 h-3.5 text-stone-400" />
                <span className="font-mono text-[10px] tracking-widest text-stone-400 uppercase">
                  Published On {activeArticle.date}
                </span>
              </div>
            )}
            
            {isViewingSolution && (
              <span className="font-mono text-[10px] tracking-widest text-emerald-600 uppercase bg-emerald-100/50 px-2.5 py-1 rounded-full font-bold ml-1">
                Supplementary Solution Derived
              </span>
            )}

            <h2 className="font-display font-extrabold text-stone-900 text-2xl md:text-3.5xl tracking-tight mt-1 leading-tight">
              {displayTitle}
            </h2>
            
            {!isViewingSolution && (
              <p className="text-xs text-stone-500 font-sans mt-3 max-w-xl mx-auto italic leading-relaxed">
                "{activeArticle.summary}"
              </p>
            )}
          </div>

          {/* Core Content Body Paragraphs with Alignment and Math Compilation */}
          <div
            id="writings-manuscript-content"
            className={`font-sans leading-relaxed text-stone-800 text-sm md:text-base select-text ${
              activeArticle.layoutMode === 'poetic' && !isViewingSolution
                ? 'text-center max-w-xl mx-auto italic space-y-4 font-serif text-stone-900 leading-loose tracking-wide'
                : 'text-left max-w-3xl mx-auto space-y-5 text-justify hyphens-auto'
            }`}
          >
            {/* Let the MathRenderer parse formulas and strings */}
            <MathRenderer text={displayContent} />
          </div>

          {/* Nested Supplementary Solutions Buttons Row at Bottom of Parent Math Article */}
          {!isViewingSolution && activeArticle.solutions && activeArticle.solutions.length > 0 && (
            <div className="mt-14 pt-8 border-t border-dashed border-stone-350 max-w-3xl mx-auto">
              <h5 className="font-mono text-[11px] font-bold text-stone-400 uppercase tracking-widest mb-4">
                Supplementary Sub-Content & Solutions Available
              </h5>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {activeArticle.solutions.map((sol, index) => (
                  <button
                    key={index}
                    id={`solution-trigger-${index}`}
                    onClick={() => selectSolution(index)}
                    className="flex items-center justify-between p-4 bg-white hover:bg-stone-50 rounded-xl border border-stone-200 border-l-4 border-l-emerald-600 shadow-xs hover:shadow transition-all text-left cursor-pointer group"
                  >
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-stone-800 group-hover:text-emerald-800 transition-colors">
                        {sol.title}
                      </p>
                      <p className="text-[10px] text-stone-400 font-mono">
                        Click to display step-by-step mathematical derivation
                      </p>
                    </div>
                    <FileText className="w-4 h-4 text-stone-400 group-hover:text-emerald-500 transition-colors shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Modal Bottom Navigator Footer Controls */}
        <div className="px-6 py-4 bg-white border-t border-stone-150 flex items-center justify-between relative z-10 selection:bg-emerald-100">
          
          {/* Previous document trigger button */}
          <button
            id="writings-viewer-prev"
            onClick={handlePrevArticle}
            className="flex items-center space-x-2 text-xs font-semibold font-sans px-3.5 py-2 hover:bg-stone-50 rounded-lg text-stone-600 hover:text-stone-900 transition-all cursor-pointer border border-stone-200"
          >
            <ChevronLeft className="w-4 h-4 text-emerald-600" />
            <span>Previous Article</span>
          </button>
          
          <span className="hidden sm:inline font-mono text-[10px] text-stone-400 uppercase tracking-widest">
            {activeIndex + 1} of {categoryArticles.length} in this category
          </span>

          {/* Next document trigger button */}
          <button
            id="writings-viewer-next"
            onClick={handleNextArticle}
            className="flex items-center space-x-2 text-xs font-semibold font-sans px-3.5 py-2 hover:bg-stone-50 rounded-lg text-stone-600 hover:text-stone-900 transition-all cursor-pointer border border-stone-200"
          >
            <span>Next Article</span>
            <ChevronRight className="w-4 h-4 text-emerald-600" />
          </button>
        </div>

      </div>
    </div>
  );
};
