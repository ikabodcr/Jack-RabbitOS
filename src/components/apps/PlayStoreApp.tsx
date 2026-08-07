import React, { useState } from 'react';
import { useSystem } from '../../context/SystemContext';
import { AppMetadata } from '../../types';
import { ShoppingBag, Download, Check, Star, ShieldCheck, Grid } from 'lucide-react';

const FEATURED_APKS: Omit<AppMetadata, 'isInstalled'>[] = [
  {
    id: 'retro_emulator',
    packageName: 'com.retro.gamebox',
    name: 'x86 Retro Game Arcade',
    iconName: 'Gamepad',
    category: 'media',
    description: 'Hardware-accelerated 2D/3D retro game emulator compiled for x86_64 CPU instructions.',
    defaultBounds: { x: 220, y: 90, width: 800, height: 600 },
    version: '1.4.0'
  },
  {
    id: 'benchmark_x86',
    packageName: 'com.benchmark.geek',
    name: 'x86_64 GeekBenchmark 6',
    iconName: 'Activity',
    category: 'tools',
    description: 'Comprehensive single-core and multi-core CPU benchmark suite for x86_64 architecture.',
    defaultBounds: { x: 250, y: 110, width: 760, height: 560 },
    version: '6.2.0'
  },
  {
    id: 'media_player_x86',
    packageName: 'org.videolan.vlc',
    name: 'VLC Media Player x86',
    iconName: 'Film',
    category: 'media',
    description: 'Open-source multi-format video player supporting Picture-in-Picture window mode.',
    defaultBounds: { x: 280, y: 100, width: 840, height: 620 },
    version: '3.5.4'
  }
];

export const PlayStoreApp: React.FC = () => {
  const { installedApps, installApp, launchApp } = useSystem();
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const handleInstall = (appData: Omit<AppMetadata, 'isInstalled'>) => {
    setDownloadingId(appData.id);
    setTimeout(() => {
      installApp({ ...appData, isInstalled: true });
      setDownloadingId(null);
    }, 1200);
  };

  return (
    <div className="h-full flex flex-col bg-slate-900 text-slate-100 font-sans text-xs">
      {/* Header */}
      <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShoppingBag className="w-5 h-5 text-emerald-400" />
          <span className="font-bold text-sm text-slate-100">Google Play Store (x86_64)</span>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800/60 font-mono text-[10px]">
          x86_64 Native Compatible
        </span>
      </div>

      {/* Main Apps Catalog */}
      <div className="p-6 overflow-y-auto flex-1 space-y-6">
        <div>
          <h2 className="text-sm font-bold text-slate-200 mb-1">Featured x86_64 Applications</h2>
          <p className="text-slate-400 text-[11px]">Download, test, and run native x86_64 APK packages on Android 15.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURED_APKS.map(apk => {
            const isInstalled = installedApps.some(a => a.id === apk.id);
            const isDownloading = downloadingId === apk.id;

            return (
              <div key={apk.id} className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-3 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30">
                      <ShoppingBag className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-slate-100">{apk.name}</div>
                      <div className="text-[10px] text-slate-500 font-mono">{apk.packageName}</div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 leading-snug mb-3">{apk.description}</p>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400 font-semibold">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>4.9</span>
                  </div>

                  {isInstalled ? (
                    <button
                      onClick={() => launchApp(apk.id)}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 text-sky-400 font-semibold flex items-center gap-1 hover:bg-slate-700 transition-colors"
                    >
                      <Check className="w-3.5 h-3.5" /> Installed
                    </button>
                  ) : (
                    <button
                      onClick={() => handleInstall(apk)}
                      disabled={isDownloading}
                      className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold flex items-center gap-1.5 transition-colors disabled:opacity-50"
                    >
                      <Download className="w-3.5 h-3.5" />
                      {isDownloading ? 'Installing APK...' : 'Get APK'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
