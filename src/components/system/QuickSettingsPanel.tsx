import React from 'react';
import { useSystem } from '../../context/SystemContext';
import {
  Wifi,
  WifiOff,
  Bluetooth,
  Moon,
  Sun,
  Layout,
  Zap,
  Terminal,
  Volume2,
  SunMedium,
  Activity,
  Gauge,
  Palette,
  Settings,
  X
} from 'lucide-react';

export const QuickSettingsPanel: React.FC = () => {
  const {
    systemSettings,
    updateSystemSettings,
    setQuickSettingsOpen,
    setLauncherCustomizerOpen,
    launchApp
  } = useSystem();

  return (
    <div className="absolute top-10 right-4 w-80 sm:w-96 bg-[#121212]/95 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-5 text-[#E0E0E0] z-[9500] animate-in fade-in slide-in-from-top-2 duration-200">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="font-serif italic text-base text-white/90">Quick Control Center</span>
          <span className="text-[10px] bg-white/10 text-white/80 border border-white/20 px-2 py-0.5 rounded font-mono">
            x86_64
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => {
              setQuickSettingsOpen(false);
              launchApp('settings');
            }}
            className="p-1.5 hover:bg-white/10 rounded-lg text-white/60 hover:text-white transition-colors"
            title="Open Full Settings"
          >
            <Settings className="w-4 h-4" />
          </button>
          <button
            onClick={() => setQuickSettingsOpen(false)}
            className="p-1.5 hover:bg-white/10 rounded-lg text-white/60 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Settings Grid Tiles */}
      <div className="grid grid-cols-2 gap-2.5 my-4">
        {/* Wi-Fi Toggle */}
        <button
          onClick={() => updateSystemSettings({ wifiConnected: !systemSettings.wifiConnected })}
          className={`p-3 rounded-xl border flex items-center gap-3 transition-all text-left ${
            systemSettings.wifiConnected
              ? 'bg-white text-black border-white font-semibold shadow-md'
              : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
          }`}
        >
          {systemSettings.wifiConnected ? <Wifi className="w-5 h-5 text-black" /> : <WifiOff className="w-5 h-5" />}
          <div>
            <div className="text-xs font-semibold">Wi-Fi</div>
            <div className={`text-[10px] ${systemSettings.wifiConnected ? 'text-black/70' : 'text-white/40'}`}>
              {systemSettings.wifiConnected ? 'Connected' : 'Off'}
            </div>
          </div>
        </button>

        {/* Bluetooth Toggle */}
        <button
          onClick={() => updateSystemSettings({ bluetoothEnabled: !systemSettings.bluetoothEnabled })}
          className={`p-3 rounded-xl border flex items-center gap-3 transition-all text-left ${
            systemSettings.bluetoothEnabled
              ? 'bg-white text-black border-white font-semibold shadow-md'
              : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
          }`}
        >
          <Bluetooth className="w-5 h-5" />
          <div>
            <div className="text-xs font-semibold">Bluetooth</div>
            <div className={`text-[10px] ${systemSettings.bluetoothEnabled ? 'text-black/70' : 'text-white/40'}`}>
              {systemSettings.bluetoothEnabled ? 'On' : 'Off'}
            </div>
          </div>
        </button>

        {/* Freeform Multi-Window Toggle */}
        <button
          onClick={() => updateSystemSettings({ freeformMultiWindowEnabled: !systemSettings.freeformMultiWindowEnabled })}
          className={`p-3 rounded-xl border flex items-center gap-3 transition-all text-left ${
            systemSettings.freeformMultiWindowEnabled
              ? 'bg-white/20 border-white/40 text-white'
              : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
          }`}
        >
          <Layout className="w-5 h-5" />
          <div>
            <div className="text-xs font-semibold">Multi-Window</div>
            <div className="text-[10px] opacity-60">
              {systemSettings.freeformMultiWindowEnabled ? 'Freeform Active' : 'Single App'}
            </div>
          </div>
        </button>

        {/* x86 Turbo Boost Toggle */}
        <button
          onClick={() => updateSystemSettings({ x86TurboBoost: !systemSettings.x86TurboBoost })}
          className={`p-3 rounded-xl border flex items-center gap-3 transition-all text-left ${
            systemSettings.x86TurboBoost
              ? 'bg-amber-500/20 border-amber-500/50 text-amber-200'
              : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
          }`}
        >
          <Zap className={`w-5 h-5 ${systemSettings.x86TurboBoost ? 'text-amber-400 animate-pulse' : ''}`} />
          <div>
            <div className="text-xs font-semibold">x86 Turbo</div>
            <div className="text-[10px] opacity-60">{systemSettings.x86TurboBoost ? '5.4GHz Max' : 'Standard'}</div>
          </div>
        </button>

        {/* ADB Debugging Toggle */}
        <button
          onClick={() => updateSystemSettings({ adbDebuggingEnabled: !systemSettings.adbDebuggingEnabled })}
          className={`p-3 rounded-xl border flex items-center gap-3 transition-all text-left ${
            systemSettings.adbDebuggingEnabled
              ? 'bg-white/20 border-white/40 text-white'
              : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
          }`}
        >
          <Terminal className="w-5 h-5" />
          <div>
            <div className="text-xs font-semibold">ADB Debug</div>
            <div className="text-[10px] opacity-60">{systemSettings.adbDebuggingEnabled ? 'Port 5555' : 'Disabled'}</div>
          </div>
        </button>

        {/* Theme Mode Toggle */}
        <button
          onClick={() => updateSystemSettings({ themeMode: systemSettings.themeMode === 'dark' ? 'light' : 'dark' })}
          className="p-3 rounded-xl border bg-white/5 border-white/10 hover:bg-white/10 flex items-center gap-3 text-left transition-all"
        >
          {systemSettings.themeMode === 'dark' ? (
            <Moon className="w-5 h-5 text-indigo-300" />
          ) : (
            <Sun className="w-5 h-5 text-amber-300" />
          )}
          <div>
            <div className="text-xs font-semibold">Theme Mode</div>
            <div className="text-[10px] opacity-60 capitalize">{systemSettings.themeMode}</div>
          </div>
        </button>
      </div>

      {/* Sliders: Brightness & Volume */}
      <div className="space-y-3 pt-3 border-t border-white/10">
        <div>
          <div className="flex justify-between text-xs text-white/70 mb-1">
            <span className="flex items-center gap-1.5"><SunMedium className="w-3.5 h-3.5" /> Display Brightness</span>
            <span>{systemSettings.screenBrightness}%</span>
          </div>
          <input
            type="range"
            min="20"
            max="100"
            value={systemSettings.screenBrightness}
            onChange={e => updateSystemSettings({ screenBrightness: Number(e.target.value) })}
            className="w-full accent-white h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs text-white/70 mb-1">
            <span className="flex items-center gap-1.5"><Volume2 className="w-3.5 h-3.5" /> System Audio</span>
            <span>{systemSettings.soundVolume}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={systemSettings.soundVolume}
            onChange={e => updateSystemSettings({ soundVolume: Number(e.target.value) })}
            className="w-full accent-white h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
        </div>
      </div>

      {/* Footer Quick Action */}
      <div className="mt-4 pt-3 border-t border-white/10 flex justify-between gap-2">
        <button
          onClick={() => {
            setQuickSettingsOpen(false);
            setLauncherCustomizerOpen(true);
          }}
          className="flex-1 py-2.5 px-3 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-medium font-serif italic flex items-center justify-center gap-2 transition-colors"
        >
          <Palette className="w-3.5 h-3.5" /> Custom Launcher Engine
        </button>
      </div>
    </div>
  );
};
