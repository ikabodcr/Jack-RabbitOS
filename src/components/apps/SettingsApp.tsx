import React, { useState } from 'react';
import { useSystem } from '../../context/SystemContext';
import { LAUNCHER_PACKAGES, WALLPAPER_PRESETS } from '../../data/launchersData';
import { LauncherPackage, AccentColor } from '../../types';
import {
  Wifi,
  Smartphone,
  Palette,
  Layout,
  Cpu,
  Terminal,
  Volume2,
  Zap,
  Check,
  ShieldCheck,
  Info
} from 'lucide-react';

export const SettingsApp: React.FC = () => {
  const {
    systemSettings,
    updateSystemSettings,
    launcherConfig,
    setActiveLauncher,
    updateLauncherConfig,
    setWallpaper
  } = useSystem();

  const [activeTab, setActiveTab] = useState<'launchers' | 'display' | 'multitasking' | 'x86_info' | 'developer'>('launchers');

  const ACCENT_COLORS: { id: AccentColor; bg: string; label: string }[] = [
    { id: 'blue', bg: 'bg-blue-500', label: 'Material Blue' },
    { id: 'emerald', bg: 'bg-emerald-500', label: 'Emerald' },
    { id: 'purple', bg: 'bg-purple-500', label: 'Purple Cyber' },
    { id: 'amber', bg: 'bg-amber-500', label: 'Amber' },
    { id: 'rose', bg: 'bg-rose-500', label: 'Rose' },
    { id: 'indigo', bg: 'bg-indigo-500', label: 'Deep Indigo' }
  ];

  return (
    <div className="h-full flex bg-slate-900 text-slate-100 font-sans">
      {/* Sidebar Navigation */}
      <div className="w-56 bg-slate-950 border-r border-slate-800/80 p-3 flex flex-col gap-1 shrink-0">
        <div className="p-2 mb-2 flex items-center gap-2 text-sky-400 font-semibold text-sm">
          <Smartphone className="w-5 h-5" />
          <span>System Settings</span>
        </div>

        <button
          onClick={() => setActiveTab('launchers')}
          className={`w-full p-2.5 rounded-xl text-left text-xs font-semibold flex items-center gap-2.5 transition-all ${
            activeTab === 'launchers' ? 'bg-sky-600 text-white shadow-md' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
          }`}
        >
          <Layout className="w-4 h-4" />
          <span>Default Launcher</span>
        </button>

        <button
          onClick={() => setActiveTab('display')}
          className={`w-full p-2.5 rounded-xl text-left text-xs font-semibold flex items-center gap-2.5 transition-all ${
            activeTab === 'display' ? 'bg-sky-600 text-white shadow-md' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
          }`}
        >
          <Palette className="w-4 h-4" />
          <span>Display & Wallpaper</span>
        </button>

        <button
          onClick={() => setActiveTab('multitasking')}
          className={`w-full p-2.5 rounded-xl text-left text-xs font-semibold flex items-center gap-2.5 transition-all ${
            activeTab === 'multitasking' ? 'bg-sky-600 text-white shadow-md' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
          }`}
        >
          <Layout className="w-4 h-4" />
          <span>Multi-Window Mode</span>
        </button>

        <button
          onClick={() => setActiveTab('x86_info')}
          className={`w-full p-2.5 rounded-xl text-left text-xs font-semibold flex items-center gap-2.5 transition-all ${
            activeTab === 'x86_info' ? 'bg-sky-600 text-white shadow-md' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
          }`}
        >
          <Cpu className="w-4 h-4" />
          <span>x86_64 Architecture</span>
        </button>

        <button
          onClick={() => setActiveTab('developer')}
          className={`w-full p-2.5 rounded-xl text-left text-xs font-semibold flex items-center gap-2.5 transition-all ${
            activeTab === 'developer' ? 'bg-sky-600 text-white shadow-md' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
          }`}
        >
          <Terminal className="w-4 h-4" />
          <span>Developer Options</span>
        </button>
      </div>

      {/* Main Settings Content Panel */}
      <div className="flex-1 p-6 overflow-y-auto">
        {/* TAB 1: Default Launcher Integration */}
        {activeTab === 'launchers' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold text-slate-100 mb-1">Custom Launcher Selection</h2>
              <p className="text-xs text-slate-400">
                Choose the primary launcher package for Android 15 x86_64. Switch dynamically between stock Pixel desktop, taskbar desktop, cyber HUD, or minimalist launchers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {LAUNCHER_PACKAGES.map(pkg => {
                const isActive = launcherConfig.activeLauncher === pkg.packageName;
                return (
                  <div
                    key={pkg.packageName}
                    onClick={() => setActiveLauncher(pkg.packageName)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer relative flex flex-col justify-between ${
                      isActive
                        ? 'bg-slate-800/90 border-sky-500 ring-2 ring-sky-500/30 shadow-xl'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-mono text-sky-400 font-semibold">{pkg.packageName}</span>
                        {isActive && (
                          <span className="px-2 py-0.5 rounded-full bg-sky-500 text-white text-[10px] font-bold flex items-center gap-1">
                            <Check className="w-3 h-3" /> Default Home
                          </span>
                        )}
                      </div>

                      <h3 className="font-semibold text-sm text-slate-100 mb-1">{pkg.name}</h3>
                      <p className="text-xs text-slate-400 leading-snug mb-3">{pkg.description}</p>

                      <div className="space-y-1 mb-3">
                        {pkg.features.map((feat, idx) => (
                          <div key={idx} className="text-[11px] text-slate-300 flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-500 flex justify-between">
                      <span>Author: {pkg.author}</span>
                      <span>Package Verified</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: Display & Wallpaper */}
        {activeTab === 'display' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold text-slate-100 mb-1">Display & Wallpaper Customization</h2>
              <p className="text-xs text-slate-400">Select accent color, wallpaper gradient presets, and UI refresh rates.</p>
            </div>

            {/* Accent Color Selection */}
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-2">System Accent Palette</label>
              <div className="flex items-center gap-3">
                {ACCENT_COLORS.map(col => (
                  <button
                    key={col.id}
                    onClick={() => updateSystemSettings({ accentColor: col.id })}
                    className={`w-9 h-9 rounded-xl ${col.bg} flex items-center justify-center transition-all ${
                      systemSettings.accentColor === col.id ? 'ring-4 ring-white/30 scale-110 shadow-lg' : 'opacity-80 hover:opacity-100'
                    }`}
                    title={col.label}
                  >
                    {systemSettings.accentColor === col.id && <Check className="w-5 h-5 text-white" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Wallpaper Selection */}
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-2">Android Home Screen Wallpaper</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {WALLPAPER_PRESETS.map(wp => {
                  const isCurrent = systemSettings.wallpaper.id === wp.id;
                  return (
                    <div
                      key={wp.id}
                      onClick={() => setWallpaper(wp)}
                      className={`h-24 rounded-xl cursor-pointer transition-all border p-3 flex flex-col justify-end relative overflow-hidden ${wp.thumbnail} ${
                        isCurrent ? 'border-sky-400 ring-2 ring-sky-400/40 scale-105' : 'border-slate-800 hover:border-slate-600'
                      }`}
                    >
                      <span className="text-xs font-semibold text-white drop-shadow">{wp.title}</span>
                      {isCurrent && (
                        <span className="absolute top-2 right-2 bg-sky-500 text-white p-1 rounded-full shadow">
                          <Check className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Multi-Window Multitasking */}
        {activeTab === 'multitasking' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold text-slate-100 mb-1">Multi-Window Multitasking Manager</h2>
              <p className="text-xs text-slate-400">Configure freeform desktop window management and split-screen behaviors.</p>
            </div>

            <div className="p-4 bg-slate-950/60 border border-slate-800 rounded-2xl space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-sm text-slate-200">Freeform Multi-Window Mode</div>
                  <div className="text-xs text-slate-400">Allow resizable, movable freeform windows on x86_64 desktop</div>
                </div>
                <input
                  type="checkbox"
                  checked={systemSettings.freeformMultiWindowEnabled}
                  onChange={e => updateSystemSettings({ freeformMultiWindowEnabled: e.target.checked })}
                  className="w-5 h-5 accent-sky-500 rounded cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-800">
                <div>
                  <div className="font-semibold text-sm text-slate-200">Window Animation Duration Scale</div>
                  <div className="text-xs text-slate-400">Controls window open / minimize physics speed</div>
                </div>
                <select
                  value={systemSettings.windowAnimationScale}
                  onChange={e => updateSystemSettings({ windowAnimationScale: Number(e.target.value) })}
                  className="bg-slate-800 border border-slate-700 text-xs text-slate-200 rounded-lg p-2"
                >
                  <option value={0}>Animations Off (0x)</option>
                  <option value={0.5}>Fast (0.5x)</option>
                  <option value={1.0}>Standard (1.0x)</option>
                  <option value={1.5}>Relaxed (1.5x)</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: x86_64 Info */}
        {activeTab === 'x86_info' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold text-slate-100 mb-1">x86_64 Hardware & OS Information</h2>
              <p className="text-xs text-slate-400">Detailed Linux kernel 6.6, x86_64 ABI, and ART JIT compilation parameters.</p>
            </div>

            <div className="space-y-2 text-xs font-mono">
              <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 flex justify-between">
                <span className="text-slate-400">OS Build Number</span>
                <span className="text-sky-400 font-semibold">AP3A.240905.015 (x86_64-userdebug)</span>
              </div>
              <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 flex justify-between">
                <span className="text-slate-400">Linux Kernel</span>
                <span className="text-slate-200">6.6.21-android-x86_64 #1 SMP PREEMPT</span>
              </div>
              <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 flex justify-between">
                <span className="text-slate-400">Primary ABI</span>
                <span className="text-emerald-400">x86_64 (64-bit Long Mode)</span>
              </div>
              <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 flex justify-between">
                <span className="text-slate-400">Secondary ABIs</span>
                <span className="text-slate-300">x86, arm64-v8a (Houdini translated), armeabi-v7a</span>
              </div>
              <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 flex justify-between">
                <span className="text-slate-400">Android Runtime (ART)</span>
                <span className="text-purple-400">ART 2.1.0 x86_64 (DEX2OAT JIT + AOT)</span>
              </div>
              <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 flex justify-between">
                <span className="text-slate-400">3D Graphics Driver</span>
                <span className="text-slate-200">Mesa 24.0.5 Gallium 0.4 on virgl x86_64 (OpenGL ES 3.2)</span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: Developer Options */}
        {activeTab === 'developer' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold text-slate-100 mb-1">Developer Options</h2>
              <p className="text-xs text-slate-400">ADB debugging, x86_64 Turbo Boost, and real-time CPU performance overlays.</p>
            </div>

            <div className="p-4 bg-slate-950/60 border border-slate-800 rounded-2xl space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-sm text-slate-200">ADB Over Network (Port 5555)</div>
                  <div className="text-xs text-slate-400">Enable remote adb shell and debugging tools</div>
                </div>
                <input
                  type="checkbox"
                  checked={systemSettings.adbDebuggingEnabled}
                  onChange={e => updateSystemSettings({ adbDebuggingEnabled: e.target.checked })}
                  className="w-5 h-5 accent-sky-500 rounded cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-800">
                <div>
                  <div className="font-semibold text-sm text-slate-200">x86 Turbo Boost</div>
                  <div className="text-xs text-slate-400">Maximizes CPU core frequencies to 5.4GHz</div>
                </div>
                <input
                  type="checkbox"
                  checked={systemSettings.x86TurboBoost}
                  onChange={e => updateSystemSettings({ x86TurboBoost: e.target.checked })}
                  className="w-5 h-5 accent-sky-500 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
