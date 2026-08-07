import React from 'react';
import { useSystem } from '../../context/SystemContext';
import { WALLPAPER_PRESETS } from '../../data/launchersData';
import { Image, Check } from 'lucide-react';

export const GalleryApp: React.FC = () => {
  const { systemSettings, setWallpaper } = useSystem();

  return (
    <div className="h-full bg-slate-900 text-slate-100 p-4 overflow-y-auto space-y-4">
      <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
        <Image className="w-5 h-5 text-sky-400" />
        <span className="font-bold text-sm">Photos & Wallpaper Gallery</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {WALLPAPER_PRESETS.map(wp => {
          const isSelected = systemSettings.wallpaper.id === wp.id;
          return (
            <div
              key={wp.id}
              onClick={() => setWallpaper(wp)}
              className={`h-32 rounded-2xl cursor-pointer border p-4 flex flex-col justify-end relative overflow-hidden transition-all ${wp.thumbnail} ${
                isSelected ? 'border-sky-400 ring-2 ring-sky-400/50 scale-105' : 'border-slate-800 hover:border-slate-600'
              }`}
            >
              <div className="font-semibold text-xs text-white drop-shadow">{wp.title}</div>
              <div className="text-[10px] text-slate-200/80 capitalize">{wp.category} Wallpaper</div>
              {isSelected && (
                <div className="absolute top-2 right-2 bg-sky-500 text-white p-1 rounded-full">
                  <Check className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
