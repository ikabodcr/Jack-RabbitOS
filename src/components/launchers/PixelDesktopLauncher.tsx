import React from 'react';
import { useSystem } from '../../context/SystemContext';
import { WidgetEngine } from './WidgetEngine';
import {
  Search,
  Grid,
  Settings,
  Cpu,
  Terminal,
  Sparkles,
  ShoppingBag,
  Folder,
  Globe,
  Code,
  Activity,
  Image,
  Calculator,
  FileText,
  Mic,
  Sun,
  X,
  Trash2
} from 'lucide-react';

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Settings,
  Cpu,
  Terminal,
  Sparkles,
  ShoppingBag,
  Folder,
  Globe,
  Code,
  Activity,
  Image,
  Calculator,
  FileText,
  LayoutGrid: Grid
};

export const PixelDesktopLauncher: React.FC = () => {
  const {
    installedApps,
    launcherConfig,
    launchApp,
    removeShortcutFromLauncher,
    setAppDrawerOpen
  } = useSystem();

  // Helper for Icon Shapes
  const getShapeClasses = () => {
    switch (launcherConfig.iconShape) {
      case 'circle': return 'rounded-full';
      case 'squircle': return 'rounded-3xl';
      case 'teardrop': return 'rounded-3xl rounded-tr-none';
      case 'square': return 'rounded-xl';
      case 'hexagon': return 'rounded-2xl rotate-45';
      default: return 'rounded-2xl';
    }
  };

  return (
    <div className="w-full h-full p-6 flex flex-col justify-between select-none relative overflow-y-auto font-sans">
      {/* At a Glance Header Bar */}
      {launcherConfig.showAtAGlance && (
        <div
          onClick={() => launchApp('gemini_assistant')}
          className="self-start px-4 py-2.5 rounded-2xl bg-[#121212]/80 backdrop-blur-md border border-white/10 text-[#E0E0E0] flex items-center gap-3 cursor-pointer hover:bg-white/10 transition-all shadow-xl"
        >
          <Sun className="w-5 h-5 text-amber-300 opacity-80" />
          <div>
            <div className="font-serif italic text-xs text-white/90">
              {new Date().toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })} • 72°F Sunny
            </div>
            <div className="text-[10px] text-white/60 flex items-center gap-1 font-mono">
              <Sparkles className="w-3 h-3 text-white/80" /> Ask Gemini AI Assistant
            </div>
          </div>
        </div>
      )}

      {/* Center Active Home Screen Widgets & App Shortcuts Grid */}
      <div className="my-auto py-6 space-y-6">
        {/* Render Widgets */}
        {launcherConfig.widgets.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {launcherConfig.widgets.map(widget => (
              <WidgetEngine key={widget.id} widget={widget} />
            ))}
          </div>
        )}

        {/* Home Screen App Grid */}
        <div
          style={{
            gridTemplateColumns: `repeat(${launcherConfig.gridCols}, minmax(0, 1fr))`
          }}
          className="grid gap-6 max-w-3xl mx-auto p-4"
        >
          {launcherConfig.shortcuts.map(sc => {
            const app = installedApps.find(a => a.id === sc.appId);
            if (!app) return null;
            const IconComp = ICON_MAP[app.iconName] || Grid;

            return (
              <div
                key={sc.id}
                onClick={() => launchApp(app.id)}
                className="group relative flex flex-col items-center cursor-pointer transition-all duration-200 hover:scale-105"
              >
                {/* Delete shortcut badge on hover */}
                <button
                  onClick={e => {
                    e.stopPropagation();
                    removeShortcutFromLauncher(sc.id);
                  }}
                  className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 p-1 bg-white/10 hover:bg-rose-600 rounded-full text-white/60 hover:text-white transition-all z-10"
                  title="Remove shortcut"
                >
                  <X className="w-3 h-3" />
                </button>

                {/* Icon Container */}
                <div
                  className={`w-16 h-16 bg-white/10 border border-white/20 hover:border-white/40 ${getShapeClasses()} flex items-center justify-center text-white shadow-xl mb-2 transition-all`}
                >
                  <IconComp className="w-8 h-8" />
                </div>

                <span className="text-xs font-serif italic text-white/90 drop-shadow text-center truncate w-24">
                  {sc.customLabel || app.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Google / Pixel Search Bar Widget */}
      {launcherConfig.showSearchWidget && (
        <div
          onClick={() => setAppDrawerOpen(true)}
          className="max-w-xl w-full mx-auto px-5 py-3 rounded-2xl bg-[#121212]/90 backdrop-blur-xl border border-white/10 text-[#E0E0E0] flex items-center justify-between cursor-pointer hover:border-white/30 transition-all shadow-2xl mb-4"
        >
          <div className="flex items-center gap-3">
            <Search className="w-5 h-5 text-white/60" />
            <span className="text-xs text-white/40 font-serif italic">Search apps, web, or x86_64 system...</span>
          </div>
          <div className="flex items-center gap-2">
            <Mic className="w-4 h-4 text-white/40" />
            <Sparkles className="w-4 h-4 text-white/60" />
          </div>
        </div>
      )}
    </div>
  );
};
