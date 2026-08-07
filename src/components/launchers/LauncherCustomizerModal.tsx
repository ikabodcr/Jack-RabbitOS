import React, { useState } from 'react';
import { useSystem } from '../../context/SystemContext';
import { LAUNCHER_PACKAGES } from '../../data/launchersData';
import { LauncherPackage, IconShape, WidgetType } from '../../types';
import {
  Palette,
  Layout,
  Grid,
  Plus,
  Trash2,
  Check,
  X,
  Sliders,
  Sparkles
} from 'lucide-react';

export const LauncherCustomizerModal: React.FC = () => {
  const {
    launcherConfig,
    setActiveLauncher,
    updateLauncherConfig,
    installedApps,
    addShortcutToLauncher,
    removeShortcutFromLauncher,
    addWidgetToLauncher,
    removeWidgetFromLauncher,
    launcherCustomizerOpen,
    setLauncherCustomizerOpen
  } = useSystem();

  const [activeTab, setActiveTab] = useState<'package' | 'grid_shape' | 'widgets' | 'shortcuts'>('package');

  if (!launcherCustomizerOpen) return null;

  const ICON_SHAPES: { id: IconShape; label: string; previewClass: string }[] = [
    { id: 'circle', label: 'Circle', previewClass: 'rounded-full' },
    { id: 'squircle', label: 'Squircle', previewClass: 'rounded-2xl' },
    { id: 'teardrop', label: 'Teardrop', previewClass: 'rounded-2xl rounded-tr-none' },
    { id: 'square', label: 'Square', previewClass: 'rounded-lg' },
    { id: 'hexagon', label: 'Hexagon', previewClass: 'rounded-xl rotate-45' }
  ];

  const WIDGET_OPTIONS: { type: WidgetType; title: string; desc: string }[] = [
    { type: 'clock_weather', title: 'Clock & Weather', desc: 'Live digital clock and weather telemetry' },
    { type: 'cpu_ram_monitor', title: 'x86_64 CPU Monitor', desc: 'Real-time CPU core load and RAM allocation graph' },
    { type: 'quick_notes', title: 'Quick Notes Scratchpad', desc: 'Instant sticky notes widget' },
    { type: 'media_player', title: 'Audio Media Player', desc: 'Audio playback controls' },
    { type: 'calendar', title: 'Calendar Agenda', desc: 'Daily events summary' }
  ];

  return (
    <div className="fixed inset-0 z-[9200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-2xl animate-in fade-in duration-200 text-[#E0E0E0]">
      <div className="w-full max-w-3xl max-h-[85vh] bg-[#121212]/95 border border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between bg-black/40">
          <div className="flex items-center gap-2">
            <Palette className="w-5 h-5 text-white" />
            <span className="font-serif italic text-lg text-white/90">Launcher Customizer Engine</span>
          </div>

          <button
            onClick={() => setLauncherCustomizerOpen(false)}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white/60 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="px-5 py-3 bg-black/20 border-b border-white/10 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('package')}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
              activeTab === 'package' ? 'bg-white text-black font-semibold shadow-md' : 'bg-white/5 border border-white/10 text-white/60 hover:text-white'
            }`}
          >
            Launcher Package
          </button>
          <button
            onClick={() => setActiveTab('grid_shape')}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
              activeTab === 'grid_shape' ? 'bg-white text-black font-semibold shadow-md' : 'bg-white/5 border border-white/10 text-white/60 hover:text-white'
            }`}
          >
            Grid & Icon Shapes
          </button>
          <button
            onClick={() => setActiveTab('widgets')}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
              activeTab === 'widgets' ? 'bg-white text-black font-semibold shadow-md' : 'bg-white/5 border border-white/10 text-white/60 hover:text-white'
            }`}
          >
            Widget Engine
          </button>
          <button
            onClick={() => setActiveTab('shortcuts')}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
              activeTab === 'shortcuts' ? 'bg-white text-black font-semibold shadow-md' : 'bg-white/5 border border-white/10 text-white/60 hover:text-white'
            }`}
          >
            Shortcuts Manager
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {/* TAB 1: Launcher Package */}
          {activeTab === 'package' && (
            <div className="space-y-4">
              <h3 className="font-serif italic text-sm text-white/90">Active Launcher Package</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {LAUNCHER_PACKAGES.map(pkg => {
                  const isActive = launcherConfig.activeLauncher === pkg.packageName;
                  return (
                    <div
                      key={pkg.packageName}
                      onClick={() => setActiveLauncher(pkg.packageName)}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                        isActive
                          ? 'bg-white/10 border-white/40 ring-1 ring-white/30'
                          : 'bg-white/5 border-white/10 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-serif italic text-sm text-white">{pkg.name}</span>
                        {isActive && <Check className="w-4 h-4 text-white" />}
                      </div>
                      <p className="text-xs text-white/60 mb-2 leading-relaxed">{pkg.description}</p>
                      <span className="text-[10px] text-white/40 font-mono">{pkg.packageName}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: Grid & Icon Shapes */}
          {activeTab === 'grid_shape' && (
            <div className="space-y-6">
              {/* Icon Shape Selector */}
              <div>
                <h3 className="font-serif italic text-sm text-white/90 mb-2">Icon Shape Mask</h3>
                <div className="flex items-center gap-4">
                  {ICON_SHAPES.map(shape => (
                    <button
                      key={shape.id}
                      onClick={() => updateLauncherConfig({ iconShape: shape.id })}
                      className={`flex flex-col items-center gap-2 p-3.5 rounded-2xl border transition-all ${
                        launcherConfig.iconShape === shape.id
                          ? 'bg-white/10 border-white/40 text-white'
                          : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                      }`}
                    >
                      <div className={`w-10 h-10 bg-white/80 ${shape.previewClass} shadow-md`} />
                      <span className="text-xs font-serif italic">{shape.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid Dimensions */}
              <div className="space-y-4 pt-4 border-t border-white/10">
                <h3 className="font-serif italic text-sm text-white/90">Home Screen App Grid Dimensions</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-white/60 block mb-1">Grid Columns ({launcherConfig.gridCols})</label>
                    <input
                      type="range"
                      min="3"
                      max="7"
                      value={launcherConfig.gridCols}
                      onChange={e => updateLauncherConfig({ gridCols: Number(e.target.value) })}
                      className="w-full accent-white"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-white/60 block mb-1">Grid Rows ({launcherConfig.gridRows})</label>
                    <input
                      type="range"
                      min="3"
                      max="7"
                      value={launcherConfig.gridRows}
                      onChange={e => updateLauncherConfig({ gridRows: Number(e.target.value) })}
                      className="w-full accent-white"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Widget Engine */}
          {activeTab === 'widgets' && (
            <div className="space-y-4">
              <h3 className="font-serif italic text-sm text-white/90">Add Widgets to Home Screen</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {WIDGET_OPTIONS.map(w => (
                  <div
                    key={w.type}
                    onClick={() =>
                      addWidgetToLauncher({
                        type: w.type,
                        title: w.title,
                        gridX: 0,
                        gridY: 0,
                        widthSpan: 2,
                        heightSpan: 1
                      })
                    }
                    className="p-3.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-2xl cursor-pointer transition-all flex items-center justify-between"
                  >
                    <div>
                      <div className="font-serif italic text-xs text-white">{w.title}</div>
                      <div className="text-[10px] text-white/40">{w.desc}</div>
                    </div>
                    <button className="p-1.5 rounded-lg bg-white text-black font-semibold">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: Shortcuts Manager */}
          {activeTab === 'shortcuts' && (
            <div className="space-y-4">
              <h3 className="font-serif italic text-sm text-white/90">Installed Apps Home Screen Shortcuts</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {installedApps.map(app => {
                  const isPinned = launcherConfig.shortcuts.some(s => s.appId === app.id);
                  return (
                    <div
                      key={app.id}
                      onClick={() => {
                        if (isPinned) {
                          const sc = launcherConfig.shortcuts.find(s => s.appId === app.id);
                          if (sc) removeShortcutFromLauncher(sc.id);
                        } else {
                          addShortcutToLauncher(app.id);
                        }
                      }}
                      className={`p-3 rounded-xl border cursor-pointer flex items-center justify-between transition-all ${
                        isPinned
                          ? 'bg-white/10 border-white/40 text-white'
                          : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                      }`}
                    >
                      <span className="text-xs font-serif italic text-white/90 truncate">{app.name}</span>
                      {isPinned ? <Check className="w-4 h-4 text-white" /> : <Plus className="w-4 h-4 text-white/40" />}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
