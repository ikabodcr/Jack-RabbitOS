import React from 'react';
import { useSystem } from '../../context/SystemContext';
import { WidgetConfig } from '../../types';
import {
  Sun,
  Cloud,
  Cpu,
  Activity,
  FileText,
  Play,
  Calendar,
  X,
  Volume2
} from 'lucide-react';

export const WidgetEngine: React.FC<{ widget: WidgetConfig }> = ({ widget }) => {
  const { systemStats, removeWidgetFromLauncher, launchApp } = useSystem();

  return (
    <div className="relative group bg-[#121212]/90 backdrop-blur-xl border border-white/10 hover:border-white/20 rounded-2xl p-4 shadow-2xl text-[#E0E0E0] flex flex-col justify-between overflow-hidden">
      {/* Quick Delete Widget Button on Hover */}
      <button
        onClick={() => removeWidgetFromLauncher(widget.id)}
        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 p-1 bg-white/10 hover:bg-rose-600 rounded-full text-white/60 hover:text-white transition-all z-10"
        title="Remove Widget"
      >
        <X className="w-3.5 h-3.5" />
      </button>

      {/* Clock & Weather Widget */}
      {widget.type === 'clock_weather' && (
        <div className="flex items-center justify-between">
          <div>
            <div className="text-3xl font-serif italic text-white/90">
              {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
            <div className="text-xs text-white/40 uppercase tracking-widest font-mono">
              {new Date().toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' })}
            </div>
          </div>
          <div className="text-right flex items-center gap-3">
            <Sun className="w-8 h-8 text-amber-300 opacity-80" />
            <div>
              <div className="text-lg font-serif italic text-white/90">72°F</div>
              <div className="text-[10px] text-white/40">Sunny • Mountain View</div>
            </div>
          </div>
        </div>
      )}

      {/* x86 CPU Monitor Widget */}
      {widget.type === 'cpu_ram_monitor' && (
        <div
          onClick={() => launchApp('architecture_inspector')}
          className="cursor-pointer space-y-2"
        >
          <div className="flex items-center justify-between text-xs">
            <span className="font-serif italic text-white/90 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-white/60" /> x86_64 Performance
            </span>
            <span className="text-white/40 font-mono text-[10px]">8 Cores @ 5.4GHz</span>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-[11px] text-white/70">
              <span>CPU Load: {systemStats.avgCpuLoad}%</span>
              <span>RAM: {(systemStats.ramUsedMB / 1024).toFixed(1)}GB</span>
            </div>
            <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div
                style={{ width: `${systemStats.avgCpuLoad}%` }}
                className="h-full bg-white/80"
              />
            </div>
          </div>
        </div>
      )}

      {/* Quick Notes Widget */}
      {widget.type === 'quick_notes' && (
        <div
          onClick={() => launchApp('notes')}
          className="cursor-pointer"
        >
          <div className="text-xs font-serif italic text-white/90 flex items-center gap-1.5 mb-1">
            <FileText className="w-3.5 h-3.5 text-white/60" /> Quick Scratchpad
          </div>
          <div className="text-xs text-white/60 line-clamp-2 leading-relaxed">
            Freeform multi-window mode enabled on x86_64 kernel. Click to edit sticky notes.
          </div>
        </div>
      )}

      {/* Media Player Widget */}
      {widget.type === 'media_player' && (
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center border border-white/10">
              <Volume2 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-serif italic text-white/90">Android Synth Track</div>
              <div className="text-[10px] text-white/40">x86_64 Audio HAL</div>
            </div>
          </div>
          <button className="p-2.5 rounded-full bg-white text-black shadow-md hover:scale-105 transition-transform">
            <Play className="w-4 h-4 fill-black" />
          </button>
        </div>
      )}

      {/* Calendar Widget */}
      {widget.type === 'calendar' && (
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Calendar className="w-6 h-6 text-white/60" />
            <div>
              <div className="text-xs font-serif italic text-white/90">Today's Schedule</div>
              <div className="text-[10px] text-white/40">2 events scheduled</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
