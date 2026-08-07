import React from 'react';
import { useSystem } from '../../context/SystemContext';
import {
  Layers,
  X,
  Columns,
  Maximize2,
  Trash2,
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
  Grid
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

export const RecentsOverview: React.FC = () => {
  const {
    runningApps,
    recentsOpen,
    setRecentsOpen,
    closeApp,
    focusApp,
    restoreApp,
    enterSplitScreen,
    splitScreen
  } = useSystem();

  if (!recentsOpen) return null;

  const handleCloseAll = () => {
    runningApps.forEach(app => closeApp(app.instanceId));
    setRecentsOpen(false);
  };

  const handleSelectSplit = (instanceId: string) => {
    const otherApp = runningApps.find(a => a.instanceId !== instanceId);
    if (otherApp) {
      enterSplitScreen(instanceId, otherApp.instanceId);
    }
    setRecentsOpen(false);
  };

  return (
    <div className="fixed inset-0 z-[9200] flex flex-col justify-between p-6 bg-black/85 backdrop-blur-2xl animate-in fade-in duration-200 text-[#E0E0E0]">
      {/* Top Bar */}
      <div className="flex items-center justify-between max-w-6xl w-full mx-auto">
        <div className="flex items-center gap-3">
          <Layers className="w-5 h-5 text-white" />
          <span className="font-serif italic text-xl text-white/90">Multitask Overview</span>
          <span className="text-xs bg-white/10 text-white/80 border border-white/20 px-3 py-1 rounded-full font-mono">
            {runningApps.length} active tasks
          </span>
        </div>

        <div className="flex items-center gap-3">
          {runningApps.length > 0 && (
            <button
              onClick={handleCloseAll}
              className="px-4 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-600 border border-rose-500/40 text-white text-xs font-semibold flex items-center gap-2 transition-all"
            >
              <Trash2 className="w-4 h-4" /> Clear All Tasks
            </button>
          )}

          <button
            onClick={() => setRecentsOpen(false)}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white/60 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Middle Window Previews Carousel */}
      <div className="flex-1 my-6 max-w-6xl w-full mx-auto flex items-center justify-center overflow-x-auto no-scrollbar py-4">
        {runningApps.length === 0 ? (
          <div className="text-center text-white/40 text-sm flex flex-col items-center gap-3 font-serif italic">
            <Layers className="w-12 h-12 opacity-30 stroke-[1.5]" />
            <span>No running tasks in memory</span>
          </div>
        ) : (
          <div className="flex items-center gap-6 px-4">
            {runningApps.map(app => {
              const IconComp = ICON_MAP[app.iconName] || Grid;
              const isMinimized = app.mode === 'minimized';

              return (
                <div
                  key={app.instanceId}
                  className="w-72 sm:w-80 h-96 bg-[#121212] border border-white/10 hover:border-white/30 rounded-2xl shadow-2xl flex flex-col overflow-hidden transition-all duration-200 hover:scale-105 group relative shrink-0"
                >
                  {/* Card Header */}
                  <div className="p-3 bg-black/60 border-b border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="p-1.5 rounded-lg bg-white/10 text-white border border-white/10">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-serif italic text-white/90 truncate">{app.title}</span>
                    </div>

                    <button
                      onClick={() => closeApp(app.instanceId)}
                      className="p-1 hover:bg-white/10 text-white/60 hover:text-rose-400 rounded transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Mock Screen Content Preview */}
                  <div
                    onClick={() => {
                      if (isMinimized) restoreApp(app.instanceId);
                      else focusApp(app.instanceId);
                      setRecentsOpen(false);
                    }}
                    className="flex-1 bg-[#0D0D0D] p-4 flex flex-col items-center justify-center cursor-pointer relative"
                  >
                    <IconComp className="w-16 h-16 text-white/20 group-hover:text-white/60 transition-colors mb-2" />
                    <span className="text-xs text-white/40 font-mono">
                      {isMinimized ? 'Minimized State' : 'Active Window'}
                    </span>

                    {/* Overlay Action Buttons */}
                    <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                      <button
                        onClick={e => {
                          e.stopPropagation();
                          if (isMinimized) restoreApp(app.instanceId);
                          else focusApp(app.instanceId);
                          setRecentsOpen(false);
                        }}
                        className="px-3.5 py-2 rounded-lg bg-white text-black text-xs font-semibold flex items-center gap-1.5 shadow-lg"
                      >
                        <Maximize2 className="w-3.5 h-3.5" /> Focus
                      </button>

                      {runningApps.length >= 2 && (
                        <button
                          onClick={e => {
                            e.stopPropagation();
                            handleSelectSplit(app.instanceId);
                          }}
                          className="px-3.5 py-2 rounded-lg bg-white/20 border border-white/40 text-white text-xs font-semibold flex items-center gap-1.5 shadow-lg"
                        >
                          <Columns className="w-3.5 h-3.5" /> Split Screen
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Card Footer Info */}
                  <div className="p-2.5 bg-black/40 border-t border-white/10 text-[10px] text-white/40 font-mono flex justify-between">
                    <span>Mode: {app.mode}</span>
                    <span>Z-Index: {app.zIndex}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom Tip */}
      <div className="text-center text-xs text-white/40 font-serif italic">
        Organize multi-window freeform workspaces or initiate side-by-side multitasking.
      </div>
    </div>
  );
};
