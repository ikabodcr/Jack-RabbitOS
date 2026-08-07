import React, { useState, useEffect } from 'react';
import { useSystem } from '../../context/SystemContext';
import {
  Wifi,
  WifiOff,
  Bluetooth,
  Volume2,
  VolumeX,
  Battery,
  Bell,
  Cpu,
  Sliders,
  Sparkles,
  Zap
} from 'lucide-react';

export const StatusBar: React.FC = () => {
  const {
    systemSettings,
    systemStats,
    notifications,
    quickSettingsOpen,
    setQuickSettingsOpen,
    notificationsOpen,
    setNotificationsOpen,
    launcherCustomizerOpen,
    setLauncherCustomizerOpen
  } = useSystem();

  const [timeStr, setTimeStr] = useState<string>('');
  const [dateStr, setDateStr] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      setDateStr(now.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="h-8 w-full bg-black/40 backdrop-blur-md text-[#E0E0E0] px-6 flex items-center justify-between border-b border-white/5 text-xs select-none z-[9000] relative font-sans">
      {/* Left: Brand & x86_64 OS badge */}
      <div className="flex items-center gap-4">
        <span className="text-[11px] font-medium tracking-widest uppercase opacity-60">X86_64 Kernel 6.1</span>
        <div className="w-px h-3 bg-white/20" />
        <span className="text-[11px] font-medium opacity-80 hidden sm:inline">Multitask Engine v1.02</span>

        <div className="flex items-center gap-2 text-[10px] font-mono">
          <span className="px-2 py-0.5 rounded bg-white/5 text-white/80 border border-white/10">
            {systemStats.avgCpuLoad}% CPU
          </span>
          <span className="px-2 py-0.5 rounded bg-white/5 text-white/80 border border-white/10 hidden md:inline">
            {(systemStats.ramUsedMB / 1024).toFixed(1)}GB RAM
          </span>
        </div>
      </div>

      {/* Right: Date/Time, System Controls, Quick Settings & Notifications */}
      <div className="flex items-center gap-4 text-[12px]">
        {systemSettings.x86TurboBoost && (
          <span className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-amber-300 bg-white/5 px-2 py-0.5 rounded border border-amber-500/30">
            <Zap className="w-3 h-3 text-amber-400 animate-pulse" />
            TURBO
          </span>
        )}

        <div className="flex items-center gap-2 font-serif italic text-[#E0E0E0] opacity-90">
          <span className="hidden md:inline font-sans text-[11px] not-italic opacity-60 mr-1">{dateStr}</span>
          <span>{timeStr}</span>
        </div>

        <div className="w-px h-3 bg-white/20" />

        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 bg-green-500/20 border border-green-500/50 rounded-full" />
          <span className="opacity-60 text-[11px] uppercase tracking-widest hidden sm:inline">Linked</span>
        </div>

        <div className="w-px h-3 bg-white/20" />

        {/* Quick Toggles & Icons */}
        <div className="flex items-center gap-2.5">
          {systemSettings.wifiConnected ? (
            <Wifi className="w-3.5 h-3.5 opacity-80" />
          ) : (
            <WifiOff className="w-3.5 h-3.5 opacity-40" />
          )}

          {systemSettings.bluetoothEnabled && (
            <Bluetooth className="w-3.5 h-3.5 opacity-80" />
          )}

          {systemSettings.soundVolume > 0 ? (
            <Volume2 className="w-3.5 h-3.5 opacity-80" />
          ) : (
            <VolumeX className="w-3.5 h-3.5 opacity-40" />
          )}

          <div className="flex items-center gap-1 opacity-80">
            <Battery className="w-3.5 h-3.5" />
            <span className="text-[10px] font-mono">100%</span>
          </div>

          {/* Notifications Button */}
          <button
            onClick={() => {
              setNotificationsOpen(prev => !prev);
              if (quickSettingsOpen) setQuickSettingsOpen(false);
            }}
            className={`relative p-1 rounded hover:bg-white/10 transition-colors ${
              notificationsOpen ? 'bg-white/10 text-white' : 'opacity-80 hover:opacity-100'
            }`}
            title="Notifications"
          >
            <Bell className="w-3.5 h-3.5" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-white text-black font-bold text-[9px] rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Quick Settings Button */}
          <button
            onClick={() => {
              setQuickSettingsOpen(prev => !prev);
              if (notificationsOpen) setNotificationsOpen(false);
            }}
            className={`p-1 rounded hover:bg-white/10 transition-colors ${
              quickSettingsOpen ? 'bg-white/10 text-white' : 'opacity-80 hover:opacity-100'
            }`}
            title="Quick Settings"
          >
            <Sliders className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
