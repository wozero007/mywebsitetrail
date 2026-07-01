import React, { useState, useEffect } from 'react';
import { X, Upload, Plus, Trash2, Save, FileImage, Camera, Palette, Link, Check, Image as ImageIcon } from 'lucide-react';
import { GalleryImage } from '../data/galleryData';
import { WritingItem } from '../data/writingsData';
import { Announcement, CVProfile, CVSimpleBlock, SiteSettings, useDb } from '../context/DbContext';

// Helper to convert files to Base64
const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};

interface BannerImagePickerProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  gallery: GalleryImage[];
  idPrefix: string;
}

export const BannerImagePicker: React.FC<BannerImagePickerProps> = ({ label, value, onChange, gallery, idPrefix }) => {
  const photos = gallery.filter((img) => img.category !== 'sketch');
  const drawings = gallery.filter((img) => img.category === 'sketch');

  const [activeTab, setActiveTabInner] = useState<'upload' | 'photography' | 'drawings' | 'url'>(() => {
    if (!value) return 'upload';
    if (value.startsWith('data:image/')) return 'upload';
    if (photos.some(p => p.imageUrlOriginal === value || p.imageUrlCompressed === value)) return 'photography';
    if (drawings.some(d => d.imageUrlOriginal === value || d.imageUrlCompressed === value)) return 'drawings';
    return 'url';
  });

  const [dragActive, setDragActive] = useState(false);

  const handleFileUpload = async (file: File) => {
    try {
      const base64 = await fileToBase64(file);
      onChange(base64);
    } catch (err) {
      console.error("Error converting file to Base64:", err);
    }
  };

  const onDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const onDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      await handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const onFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      await handleFileUpload(e.target.files[0]);
    }
  };

  return (
    <div className="space-y-3 p-3 bg-stone-50 border border-stone-200 rounded-2xl">
      <div className="flex items-center justify-between">
        <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-500 font-bold">{label}</label>
        {value && (
          <span className="text-[9px] font-mono bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-100">
            Active Image
          </span>
        )}
      </div>

      {/* Visual Live Aspect Ratio Preview */}
      {value && (
        <div className="relative h-20 w-full rounded-xl overflow-hidden border border-stone-200 bg-stone-100 group shadow-xs">
          <img 
            src={value} 
            alt="Banner preview" 
            className="w-full h-full object-cover" 
            referrerPolicy="no-referrer"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=800";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 via-transparent to-transparent flex items-end p-2">
            <span className="text-[9px] text-white font-medium bg-stone-900/60 px-2 py-1 rounded-lg backdrop-blur-xs">Live Banner Preview</span>
          </div>
        </div>
      )}

      {/* Mode Selectors */}
      <div className="flex flex-wrap gap-1 border-b border-stone-200 pb-2">
        <button
          type="button"
          onClick={() => setActiveTabInner('upload')}
          className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'upload' ? 'bg-stone-900 text-white shadow-xs' : 'bg-transparent text-stone-500 hover:text-stone-800 hover:bg-stone-100'
          }`}
        >
          <Upload className="w-3.5 h-3.5" />
          <span>Upload</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTabInner('photography')}
          className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'photography' ? 'bg-stone-900 text-white shadow-xs' : 'bg-transparent text-stone-500 hover:text-stone-800 hover:bg-stone-100'
          }`}
        >
          <Camera className="w-3.5 h-3.5" />
          <span>Photography</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTabInner('drawings')}
          className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'drawings' ? 'bg-stone-900 text-white shadow-xs' : 'bg-transparent text-stone-500 hover:text-stone-800 hover:bg-stone-100'
          }`}
        >
          <Palette className="w-3.5 h-3.5" />
          <span>Drawings</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTabInner('url')}
          className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'url' ? 'bg-stone-900 text-white shadow-xs' : 'bg-transparent text-stone-500 hover:text-stone-800 hover:bg-stone-100'
          }`}
        >
          <Link className="w-3.5 h-3.5" />
          <span>URL</span>
        </button>
      </div>

      {/* Pane Content */}
      <div className="pt-1">
        {activeTab === 'upload' && (
          <div 
            onDragEnter={onDrag} 
            onDragOver={onDrag} 
            onDragLeave={onDrag} 
            onDrop={onDrop}
            className={`p-4 border-2 border-dashed rounded-xl text-center transition-colors cursor-pointer flex flex-col items-center justify-center space-y-1.5 ${
              dragActive ? 'border-emerald-600 bg-emerald-50/50' : 'border-stone-200 hover:border-stone-300 bg-white'
            }`}
            onClick={() => document.getElementById(`banner-upload-${idPrefix}`)?.click()}
          >
            <Upload className="w-5 h-5 text-stone-400" />
            <div className="text-xs text-stone-600">
              Drag file here or <span className="text-emerald-750 font-semibold underline">browse</span>
            </div>
            <p className="text-[9px] text-stone-400 font-mono">Compatible with standard formats (PNG, JPG, SVG). Converts to Base64.</p>
            <input 
              type="file" 
              id={`banner-upload-${idPrefix}`} 
              accept="image/*" 
              onChange={onFileSelect} 
              className="hidden" 
            />
          </div>
        )}

        {activeTab === 'photography' && (
          <div>
            {photos.length === 0 ? (
              <p className="text-[11px] text-stone-400 font-medium italic text-center py-2">No photos found in photography database.</p>
            ) : (
              <div className="grid grid-cols-4 gap-1.5 max-h-[140px] overflow-y-auto pr-1">
                {photos.map((item) => {
                  const itemUrl = item.imageUrlOriginal || item.imageUrlCompressed;
                  const isSelected = value === itemUrl;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onChange(itemUrl)}
                      className={`relative aspect-video rounded-lg overflow-hidden bg-stone-100 border transition-all ${
                        isSelected ? 'border-emerald-600 ring-2 ring-emerald-600/30' : 'border-stone-200 hover:border-stone-350'
                      }`}
                      title={`${item.titleEn}`}
                    >
                      <img src={item.imageUrlCompressed || itemUrl} alt={item.titleEn} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      {isSelected && (
                        <div className="absolute inset-0 bg-emerald-950/40 flex items-center justify-center">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'drawings' && (
          <div>
            {drawings.length === 0 ? (
              <p className="text-[11px] text-stone-400 font-medium italic text-center py-2">No drawings/sketches found in database.</p>
            ) : (
              <div className="grid grid-cols-4 gap-1.5 max-h-[140px] overflow-y-auto pr-1">
                {drawings.map((item) => {
                  const itemUrl = item.imageUrlOriginal || item.imageUrlCompressed;
                  const isSelected = value === itemUrl;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onChange(itemUrl)}
                      className={`relative aspect-video rounded-lg overflow-hidden bg-stone-100 border transition-all ${
                        isSelected ? 'border-emerald-600 ring-2 ring-emerald-600/30' : 'border-stone-200 hover:border-stone-350'
                      }`}
                      title={item.titleEn}
                    >
                      <img src={item.imageUrlCompressed || itemUrl} alt={item.titleEn} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      {isSelected && (
                        <div className="absolute inset-0 bg-emerald-950/40 flex items-center justify-center">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'url' && (
          <div className="space-y-1.5">
            <input 
              type="text" 
              value={value} 
              onChange={(e) => onChange(e.target.value)}
              className="w-full text-xs p-2.5 border border-stone-200 rounded-lg font-mono text-[11px] bg-white"
              placeholder="e.g. https://images.unsplash.com/..."
              required
            />
            <p className="text-[9px] text-stone-400 font-mono">Input a visual resource URL link (Unsplash, Imgur, etc.)</p>
          </div>
        )}
      </div>
    </div>
  );
};

/* 1. Modal to Edit or Add Photos / Sketches */
interface GalleryEditProps {
  item: GalleryImage | null; // null means "Add New"
  defaultCategory?: 'nature' | 'architecture' | 'geometry' | 'math-art' | 'scenic' | 'sketch';
  onClose: () => void;
}

export const GalleryItemEditModal: React.FC<GalleryEditProps> = ({ item, defaultCategory, onClose }) => {
  const { saveGalleryItem, deleteGalleryItem } = useDb();
  const [confirmDelete, setConfirmDelete] = useState(false);
  
  const [id] = useState(item?.id || `image-${Date.now()}`);
  const [titleKn, setTitleKn] = useState(item?.titleKn || '');
  const [titleEn, setTitleEn] = useState(item?.titleEn || '');
  const [desc, setDesc] = useState(item?.desc || '');
  const [category, setCategory] = useState<any>(item?.category || defaultCategory || 'scenic');
  const [imageUrlCompressed, setImageUrlCompressed] = useState(item?.imageUrlCompressed || '');
  const [imageUrlOriginal, setImageUrlOriginal] = useState(item?.imageUrlOriginal || '');
  const [aspectRatio, setAspectRatio] = useState<any>(item?.aspectRatio || '4:3');
  const [isArchive, setIsArchive] = useState(item?.isArchive || false);
  const [saving, setSaving] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleFileUpload = async (file: File) => {
    try {
      const base64 = await fileToBase64(file);
      setImageUrlCompressed(base64);
      setImageUrlOriginal(base64); // Fallback both to same high-quality
    } catch (err) {
      console.error("Base64 conversion failed", err);
    }
  };

  const onDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const onDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      await handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const onFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      await handleFileUpload(e.target.files[0]);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleKn || !titleEn || !imageUrlCompressed) {
      alert("Please provide captions and an image asset.");
      return;
    }
    setSaving(true);
    try {
      await saveGalleryItem({
        id,
        titleKn,
        titleEn,
        desc,
        category,
        imageUrlCompressed,
        imageUrlOriginal: imageUrlOriginal || imageUrlCompressed,
        aspectRatio,
        isArchive
      });
      onClose();
    } catch (err) {
      alert("Failed to write to database.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    setSaving(true);
    try {
      await deleteGalleryItem(id);
      onClose();
    } catch (err) {
      alert("Failed to delete.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-xs select-text">
      <div className="bg-white rounded-3xl border border-stone-200 shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-stone-100 flex items-center justify-between bg-stone-50">
          <h3 className="font-display font-extrabold text-stone-900 text-lg">
            {item ? "Configure Gallery Element" : "Insert Photographic Element"}
          </h3>
          <button onClick={onClose} className="p-2 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-full cursor-pointer transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Form */}
        <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-4 flex-1">
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Title (Kannada)</label>
              <input 
                type="text" 
                value={titleKn} 
                onChange={(e) => setTitleKn(e.target.value)}
                placeholder="ಉದಾ: ಹೊಸ ಬೆಟ್ಟ"
                className="w-full text-xs p-3 border border-stone-200 rounded-xl focus:border-emerald-600 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Title (English)</label>
              <input 
                type="text" 
                value={titleEn} 
                onChange={(e) => setTitleEn(e.target.value)}
                placeholder="Ex: The Golden Ridge"
                className="w-full text-xs p-3 border border-stone-200 rounded-xl focus:border-emerald-600 focus:outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Caption / Description</label>
            <textarea 
              value={desc} 
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Give details of geometric perspective..."
              rows={2}
              className="w-full text-xs p-3 border border-stone-200 rounded-xl focus:border-emerald-600 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Aspect Ratio</label>
              <select 
                value={aspectRatio} 
                onChange={(e) => setAspectRatio(e.target.value as any)}
                className="w-full text-xs p-3 border border-stone-200 rounded-xl bg-white focus:border-emerald-600 focus:outline-none"
              >
                <option value="4:3">4:3 (Landscape Standard)</option>
                <option value="16:9">16:9 (HD Landscape)</option>
                <option value="1:1">1:1 (Square)</option>
                <option value="3:4">3:4 (Portrait)</option>
              </select>
            </div>
          </div>

          <div className="flex items-center space-x-2 py-1">
            <input 
              type="checkbox" 
              id="isArchiveCheck" 
              checked={isArchive} 
              onChange={(e) => setIsArchive(e.target.checked)}
              className="rounded text-emerald-600 focus:ring-emerald-500"
            />
            <label htmlFor="isArchiveCheck" className="text-xs text-stone-600 font-sans select-none">
              Save in <strong>Historical Archives</strong> instead of Active Gallery
            </label>
          </div>

          {/* Image URL input only */}
          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Image URL</label>
            <input 
              type="text" 
              value={imageUrlCompressed} 
              onChange={(e) => {
                setImageUrlCompressed(e.target.value);
                setImageUrlOriginal(e.target.value);
              }}
              placeholder="https://images.unsplash.com/... or picsum.photos/..."
              className="w-full text-xs p-3 border border-stone-200 rounded-xl focus:border-emerald-600 focus:outline-none"
              required
            />
            {imageUrlCompressed && (
              <div className="mt-2 text-center p-2 border border-stone-100 bg-stone-50 rounded-xl">
                <p className="text-[9px] font-mono text-stone-400 uppercase font-semibold mb-1">Preview</p>
                <img src={imageUrlCompressed} alt="Preview" className="h-20 mx-auto object-contain rounded-lg shadow-sm" />
              </div>
            )}
          </div>

          {/* Save/Delete buttons */}
          <div className="pt-4 border-t border-stone-100 flex items-center justify-between gap-4">
            {item ? (
              <button 
                type="button" 
                onClick={handleDelete}
                className={`px-4 py-2.5 font-mono text-xs font-semibold rounded-full border cursor-pointer transition-colors flex items-center space-x-1 ${
                  confirmDelete 
                    ? 'bg-red-650 text-white border-red-700 hover:bg-red-700 bg-red-600' 
                    : 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100'
                }`}
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{confirmDelete ? 'Confirm Deletion!' : 'Delete Asset'}</span>
              </button>
            ) : <div />}

            <div className="flex items-center space-x-2">
              <button 
                type="button" 
                onClick={onClose}
                className="px-4 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-600 font-mono text-xs font-semibold rounded-full cursor-pointer transition-colors"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                disabled={saving}
                className="px-5 py-2.5 bg-stone-900 hover:bg-stone-800 disabled:bg-stone-400 text-white font-mono text-xs font-semibold rounded-full cursor-pointer transition-colors flex items-center space-x-1"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{saving ? 'Writing...' : 'Save Changes'}</span>
              </button>
            </div>
          </div>

        </form>
      </div>
    </div>
  );
};


/* 2. Modal to Edit or Add Writings (Manuscripts / Poems / Stories) */
interface WritingsEditProps {
  item: WritingItem | null;
  onClose: () => void;
}

export const WritingItemEditModal: React.FC<WritingsEditProps> = ({ item, onClose }) => {
  const { saveWritingItem, deleteWritingItem } = useDb();
  const [confirmDelete, setConfirmDelete] = useState(false);

  const [id] = useState(item?.id || `writing-${Date.now()}`);
  const [category, setCategory] = useState<any>(item?.category || 'mathematics');
  const [title, setTitle] = useState(item?.title || '');
  const [date, setDate] = useState(item?.date || new Date().toISOString().split('T')[0]);
  const [summary, setSummary] = useState(item?.summary || '');
  const [content, setContent] = useState(item?.content || '');
  const [layoutMode, setLayoutMode] = useState<any>(item?.layoutMode || 'prose');
  const [saving, setSaving] = useState(false);

  // Simple solution sheet manager
  const [solutions, setSolutions] = useState<Array<{ title: string; content: string }>>(item?.solutions || []);

  const handleAddSolution = () => {
    setSolutions([...solutions, { title: 'Solution Sheet', content: 'Stepwise math proofs...' }]);
  };

  const handleUpdateSolution = (index: number, key: 'title' | 'content', value: string) => {
    const updated = [...solutions];
    updated[index][key] = value;
    setSolutions(updated);
  };

  const handleRemoveSolution = (index: number) => {
    setSolutions(solutions.filter((_, i) => i !== index));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !summary || !content) {
      alert("Please provide a title, summary sentence, and main body.");
      return;
    }
    setSaving(true);
    try {
      await saveWritingItem({
        id,
        category,
        title,
        date,
        summary,
        content,
        layoutMode,
        solutions: category === 'mathematics' ? solutions : undefined
      });
      onClose();
    } catch (err) {
      alert("Failed to write writings to database.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    setSaving(true);
    try {
      await deleteWritingItem(id);
      onClose();
    } catch (err) {
      alert("Failed to delete.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-xs select-text">
      <div className="bg-white rounded-3xl border border-stone-200 shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        <div className="p-6 border-b border-stone-100 flex items-center justify-between bg-stone-50">
          <h3 className="font-display font-extrabold text-stone-900 text-lg">
            {item ? "Edit Manuscript Details" : "Publish New Manuscript Entry"}
          </h3>
          <button onClick={onClose} className="p-2 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-full cursor-pointer transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-4 flex-1">
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Type / Category</label>
              <select 
                value={category} 
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full text-xs p-3 border border-stone-200 rounded-xl bg-white focus:border-emerald-600 focus:outline-none"
              >
                <option value="mathematics">Mathematics Research</option>
                <option value="poetic">Poetic Writing</option>
                <option value="stories">Stories & Fictional Essays</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Publication Date</label>
              <input 
                type="date" 
                value={date} 
                onChange={(e) => setDate(e.target.value)}
                className="w-full text-xs p-3 border border-stone-200 rounded-xl focus:border-emerald-600 focus:outline-none"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Document Title</label>
              <input 
                type="text" 
                value={title} 
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: Ascent of Orthogonal Integrals"
                className="w-full text-xs p-3 border border-stone-200 rounded-xl focus:border-emerald-600 focus:outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Short Summary (Shown in Lists)</label>
            <input 
              type="text" 
              value={summary} 
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Give a clean brief overview of what this work derives..."
              className="w-full text-xs p-3 border border-stone-200 rounded-xl focus:border-emerald-600 focus:outline-none"
              required
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold">Main Manuscript Content (Supports LaTeX i.e. $...$ or $$...$$)</label>
              <div className="flex items-center space-x-1 text-[10px] uppercase font-mono font-bold">
                <span className="text-stone-400">Layout:</span>
                <button 
                  type="button" 
                  onClick={() => setLayoutMode('prose')}
                  className={`px-1.5 py-0.5 rounded ${layoutMode === 'prose' ? 'bg-emerald-600 text-white' : 'bg-stone-100 text-stone-600'}`}
                >Prose</button>
                <button 
                  type="button" 
                  onClick={() => setLayoutMode('poetic')}
                  className={`px-1.5 py-0.5 rounded ${layoutMode === 'poetic' ? 'bg-emerald-600 text-white' : 'bg-stone-100 text-stone-600'}`}
                >Poetic</button>
              </div>
            </div>
            <textarea 
              value={content} 
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write the full poem or prose draft here..."
              rows={8}
              className="w-full text-xs p-3 border border-stone-200 rounded-xl font-mono focus:border-emerald-600 focus:outline-none"
              required
            />
          </div>

          {/* Stepwise math solutions editor */}
          {category === 'mathematics' && (
            <div className="p-4 border border-stone-150 bg-stone-50 rounded-2xl space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-display font-bold text-stone-800 text-xs uppercase tracking-wider">
                  Complete Stepwise Proof / Solution Sheets
                </h4>
                <button 
                  type="button" 
                  onClick={handleAddSolution}
                  className="px-2.5 py-1 border border-stone-300 bg-white hover:bg-stone-100 font-mono text-[10px] font-bold rounded-lg flex items-center space-x-1 cursor-pointer"
                >
                  <Plus className="w-3 h-3 text-emerald-600" />
                  <span>Insert Proof Sheet</span>
                </button>
              </div>

              {solutions.length === 0 ? (
                <p className="text-[10px] text-stone-400 font-mono italic">No solutions appended. Add proof sheets to have visual calculations sheets inside the viewer modal.</p>
              ) : (
                <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                  {solutions.map((sol, index) => (
                    <div key={index} className="p-3 border border-stone-250 bg-white rounded-xl space-y-2 relative">
                      <button 
                        type="button" 
                        onClick={() => handleRemoveSolution(index)}
                        className="absolute right-2 top-2 p-1 text-red-500 hover:bg-red-50 rounded"
                        title="Delete this step"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                      <div>
                        <input 
                          type="text" 
                          value={sol.title} 
                          onChange={(e) => handleUpdateSolution(index, 'title', e.target.value)}
                          placeholder="Ex: Step 1: Derivative expansion"
                          className="w-11/12 text-[11px] font-bold p-1.5 border-b border-stone-150 focus:outline-none"
                        />
                      </div>
                      <div>
                        <textarea 
                          value={sol.content} 
                          onChange={(e) => handleUpdateSolution(index, 'content', e.target.value)}
                          placeholder="Detailed calculations (latex parsed)"
                          rows={3}
                          className="w-full text-xs p-2 border border-stone-200 rounded font-mono focus:outline-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Operations footer */}
          <div className="pt-4 border-t border-stone-100 flex items-center justify-between gap-4">
            {item ? (
              <button 
                type="button" 
                onClick={handleDelete}
                className={`px-4 py-2.5 font-mono text-xs font-semibold rounded-full border cursor-pointer transition-colors flex items-center space-x-1 ${
                  confirmDelete 
                    ? 'bg-red-650 text-white border-red-700 hover:bg-red-700 bg-red-600' 
                    : 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100'
                }`}
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{confirmDelete ? 'Confirm Deletion!' : 'Delete Manuscript'}</span>
              </button>
            ) : <div />}

            <div className="flex items-center space-x-2">
              <button 
                type="button" 
                onClick={onClose}
                className="px-4 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-600 font-mono text-xs font-semibold rounded-full cursor-pointer transition-colors"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                disabled={saving}
                className="px-5 py-2.5 bg-stone-900 hover:bg-stone-800 disabled:bg-stone-400 text-white font-mono text-xs font-semibold rounded-full cursor-pointer transition-colors flex items-center space-x-1"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{saving ? 'Saving...' : 'Publish Manuscript'}</span>
              </button>
            </div>
          </div>

        </form>
      </div>
    </div>
  );
};


/* 3. Modal to Edit or Add announcements (News bulletin on Home) */
interface AnnEditProps {
  item: Announcement | null;
  onClose: () => void;
}

export const AnnouncementEditModal: React.FC<AnnEditProps> = ({ item, onClose }) => {
  const { saveAnnouncement, deleteAnnouncement } = useDb();
  const [confirmDelete, setConfirmDelete] = useState(false);
  
  const [id] = useState(item?.id || `ann-${Date.now()}`);
  const [date, setDate] = useState(item?.date || 'May 2026');
  const [title, setTitle] = useState(item?.title || '');
  const [desc, setDesc] = useState(item?.desc || '');
  const [targetPage, setTargetPage] = useState<any>(item?.targetPage || 'home');
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !desc) {
      alert("Please provide title and description.");
      return;
    }
    setSaving(true);
    try {
      await saveAnnouncement({ id, date, title, desc, targetPage });
      onClose();
    } catch (err) {
      alert("Failed to write announcement.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    setSaving(true);
    try {
      await deleteAnnouncement(id);
      onClose();
    } catch (err) {
      alert("Failed to delete.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-xs select-text">
      <div className="bg-white rounded-3xl border border-stone-200 shadow-2xl w-full max-w-md overflow-hidden flex flex-col">
        <div className="p-6 border-b border-stone-100 flex items-center justify-between bg-stone-50">
          <h3 className="font-display font-extrabold text-stone-900 text-base">
            {item ? "Configure Announcement" : "Create News Bulletin"}
          </h3>
          <button onClick={onClose} className="p-2 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-full cursor-pointer transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Timeline Heading</label>
              <input 
                type="text" 
                value={date} 
                onChange={(e) => setDate(e.target.value)}
                placeholder="Ex: June 2026"
                className="w-full text-xs p-3 border border-stone-200 rounded-xl focus:border-emerald-600 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Redirect Tab</label>
              <select 
                value={targetPage} 
                onChange={(e) => setTargetPage(e.target.value as any)}
                className="w-full text-xs p-3 border border-stone-200 rounded-xl bg-white focus:border-emerald-600"
              >
                <option value="home">Home Tab</option>
                <option value="photography">Photography Gallery</option>
                <option value="drawings">Sketches drawings</option>
                <option value="writings">Writings list</option>
                <option value="cv">Curriculum Vitae (CV)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Update Heading</label>
            <input 
              type="text" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Accepted publication in Special Functions"
              className="w-full text-xs p-3 border border-stone-200 rounded-xl focus:border-emerald-600 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Bulletin Summary Description</label>
            <textarea 
              value={desc} 
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Enter details..."
              rows={3}
              className="w-full text-xs p-3 border border-stone-200 rounded-xl focus:border-emerald-600 focus:outline-none"
              required
            />
          </div>

          <div className="pt-4 border-t border-stone-100 flex items-center justify-between gap-2">
            {item ? (
              <button 
                type="button" 
                onClick={handleDelete}
                className={`px-3.5 py-2 font-mono text-xs font-semibold rounded-full border cursor-pointer transition-colors ${
                  confirmDelete 
                    ? 'bg-red-650 text-white border-red-700 hover:bg-red-700 bg-red-600' 
                    : 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100'
                }`}
              >
                {confirmDelete ? 'Confirm Deletion!' : 'Delete'}
              </button>
            ) : <div />}

            <div className="flex items-center space-x-2">
              <button 
                type="button" 
                onClick={onClose}
                className="px-3.5 py-2 bg-stone-100 text-stone-600 font-mono text-xs font-semibold rounded-full cursor-pointer"
              >Cancel</button>
              <button 
                type="submit" 
                disabled={saving}
                className="px-4 py-2 bg-stone-900 hover:bg-stone-800 disabled:bg-stone-300 text-white font-mono text-xs font-semibold rounded-full cursor-pointer"
              >
                {saving ? 'Saving...' : 'Deploy News'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};


/* 4. Modal to Edit CV Profile Bio Sidebar */
interface CVProfileEditProps {
  profile: CVProfile;
  onClose: () => void;
}

export const CVProfileEditModal: React.FC<CVProfileEditProps> = ({ profile, onClose }) => {
  const { saveCVProfile } = useDb();

  const [name, setName] = useState(profile.name || '');
  const [role, setRole] = useState(profile.role || '');
  const [avatarUrl, setAvatarUrl] = useState(profile.avatarUrl || '');
  const [affiliation, setAffiliation] = useState(profile.affiliation || '');
  const [researchDomain, setResearchDomain] = useState(profile.researchDomain || '');
  const [supervisors, setSupervisors] = useState(profile.supervisors || '');
  const [languages, setLanguages] = useState(profile.languages || '');
  const [coordinates, setCoordinates] = useState(profile.coordinates || '');
  const [timelineRegistration, setTimelineRegistration] = useState(profile.timelineRegistration || '');
  const [timelineSubmission, setTimelineSubmission] = useState(profile.timelineSubmission || '');
  const [saving, setSaving] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleFileUpload = async (file: File) => {
    try {
      const base64 = await fileToBase64(file);
      setAvatarUrl(base64);
    } catch (err) {
      console.error("Base64 conversion failed", err);
    }
  };

  const onDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const onDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      await handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const onFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      await handleFileUpload(e.target.files[0]);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveCVProfile({
        name,
        role,
        avatarUrl,
        affiliation,
        researchDomain,
        supervisors,
        languages,
        coordinates,
        timelineRegistration,
        timelineSubmission
      });
      onClose();
    } catch (err) {
      alert("Failed saving CV profile changes.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-xs select-text">
      <div className="bg-white rounded-3xl border border-stone-200 shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-stone-100 flex items-center justify-between bg-stone-50">
          <h3 className="font-display font-extrabold text-stone-900 text-base">
            Edit Curriculum Vitae Sidebar Specs
          </h3>
          <button onClick={onClose} className="p-2 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-full cursor-pointer transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-4 flex-1">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Scholar's Full Name</label>
              <input 
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)}
                className="w-full text-xs p-3 border border-stone-200 rounded-xl"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Scholastic Badge Title</label>
              <input 
                type="text" 
                value={role} 
                onChange={(e) => setRole(e.target.value)}
                className="w-full text-xs p-3 border border-stone-200 rounded-xl"
                required
              />
            </div>
          </div>

          <div className="space-y-3 pb-2">
            <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold">Profile Photo Asset</label>
            <div className="flex flex-col sm:flex-row items-center gap-4 p-4 bg-stone-50 rounded-2xl border border-stone-200">
              <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-stone-300 bg-white shadow-inner flex-shrink-0">
                <img 
                  src={avatarUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300&h=300'} 
                  alt="Profile Preview" 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300&h=300';
                  }}
                />
              </div>
              <div 
                onDragEnter={onDrag} 
                onDragOver={onDrag} 
                onDragLeave={onDrag} 
                onDrop={onDrop}
                className={`flex-1 p-4 border border-dashed rounded-xl text-center cursor-pointer transition-colors ${
                  dragActive ? 'border-emerald-600 bg-emerald-50/50' : 'border-stone-300 hover:border-stone-400 bg-white'
                }`}
                onClick={() => document.getElementById('avatar-file-uploader')?.click()}
              >
                <Upload className="w-4 h-4 text-stone-500 mx-auto mb-1" />
                <div className="text-[11px] text-stone-600 font-sans">
                  Drag & Drop or <span className="text-emerald-700 font-semibold underline">browse</span> to upload photo
                </div>
                <input 
                  type="file" 
                  id="avatar-file-uploader" 
                  accept="image/*" 
                  onChange={onFileSelect} 
                  className="hidden" 
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Or Paste Profile Photo Image URL</label>
            <input 
              type="url" 
              value={avatarUrl} 
              onChange={(e) => setAvatarUrl(e.target.value)}
              placeholder="Paste custom image address..."
              className="w-full text-xs p-3 border border-stone-200 rounded-xl"
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Affiliation Office</label>
            <input 
              type="text" 
              value={affiliation} 
              onChange={(e) => setAffiliation(e.target.value)}
              className="w-full text-xs p-3 border border-stone-200 rounded-xl"
              required
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Core Research Domain Description</label>
            <textarea 
              value={researchDomain} 
              onChange={(e) => setResearchDomain(e.target.value)}
              rows={2}
              className="w-full text-xs p-3 border border-stone-200 rounded-xl"
              required
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Academic Supervisors List</label>
            <textarea 
              value={supervisors} 
              onChange={(e) => setSupervisors(e.target.value)}
              placeholder="Ex: Dr. R. Acharya (Principal supervisor)"
              rows={2}
              className="w-full text-xs p-3 border border-stone-200 rounded-xl"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Language Competency</label>
              <input 
                type="text" 
                value={languages} 
                onChange={(e) => setLanguages(e.target.value)}
                className="w-full text-xs p-3 border border-stone-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Alternate Coordinates</label>
              <input 
                type="text" 
                value={coordinates} 
                onChange={(e) => setCoordinates(e.target.value)}
                className="w-full text-xs p-3 border border-stone-200 rounded-xl font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Ph.D Registration date details</label>
              <input 
                type="text" 
                value={timelineRegistration} 
                onChange={(e) => setTimelineRegistration(e.target.value)}
                className="w-full text-xs p-3 border border-stone-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Submission period details</label>
              <input 
                type="text" 
                value={timelineSubmission} 
                onChange={(e) => setTimelineSubmission(e.target.value)}
                className="w-full text-xs p-3 border border-stone-200 rounded-xl"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-stone-100 flex justify-end space-x-2">
            <button 
              type="button" 
              onClick={onClose}
              className="px-4 py-2.5 bg-stone-100 text-stone-600 font-mono text-xs font-semibold rounded-full cursor-pointer"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={saving}
              className="px-5 py-2.5 bg-stone-900 hover:bg-stone-800 disabled:bg-stone-300 text-white font-mono text-xs font-semibold rounded-full cursor-pointer transition-all"
            >
              {saving ? 'Writing...' : 'Update Bio Specs'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};


/* 5. Modal to Edit CV Block timeline items */
interface CVSectionEditProps {
  item: CVSimpleBlock | null;
  defaultType?: 'present-role' | 'publication' | 'experience' | 'qualification' | 'achievement' | 'conference' | 'skill';
  onClose: () => void;
}

export const CVSectionEditModal: React.FC<CVSectionEditProps> = ({ item, defaultType, onClose }) => {
  const { saveCVSectionItem, deleteCVSectionItem } = useDb();
  const [confirmDelete, setConfirmDelete] = useState(false);

  const [id] = useState(item?.id || `cv-item-${Date.now()}`);
  const [type, setType] = useState<any>(item?.type || defaultType || 'publication');
  const [title, setTitle] = useState(item?.title || '');
  const [subtitle, setSubtitle] = useState(item?.subtitle || '');
  const [date, setDate] = useState(item?.date || '');
  const [desc, setDesc] = useState(item?.desc || '');
  const [meta, setMeta] = useState(item?.meta || '');
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) {
      alert("Please provide at least a title.");
      return;
    }
    setSaving(true);
    try {
      await saveCVSectionItem({ id, type, title, subtitle, date, desc, meta });
      onClose();
    } catch (err) {
      alert("Failed saving CV timeline block.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    setSaving(true);
    try {
      await deleteCVSectionItem(id);
      onClose();
    } catch (err) {
      alert("Failed to delete.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-xs select-text">
      <div className="bg-white rounded-3xl border border-stone-200 shadow-2xl w-full max-w-md overflow-hidden flex flex-col">
        <div className="p-6 border-b border-stone-100 flex items-center justify-between bg-stone-50">
          <h3 className="font-display font-extrabold text-stone-900 text-base">
            {item ? "Configure Curriculum Entry" : "Insert Timeline Entry"}
          </h3>
          <button onClick={onClose} className="p-2 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-full cursor-pointer transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-6 space-y-4">
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Target Section</label>
              <select 
                value={type} 
                onChange={(e) => setType(e.target.value as any)}
                className="w-full text-xs p-3 border border-stone-200 rounded-xl bg-white focus:outline-none focus:border-emerald-600"
              >
                <option value="present-role">Present Role</option>
                <option value="publication">Publication Entry</option>
                <option value="experience">Professional Experience</option>
                <option value="qualification">Academic Qualifications</option>
                <option value="achievement">Awards & Fellowships</option>
                <option value="conference">Conferences & Talks</option>
                <option value="skill">Technical Competence</option>
              </select>
            </div>
            
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Time Term / Dates</label>
              <input 
                type="text" 
                value={date} 
                onChange={(e) => setDate(e.target.value)}
                placeholder="Ex: July 2021 — Ongoing"
                className="w-full text-xs p-3 border border-stone-200 rounded-xl focus:outline-none focus:border-emerald-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Core Heading / Title</label>
            <input 
              type="text" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Doctor of Philosophy"
              className="w-full text-xs p-3 border border-stone-200 rounded-xl focus:outline-none focus:border-emerald-600"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Institution / Subtitle</label>
              <input 
                type="text" 
                value={subtitle} 
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="Ex: State University Campus"
                className="w-full text-xs p-3 border border-stone-200 rounded-xl focus:outline-none focus:border-emerald-600"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Meta Category (For Pubs)</label>
              <input 
                type="text" 
                value={meta} 
                onChange={(e) => setMeta(e.target.value)}
                placeholder="Ex: Journal Paper / Vol 42"
                className="w-full text-xs p-3 border border-stone-250 rounded-xl"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Narrative Summary Description</label>
            <textarea 
              value={desc} 
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Provide thesis details, special functions explored..."
              rows={3}
              className="w-full text-xs p-3 border border-stone-200 rounded-xl focus:outline-none focus:border-emerald-600"
            />
          </div>

          <div className="pt-4 border-t border-stone-100 flex justify-between gap-2">
            {item ? (
              <button 
                type="button" 
                onClick={handleDelete}
                className={`px-3.5 py-2 font-mono text-xs font-semibold rounded-full border cursor-pointer transition-colors ${
                  confirmDelete 
                    ? 'bg-red-650 text-white border-red-700 hover:bg-red-700 bg-red-600' 
                    : 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100'
                }`}
              >
                {confirmDelete ? 'Confirm Deletion!' : 'Delete'}
              </button>
            ) : <div />}

            <div className="flex items-center space-x-2">
              <button 
                type="button" 
                onClick={onClose}
                className="px-3.5 py-2 bg-stone-100 text-stone-600 font-mono text-xs font-semibold rounded-full cursor-pointer animate-none"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                disabled={saving}
                className="px-4 py-2 bg-stone-900 hover:bg-stone-800 disabled:bg-stone-300 text-white font-mono text-xs font-semibold rounded-full cursor-pointer"
              >
                {saving ? 'Saving...' : 'Deploy Section'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};


/* 6. Site Settings simple editor for headers */
interface SiteSettingsEditProps {
  settings: SiteSettings;
  onClose: () => void;
  initialTab?: 'branding' | 'heroes';
}

export const SiteSettingsEditModal: React.FC<SiteSettingsEditProps> = ({ settings, onClose, initialTab }) => {
  const { saveSiteSettings, gallery } = useDb();

  const [activeTab, setActiveTab] = useState<'branding' | 'heroes'>(initialTab || 'branding');

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  // Header Branding:
  const [headerBrandLogo, setHeaderBrandLogo] = useState(settings.headerBrandLogo || 'M');
  const [headerBrandName, setHeaderBrandName] = useState(settings.headerBrandName || 'Manjunatha P.');
  const [headerBrandSub, setHeaderBrandSub] = useState(settings.headerBrandSub || 'ಮಂಜುನಾಥ ಪಿ. • SRF Math');

  // Welcome Box:
  const [welcomeTitle, setWelcomeTitle] = useState(settings.welcomeTitle || 'Special Functions & Geometries');
  const [welcomeDesc, setWelcomeDesc] = useState(settings.welcomeDesc || 'Explore the interlinking boundary of Jacobi orthogonality and visual symmetry. This portfolio showcases mathematical research along with physical expressions of geometry in pencil sketches and digital photography.');

  // Hero BG Images:
  const [homeHeroBg, setHomeHeroBg] = useState(settings.homeHeroBg || 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=1920&h=600');
  const [cvHeroBg, setCvHeroBg] = useState(settings.cvHeroBg || 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=1920&h=650');
  const [photoHeroBg, setPhotoHeroBg] = useState(settings.photoHeroBg || 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1920&h=600');
  const [drawingsHeroBg, setDrawingsHeroBg] = useState(settings.drawingsHeroBg || 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=1920&h=600');
  const [writingsHeroBg, setWritingsHeroBg] = useState(settings.writingsHeroBg || 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=1920&h=600');

  // Hero Titles & Descriptions:
  const [homeHeaderTitle, setHomeHeaderTitle] = useState(settings.homeHeaderTitle || 'Symmetry in Motion');
  const [homeHeaderDesc, setHomeHeaderDesc] = useState(settings.homeHeaderDesc || 'Academic Profile, Geometric Photography & Fine Art Pencil Sketches Portfolio of Manjunatha P.');
  const [cvHeaderTitle, setCvHeaderTitle] = useState(settings.cvHeaderTitle || 'Curriculum Vitae');
  const [cvHeaderDesc, setCvHeaderDesc] = useState(settings.cvHeaderDesc || 'Academic Qualifications, Research Contributions, & Technical Competencies');
  const [photoHeaderTitle, setPhotoHeaderTitle] = useState(settings.photoHeaderTitle || 'Photography Portfolio');
  const [photoHeaderDesc, setPhotoHeaderDesc] = useState(settings.photoHeaderDesc || 'Capturing symmetric geometries, organic rhythms, and natural light lattices');
  const [drawingsHeaderTitle, setDrawingsHeaderTitle] = useState(settings.drawingsHeaderTitle || 'Graphite & Ink Sketches');
  const [drawingsHeaderDesc, setDrawingsHeaderDesc] = useState(settings.drawingsHeaderDesc || 'Manual perspective renderings, fractal trees, and geometric symmetries');
  const [writingsHeaderTitle, setWritingsHeaderTitle] = useState(settings.writingsHeaderTitle || 'Selected Writings');
  const [writingsHeaderDesc, setWritingsHeaderDesc] = useState(settings.writingsHeaderDesc || 'Exploring literature, poetic symmetries, narratives, and mathematical proofs');

  // Page Intros:
  const [photoIntroTitle, setPhotoIntroTitle] = useState(settings.photoIntroTitle || 'The Lens of Geometry');
  const [photoIntroTagline, setPhotoIntroTagline] = useState(settings.photoIntroTagline || 'Fine Art & Field Photography Archives');
  const [photoIntroDesc, setPhotoIntroDesc] = useState(settings.photoIntroDesc || 'This digital gallery maps natural geometries and quiet, rural spaces captured across Sagar, Heggodu, and Western South India. In my mathematics research, we manipulate functions and bounds; with a camera, we do the same with light and shadows. Every frame seeks a balanced, symmetrical coordinate boundary.');

  const [drawingsIntroTitle, setDrawingsIntroTitle] = useState(settings.drawingsIntroTitle || 'The Geometry of Graphite');
  const [drawingsIntroTagline, setDrawingsIntroTagline] = useState(settings.drawingsIntroTagline || 'Fine Art Pencil & Ink Symmetries Study');
  const [drawingsIntroDesc, setDrawingsIntroDesc] = useState(settings.drawingsIntroDesc || 'This sketches folder tracks studies in perspective, logarithmic spirals, sacred geometry mandalas, and natural fractals. Drawing is a sensory method of proving theorems; when a graphite point drags across a heavy sheet, we translate infinite equations into physical contrast lines.');

  const [writingsIntroTitle, setWritingsIntroTitle] = useState(settings.writingsIntroTitle || 'Creative & Academic Publications');
  const [writingsIntroTagline, setWritingsIntroTagline] = useState(settings.writingsIntroTagline || "The Scholar's Text library & Proof logs");
  const [writingsIntroDesc, setWritingsIntroDesc] = useState(settings.writingsIntroDesc || 'Welcome to my written directory. Here you will find peer-reviewed research drafts and math problems accompanied by step-by-step solution keys, bilingual Kannada-English poems, and essays detailing field research. Click on any document card to load the viewer modal.');

  const [saving, setSaving] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleLogoUpload = async (file: File) => {
    try {
      const base64 = await fileToBase64(file);
      setHeaderBrandLogo(base64);
    } catch (err) {
      console.error("Base64 conversion failed", err);
    }
  };

  const onLogoDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const onLogoDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      await handleLogoUpload(e.dataTransfer.files[0]);
    }
  };

  const onLogoFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      await handleLogoUpload(e.target.files[0]);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveSiteSettings({
        headerBrandLogo,
        headerBrandName,
        headerBrandSub,

        welcomeTitle,
        welcomeDesc,

        homeHeroBg,
        cvHeroBg,
        photoHeroBg,
        drawingsHeroBg,
        writingsHeroBg,

        homeHeaderTitle,
        homeHeaderDesc,
        cvHeaderTitle,
        cvHeaderDesc,
        photoHeaderTitle,
        photoHeaderDesc,
        drawingsHeaderTitle,
        drawingsHeaderDesc,
        writingsHeaderTitle,
        writingsHeaderDesc,

        photoIntroTitle,
        photoIntroTagline,
        photoIntroDesc,

        drawingsIntroTitle,
        drawingsIntroTagline,
        drawingsIntroDesc,

        writingsIntroTitle,
        writingsIntroTagline,
        writingsIntroDesc
      });
      onClose();
    } catch (err) {
      alert("Failed updating general CMS settings.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-xs select-text">
      <div className="bg-white rounded-3xl border border-stone-200 shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header Header */}
        <div className="p-6 border-b border-stone-100 flex items-center justify-between bg-stone-50">
          <div>
            <h3 className="font-display font-extrabold text-stone-900 text-base">
              Portfolio Site Manager — CMS settings
            </h3>
            <p className="text-[11px] text-stone-500 font-sans mt-0.5">Configure static text and backgrounds instantly across the entire portal</p>
          </div>
          <button onClick={onClose} className="p-2 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-full cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Buttons */}
        <div className="flex border-b border-stone-100 px-6 bg-stone-50/50 text-xs font-semibold gap-4">
          <button
            type="button"
            onClick={() => setActiveTab('branding')}
            className={`py-3 border-b-2 cursor-pointer transition-colors ${activeTab === 'branding' ? 'border-emerald-600 text-emerald-800' : 'border-transparent text-stone-500 hover:text-stone-950'}`}
          >
            Header & Welcome Card
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('heroes')}
            className={`py-3 border-b-2 cursor-pointer transition-colors ${activeTab === 'heroes' ? 'border-emerald-600 text-emerald-800' : 'border-transparent text-stone-500 hover:text-stone-950'}`}
          >
            Page Hero Banners (Titles & Images)
          </button>
        </div>

        <form onSubmit={handleSave} className="p-6 overflow-y-auto max-h-[60vh] space-y-6 flex-1">
          
          {/* TAB 1: BRANDING & WELCOME */}
          {activeTab === 'branding' && (
            <div className="space-y-4">
              <div className="bg-emerald-50/40 p-4 rounded-2xl border border-emerald-100/50 mb-2">
                <p className="text-xs text-emerald-800 leading-relaxed font-medium">
                  Modify the logo emblem, name initials, and translations displayed in the persistent navbar header and the home welcoming module.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Branding Logo (Photo in PNG format, initials, or URL)</label>
                  
                  {/* Photo upload drop zone */}
                  <div className="mb-3">
                    <div 
                      onDragEnter={onLogoDrag} 
                      onDragOver={onLogoDrag} 
                      onDragLeave={onLogoDrag} 
                      onDrop={onLogoDrop}
                      className={`p-4 border-2 border-dashed rounded-2xl text-center transition-colors cursor-pointer flex flex-col items-center justify-center space-y-1.5 ${
                        dragActive ? 'border-emerald-600 bg-emerald-50/50' : 'border-stone-300 hover:border-stone-400 bg-stone-50'
                      }`}
                      onClick={() => document.getElementById('brand-logo-file-uploader')?.click()}
                    >
                      <Upload className="w-5 h-5 text-stone-500" />
                      <div className="text-xs text-stone-600 font-sans">
                        Drag-and-Drop photo here, or <span className="text-emerald-700 font-semibold underline">browse file</span>
                      </div>
                      <p className="text-[10px] text-stone-400 font-mono">Compatible with standard formats (PNG, JPG, SVG). Converts to inline Base64 storage.</p>
                      <input 
                        type="file" 
                        id="brand-logo-file-uploader" 
                        accept="image/*" 
                        onChange={onLogoFileSelect} 
                        className="hidden" 
                      />
                    </div>
                  </div>

                  <input 
                    type="text" 
                    value={headerBrandLogo} 
                    onChange={(e) => setHeaderBrandLogo(e.target.value)}
                    className="w-full text-xs p-3 border border-stone-200 rounded-xl font-mono"
                    placeholder="e.g. https://example.com/logo.png or initials"
                    required
                  />

                  {headerBrandLogo && (
                    <div className="mt-2 flex items-center space-x-3 p-2 bg-stone-50 border border-stone-100 rounded-xl">
                      <div className="w-12 h-12 rounded-lg bg-stone-900 overflow-hidden border border-stone-200 flex items-center justify-center flex-shrink-0">
                        {headerBrandLogo.startsWith('http') || headerBrandLogo.startsWith('/') || headerBrandLogo.startsWith('data:image/') || headerBrandLogo.includes('.png') || headerBrandLogo.includes('.jpg') || headerBrandLogo.includes('.jpeg') || headerBrandLogo.includes('.webp') || headerBrandLogo.includes('.svg') ? (
                          <img src={headerBrandLogo} alt="Logo preview" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                        ) : (
                          <span className="text-white font-medium text-lg font-display">{headerBrandLogo}</span>
                        )}
                      </div>
                      <span className="text-[10px] font-mono text-stone-400 uppercase font-semibold">Live Brand Logo Preview</span>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Branding Academic Name</label>
                    <input 
                      type="text" 
                      value={headerBrandName} 
                      onChange={(e) => setHeaderBrandName(e.target.value)}
                      className="w-full text-xs p-3 border border-stone-200 rounded-xl"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Branding Kannada / English Subtitle</label>
                    <input 
                      type="text" 
                      value={headerBrandSub} 
                      onChange={(e) => setHeaderBrandSub(e.target.value)}
                      className="w-full text-xs p-3 border border-stone-200 rounded-xl"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-stone-100 pt-4 space-y-4">
                <h4 className="font-display font-bold text-stone-900 text-sm">
                  Home Welcome Widget card
                </h4>
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Home Welcome Title</label>
                  <input 
                    type="text" 
                    value={welcomeTitle} 
                    onChange={(e) => setWelcomeTitle(e.target.value)}
                    className="w-full text-xs p-3 border border-stone-200 rounded-xl"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-stone-400 font-bold mb-1">Home Welcome Description</label>
                  <textarea 
                    value={welcomeDesc} 
                    onChange={(e) => setWelcomeDesc(e.target.value)}
                    rows={3}
                    className="w-full text-xs p-3 border border-stone-200 rounded-xl"
                    required
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: HERO BANNERS */}
          {activeTab === 'heroes' && (
            <div className="space-y-6">
              <div className="bg-amber-50/40 p-4 rounded-2xl border border-amber-100/50">
                <p className="text-xs text-amber-800 leading-relaxed font-medium">
                  Select banner illustrations or backgrounds easily. You can upload files from your local device, pick from your Photography or Drawings collections, or provide direct image link addresses.
                </p>
              </div>

              {/* HOME HERO */}
              <div className="p-4 border border-stone-150 rounded-2xl space-y-3">
                <h4 className="font-display font-extrabold text-stone-900 text-xs uppercase tracking-wider">Home Banner config</h4>
                <BannerImagePicker
                  label="Hero Background Image"
                  value={homeHeroBg}
                  onChange={setHomeHeroBg}
                  gallery={gallery}
                  idPrefix="home"
                />
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[9px] font-mono uppercase tracking-wider text-stone-400 mb-1">Header Title</label>
                    <input 
                      type="text" 
                      value={homeHeaderTitle} 
                      onChange={(e) => setHomeHeaderTitle(e.target.value)}
                      className="w-full text-xs p-2 border border-stone-200 rounded-lg"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-mono uppercase tracking-wider text-stone-400 mb-1">Header Subtitle/Description</label>
                    <input 
                      type="text" 
                      value={homeHeaderDesc} 
                      onChange={(e) => setHomeHeaderDesc(e.target.value)}
                      className="w-full text-xs p-2 border border-stone-200 rounded-lg"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* CV HERO */}
              <div className="p-4 border border-stone-150 rounded-2xl space-y-3">
                <h4 className="font-display font-extrabold text-stone-900 text-xs uppercase tracking-wider">CV Banner config</h4>
                <BannerImagePicker
                  label="Hero Background Image"
                  value={cvHeroBg}
                  onChange={setCvHeroBg}
                  gallery={gallery}
                  idPrefix="cv"
                />
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[9px] font-mono uppercase tracking-wider text-stone-400 mb-1">Header Title</label>
                    <input 
                      type="text" 
                      value={cvHeaderTitle} 
                      onChange={(e) => setCvHeaderTitle(e.target.value)}
                      className="w-full text-xs p-2 border border-stone-200 rounded-lg"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-mono uppercase tracking-wider text-stone-400 mb-1">Header Subtitle/Description</label>
                    <input 
                      type="text" 
                      value={cvHeaderDesc} 
                      onChange={(e) => setCvHeaderDesc(e.target.value)}
                      className="w-full text-xs p-2 border border-stone-200 rounded-lg"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* PHOTOGRAPHY HERO */}
              <div className="p-4 border border-stone-150 rounded-2xl space-y-3">
                <h4 className="font-display font-extrabold text-stone-900 text-xs uppercase tracking-wider">Photography Banner config</h4>
                <BannerImagePicker
                  label="Hero Background Image"
                  value={photoHeroBg}
                  onChange={setPhotoHeroBg}
                  gallery={gallery}
                  idPrefix="photo"
                />
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[9px] font-mono uppercase tracking-wider text-stone-400 mb-1">Header Title</label>
                    <input 
                      type="text" 
                      value={photoHeaderTitle} 
                      onChange={(e) => setPhotoHeaderTitle(e.target.value)}
                      className="w-full text-xs p-2 border border-stone-200 rounded-lg"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-mono uppercase tracking-wider text-stone-400 mb-1">Header Subtitle/Description</label>
                    <input 
                      type="text" 
                      value={photoHeaderDesc} 
                      onChange={(e) => setPhotoHeaderDesc(e.target.value)}
                      className="w-full text-xs p-2 border border-stone-200 rounded-lg"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* DRAWINGS HERO */}
              <div className="p-4 border border-stone-150 rounded-2xl space-y-3">
                <h4 className="font-display font-extrabold text-stone-900 text-xs uppercase tracking-wider">Drawings Banner config</h4>
                <BannerImagePicker
                  label="Hero Background Image"
                  value={drawingsHeroBg}
                  onChange={setDrawingsHeroBg}
                  gallery={gallery}
                  idPrefix="drawings"
                />
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[9px] font-mono uppercase tracking-wider text-stone-400 mb-1">Header Title</label>
                    <input 
                      type="text" 
                      value={drawingsHeaderTitle} 
                      onChange={(e) => setDrawingsHeaderTitle(e.target.value)}
                      className="w-full text-xs p-2 border border-stone-200 rounded-lg"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-mono uppercase tracking-wider text-stone-400 mb-1">Header Subtitle/Description</label>
                    <input 
                      type="text" 
                      value={drawingsHeaderDesc} 
                      onChange={(e) => setDrawingsHeaderDesc(e.target.value)}
                      className="w-full text-xs p-2 border border-stone-200 rounded-lg"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* WRITINGS HERO */}
              <div className="p-4 border border-stone-150 rounded-2xl space-y-3">
                <h4 className="font-display font-extrabold text-stone-900 text-xs uppercase tracking-wider">Writings Banner config</h4>
                <BannerImagePicker
                  label="Hero Background Image"
                  value={writingsHeroBg}
                  onChange={setWritingsHeroBg}
                  gallery={gallery}
                  idPrefix="writings"
                />
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[9px] font-mono uppercase tracking-wider text-stone-400 mb-1">Header Title</label>
                    <input 
                      type="text" 
                      value={writingsHeaderTitle} 
                      onChange={(e) => setWritingsHeaderTitle(e.target.value)}
                      className="w-full text-xs p-2 border border-stone-200 rounded-lg"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-mono uppercase tracking-wider text-stone-400 mb-1">Header Subtitle/Description</label>
                    <input 
                      type="text" 
                      value={writingsHeaderDesc} 
                      onChange={(e) => setWritingsHeaderDesc(e.target.value)}
                      className="w-full text-xs p-2 border border-stone-200 rounded-lg"
                      required
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Publish Buttons */}
          <div className="pt-4 border-t border-stone-100 flex justify-end space-x-2">
            <button 
              type="button" 
              onClick={onClose}
              className="px-4 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-600 font-mono text-xs font-semibold rounded-full cursor-pointer transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={saving}
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-300 text-white font-mono text-xs font-semibold rounded-full cursor-pointer transition-all"
            >
              {saving ? 'Publishing updates...' : 'Publish Content Updates'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
