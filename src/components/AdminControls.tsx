import React, { useState } from 'react';
import { useDb } from '../context/DbContext';
import { ShieldAlert, Edit3, Eye, LogOut, Settings, Plus, CloudDownload } from 'lucide-react';
import { SiteSettingsEditModal } from './AdminEditorModals';
import { firestoreDbId } from '../lib/firebase';

export const AdminControls: React.FC = () => {
  const { 
    isAdmin, 
    editModeActive, 
    setEditModeActive, 
    user, 
    logoutUser, 
    siteSettings,
    siteSettingsTab,
    setSiteSettingsTab,
    pullProdDataToDev
  } = useDb();

  if (!isAdmin) return null;

  return (
    <>
      <div 
        id="admin-floating-controls"
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-stone-900 border border-stone-800 text-stone-100 rounded-full py-2.5 px-6 shadow-2xl flex items-center space-x-4 max-w-[95vw] backdrop-blur-md"
      >
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
          <span className="text-[10px] uppercase font-mono tracking-wider font-extrabold text-stone-400 select-none">
            Admin CMS Panel
          </span>
        </div>

        <div className="h-4 w-[1px] bg-stone-850"></div>

        {/* Edit Mode Toggle Switch */}
        <button
          onClick={() => setEditModeActive(!editModeActive)}
          className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all border outline-none cursor-pointer ${
            editModeActive 
              ? 'bg-emerald-600 text-white border-emerald-500 hover:bg-emerald-500' 
              : 'bg-stone-800 text-stone-300 border-stone-700 hover:bg-stone-700'
          }`}
          title="Toggle edit controls on the portfolio"
        >
          {editModeActive ? (
            <>
              <Edit3 className="w-3.5 h-3.5" />
              <span>Editing Active</span>
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5" />
              <span>Reading Mode</span>
            </>
          )}
        </button>

        {/* Global Page Header/Subtitles Editor Button */}
        {siteSettings && (
          <button
            onClick={() => setSiteSettingsTab('branding')}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-full text-stone-300 hover:text-white text-xs font-semibold hover:bg-stone-800 transition-colors cursor-pointer"
            title="Configure page titles and subtitles"
          >
            <Settings className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Set Enunciato</span>
          </button>
        )}

        {firestoreDbId && (
          <button
            onClick={pullProdDataToDev}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-full text-amber-450 hover:text-amber-300 text-xs font-semibold hover:bg-stone-800 transition-colors cursor-pointer"
            title="Pull all original data from live/production database into this development database"
          >
            <CloudDownload className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Pull Prod Data</span>
          </button>
        )}

        <div className="h-4 w-[1px] bg-stone-850"></div>

        {/* Log Out Button */}
        <button
          onClick={logoutUser}
          className="p-1.5 hover:bg-red-950/40 rounded-full text-stone-400 hover:text-red-400 transition-all cursor-pointer"
          title="Sign Out of Admin Portal"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>

      {siteSettingsTab && (
        <SiteSettingsEditModal 
          settings={siteSettings!} 
          onClose={() => setSiteSettingsTab(null)} 
          initialTab={siteSettingsTab}
        />
      )}
    </>
  );
};
