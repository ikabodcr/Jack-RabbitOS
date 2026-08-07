import React from 'react';
import { useSystem } from '../../context/SystemContext';
import {
  Grid,
  ChevronLeft,
  Home,
  Layers,
  Palette,
  Settings,
  Terminal,
  Cpu,
  Sparkles,
  ShoppingBag,
  Folder,
  Globe,
  Code,
  Activity,
  Image,
  Calculator,
  FileText,
  Sliders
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

export const Taskbar: React.FC = () => {
  const {
    installedApps,
    runningApps,
    focusedInstanceId,
    appDrawerOpen,
    setAppDrawerOpen,
    recentsOpen,
    setRecentsOpen,
    launcherCustomizerOpen,
    setLauncherCustomizerOpen,
    launchApp,
    focusApp,
    minimizeApp,
    restoreApp,
    systemSettings,
    systemStats
  } = useSystem();

  // Navigation handlers
  const handleBack = () => {
    if (focusedInstanceId) {
      minimizeApp(focusedInstanceId);
    }
  };

  const handleHome = () => {
    // Minimize all running apps or bring launcher to focus
    runningApps.forEach(app => {
      if (app.mode !== 'minimized') {
        minimizeApp(app.instanceId);
      }
    });
    setAppDrawerOpen(false);
    setRecentsOpen(false);
  };

  const handleRecents = () => {
    setRecentsOpen(prev => !prev);
  };

  // Get pinned apps
  const pinnedApps = installedApps.filter(a => a.isPinnedToTaskbar);

  return (
    <footer className="h-[64px] w-full bg-black/60 backdrop-blur-2xl border-t border-white/5 px-6 flex items-center justify-between text-[#E0E0E0] select-none z-[9000] relative font-sans">
      {/* Left Section: App Launcher & Navigation Buttons */}
      <div className="flex items-center gap-3">
        {/* Main App Launcher Button */}
        <button
          onClick={() => setAppDrawerOpen(prev => !prev)}
          className={`w-10 h-10 bg-white text-black flex items-center justify-center rounded-lg shadow-lg hover:scale-105 transition-transform font-bold text-lg ${
            appDrawerOpen ? 'ring-2 ring-white/50 scale-105' : ''
          }`}
          title="All Applications"
        >
          <span>A</span>
        </button>

        <div className="w-px h-6 bg-white/20 mx-1" />

        {/* Android Navigation Keys */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={handleBack}
            className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center border border-white/10 hover:bg-white/10 text-white/80 hover:text-white transition-all"
            title="Back (Minimize Current)"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={handleHome}
            className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center border border-white/10 hover:bg-white/10 text-white/80 hover:text-white transition-all"
            title="Home Screen"
          >
            <Home className="w-5 h-5" />
          </button>

          <button
            onClick={handleRecents}
            className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
              recentsOpen
                ? 'bg-white text-black font-bold shadow-lg border border-white'
                : 'bg-white/5 border border-white/10 text-white/80 hover:bg-white/10 hover:text-white'
            }`}
            title="Recent Apps Overview"
          >
            <Layers className="w-5 h-5" />
          </button>
        </div>

        <div className="w-px h-6 bg-white/20 mx-1 hidden sm:block" />

        {/* Launcher Customizer Quick Switcher */}
        <button
          onClick={() => setLauncherCustomizerOpen(prev => !prev)}
          className={`px-3 py-2 rounded-lg border text-xs font-medium flex items-center gap-2 transition-all hidden sm:flex ${
            launcherCustomizerOpen
              ? 'bg-white text-black font-semibold shadow-lg border-white'
              : 'bg-white/5 border-white/10 hover:bg-white/10 text-white/90'
          }`}
          title="Customize Android Launcher & Theme"
        >
          <Palette className="w-4 h-4" />
          <span className="hidden md:inline font-serif italic">Launcher Engine</span>
        </button>
      </div>

      {/* Middle Section: Pinned & Running Apps Icons Bar */}
      <div className="flex-1 flex items-center justify-center gap-2 px-4 overflow-x-auto no-scrollbar">
        {pinnedApps.map(app => {
          const IconComp = ICON_MAP[app.iconName] || Grid;
          const runningInstance = runningApps.find(r => r.appId === app.id);
          const isRunning = !!runningInstance;
          const isFocused = runningInstance?.isFocused && runningInstance.mode !== 'minimized';

          return (
            <button
              key={app.id}
              onClick={() => {
                if (isRunning && runningInstance) {
                  if (runningInstance.mode === 'minimized') {
                    restoreApp(runningInstance.instanceId);
                  } else if (isFocused) {
                    minimizeApp(runningInstance.instanceId);
                  } else {
                    focusApp(runningInstance.instanceId);
                  }
                } else {
                  launchApp(app.id);
                }
              }}
              className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200 relative ${
                isFocused
                  ? 'bg-white/20 border border-white/30 text-white shadow-lg'
                  : isRunning
                  ? 'bg-white/10 border border-white/20 text-white/90'
                  : 'bg-white/5 border border-white/10 text-white/60 hover:bg-white/10 hover:text-white'
              }`}
              title={app.name}
            >
              <IconComp className="w-5 h-5" />

              {/* Active Indicator Dot */}
              {isRunning && (
                <div
                  className={`absolute -bottom-1 w-1 h-1 rounded-full ${
                    isFocused ? 'bg-white' : 'bg-white/40'
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Right Section: System Power & Tray Summary */}
      <div className="flex items-center gap-6">
        <div className="hidden md:flex flex-col items-end">
          <span className="text-[10px] uppercase tracking-widest opacity-40">Power State</span>
          <span className="text-[12px] font-serif italic text-white/90">OPTIMIZED</span>
        </div>

        <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
          <div className="w-2 h-2 bg-white rounded-full" />
          <span className="text-[11px] font-medium opacity-80">Sys Tray</span>
        </div>
      </div>
    </footer>
  );
};
