import React from 'react';
import { SystemProvider, useSystem } from './context/SystemContext';
import { StatusBar } from './components/system/StatusBar';
import { Taskbar } from './components/system/Taskbar';
import { QuickSettingsPanel } from './components/system/QuickSettingsPanel';
import { NotificationsDrawer } from './components/system/NotificationsDrawer';
import { AppDrawerModal } from './components/system/AppDrawerModal';
import { RecentsOverview } from './components/system/RecentsOverview';
import { WindowManager } from './components/window/WindowManager';
import { LauncherContainer } from './components/launchers/LauncherContainer';
import { LauncherCustomizerModal } from './components/launchers/LauncherCustomizerModal';

const AndroidOSDesktop: React.FC = () => {
  const {
    systemSettings,
    systemStats,
    quickSettingsOpen,
    notificationsOpen,
    launcherCustomizerOpen
  } = useSystem();

  return (
    <div
      style={{
        background: systemSettings.wallpaper.css
      }}
      className="w-screen h-screen overflow-hidden flex flex-col justify-between font-sans select-none relative transition-all duration-300"
    >
      {/* Top System Bar */}
      <StatusBar />

      {/* Main OS Desktop Area */}
      <div className="flex-1 relative overflow-hidden">
        {/* Launcher Home Screen Layer */}
        <LauncherContainer />

        {/* Freeform & Split-Screen Window Layer */}
        <WindowManager />
      </div>

      {/* Bottom Android-x86 Taskbar */}
      <Taskbar />

      {/* Drawer Panels & Modals */}
      {quickSettingsOpen && <QuickSettingsPanel />}
      {notificationsOpen && <NotificationsDrawer />}
      <AppDrawerModal />
      <RecentsOverview />
      <LauncherCustomizerModal />

      {/* Optional Performance HUD Overlay */}
      {systemSettings.showCpuUsageOverlay && (
        <div className="fixed top-10 left-4 z-[9999] p-3 rounded-xl bg-slate-950/90 border border-sky-500/40 text-sky-400 font-mono text-[10px] space-y-1 pointer-events-none shadow-2xl">
          <div className="font-bold">x86_64 Performance Overlay</div>
          <div>Avg CPU: {systemStats.avgCpuLoad}%</div>
          <div>RAM: {(systemStats.ramUsedMB / 1024).toFixed(2)} GB / 8 GB</div>
          <div>FPS: {systemStats.fps}</div>
          <div>Houdini ARM Inst: {systemStats.armHoudiniTranslationsPerSec}/s</div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <SystemProvider>
      <AndroidOSDesktop />
    </SystemProvider>
  );
}
