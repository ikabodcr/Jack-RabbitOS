import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  AppMetadata,
  RunningApp,
  WindowBounds,
  WindowMode,
  SystemSettings,
  LauncherConfig,
  LauncherPackage,
  NotificationItem,
  X86SystemStats,
  WidgetConfig,
  AppShortcut,
  WallpaperOption
} from '../types';
import { INITIAL_APPS } from '../data/appsData';
import { WALLPAPER_PRESETS } from '../data/launchersData';

interface SystemContextType {
  installedApps: AppMetadata[];
  runningApps: RunningApp[];
  focusedInstanceId: string | null;
  splitScreen: { leftInstanceId: string | null; rightInstanceId: string | null; ratio: number } | null;
  systemSettings: SystemSettings;
  launcherConfig: LauncherConfig;
  notifications: NotificationItem[];
  systemStats: X86SystemStats;
  
  // UI Toggles
  quickSettingsOpen: boolean;
  setQuickSettingsOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
  notificationsOpen: boolean;
  setNotificationsOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
  appDrawerOpen: boolean;
  setAppDrawerOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
  launcherCustomizerOpen: boolean;
  setLauncherCustomizerOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
  recentsOpen: boolean;
  setRecentsOpen: (open: boolean | ((prev: boolean) => boolean)) => void;

  // Window & App Controls
  launchApp: (appId: string, customBounds?: WindowBounds) => string;
  closeApp: (instanceId: string) => void;
  minimizeApp: (instanceId: string) => void;
  maximizeApp: (instanceId: string) => void;
  restoreApp: (instanceId: string) => void;
  focusApp: (instanceId: string) => void;
  updateWindowBounds: (instanceId: string, bounds: Partial<WindowBounds>) => void;
  toggleAlwaysOnTop: (instanceId: string) => void;
  
  // Split Screen
  enterSplitScreen: (leftInstanceId: string, rightInstanceId: string) => void;
  exitSplitScreen: () => void;
  setSplitRatio: (ratio: number) => void;

  // Launcher Customization
  setActiveLauncher: (pkg: LauncherPackage) => void;
  updateLauncherConfig: (config: Partial<LauncherConfig>) => void;
  addShortcutToLauncher: (appId: string) => void;
  removeShortcutFromLauncher: (id: string) => void;
  addWidgetToLauncher: (widget: Omit<WidgetConfig, 'id'>) => void;
  removeWidgetFromLauncher: (widgetId: string) => void;

  // System Settings & Wallpaper
  updateSystemSettings: (settings: Partial<SystemSettings>) => void;
  setWallpaper: (wallpaper: WallpaperOption) => void;

  // App Management
  installApp: (app: AppMetadata) => void;
  uninstallApp: (appId: string) => void;

  // Notifications
  addNotification: (notif: Omit<NotificationItem, 'id' | 'timestamp' | 'read'>) => void;
  dismissNotification: (id: string) => void;
  clearNotifications: () => void;
}

const SystemContext = createContext<SystemContextType | undefined>(undefined);

export const SystemProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [installedApps, setInstalledApps] = useState<AppMetadata[]>(INITIAL_APPS);
  const [runningApps, setRunningApps] = useState<RunningApp[]>([]);
  const [focusedInstanceId, setFocusedInstanceId] = useState<string | null>(null);
  const [nextZIndex, setNextZIndex] = useState<number>(100);

  // Split Screen state
  const [splitScreen, setSplitScreen] = useState<{
    leftInstanceId: string | null;
    rightInstanceId: string | null;
    ratio: number;
  } | null>(null);

  // UI Panels Toggles
  const [quickSettingsOpen, setQuickSettingsOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [appDrawerOpen, setAppDrawerOpen] = useState(false);
  const [launcherCustomizerOpen, setLauncherCustomizerOpen] = useState(false);
  const [recentsOpen, setRecentsOpen] = useState(false);

  // System Settings
  const [systemSettings, setSystemSettings] = useState<SystemSettings>({
    themeMode: 'dark',
    accentColor: 'blue',
    wallpaper: WALLPAPER_PRESETS[0],
    freeformMultiWindowEnabled: true,
    windowAnimationScale: 1.0,
    fpsLimit: 60,
    adbDebuggingEnabled: true,
    x86TurboBoost: true,
    soundVolume: 80,
    screenBrightness: 90,
    wifiConnected: true,
    bluetoothEnabled: true,
    showCpuUsageOverlay: false,
    showFpsCounter: true,
    customDpi: 240
  });

  // Launcher Customization Configuration
  const [launcherConfig, setLauncherConfig] = useState<LauncherConfig>({
    activeLauncher: 'com.android.launcher3',
    gridRows: 5,
    gridCols: 5,
    iconShape: 'squircle',
    iconScale: 1.0,
    showSearchWidget: true,
    showAtAGlance: true,
    shortcuts: [
      { id: 'sc_settings', appId: 'settings', gridX: 0, gridY: 0 },
      { id: 'sc_inspector', appId: 'architecture_inspector', gridX: 1, gridY: 0 },
      { id: 'sc_adb', appId: 'adb_terminal', gridX: 2, gridY: 0 },
      { id: 'sc_gemini', appId: 'gemini_assistant', gridX: 3, gridY: 0 },
      { id: 'sc_browser', appId: 'browser', gridX: 0, gridY: 1 },
      { id: 'sc_files', appId: 'files', gridX: 1, gridY: 1 },
      { id: 'sc_store', appId: 'play_store', gridX: 2, gridY: 1 },
      { id: 'sc_code', appId: 'code_studio', gridX: 3, gridY: 1 }
    ],
    widgets: [
      {
        id: 'widget_clock',
        type: 'clock_weather',
        title: 'Clock & Weather',
        gridX: 0,
        gridY: 2,
        widthSpan: 2,
        heightSpan: 1
      },
      {
        id: 'widget_cpu',
        type: 'cpu_ram_monitor',
        title: 'x86_64 Performance',
        gridX: 2,
        gridY: 2,
        widthSpan: 2,
        heightSpan: 1
      }
    ]
  });

  // Notifications
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'notif_1',
      title: 'x86_64 System Ready',
      message: 'Linux kernel 6.6.21 boot complete. Freeform Multi-Window & ART JIT runtime enabled.',
      appId: 'architecture_inspector',
      timestamp: 'Just now',
      iconName: 'Cpu',
      read: false
    },
    {
      id: 'notif_2',
      title: 'Custom Launcher Active',
      message: 'Pixel Desktop Launcher (com.android.launcher3) set as default home.',
      appId: 'settings',
      timestamp: '2m ago',
      iconName: 'Smartphone',
      read: false
    }
  ]);

  // Live System Stats Simulation (x86_64 8-core CPU)
  const [systemStats, setSystemStats] = useState<X86SystemStats>({
    cpuCores: Array.from({ length: 8 }, (_, i) => ({
      coreId: i,
      frequencyGHz: 3.2 + (i % 3) * 0.4,
      usagePercent: 12 + Math.floor(Math.random() * 25),
      temperatureC: 42 + Math.floor(Math.random() * 8)
    })),
    avgCpuLoad: 18,
    ramUsedMB: 3240,
    ramTotalMB: 8192,
    artDexCount: 412,
    binderIpcCallsPerSec: 1420,
    armHoudiniTranslationsPerSec: 850,
    fps: 60
  });

  // Periodically update live stats for realistic CPU & RAM telemetry
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemStats(prev => {
        const runningCount = runningApps.filter(a => a.mode !== 'minimized').length;
        const loadBase = 10 + runningCount * 6 + (systemSettings.x86TurboBoost ? 8 : 0);
        
        const newCores = prev.cpuCores.map(core => {
          const load = Math.min(100, Math.max(5, Math.floor(loadBase + (Math.random() - 0.5) * 30)));
          return {
            ...core,
            usagePercent: load,
            frequencyGHz: parseFloat((2.4 + (load / 100) * 2.8).toFixed(2)),
            temperatureC: Math.min(95, Math.floor(38 + (load / 100) * 35))
          };
        });

        const avg = Math.floor(newCores.reduce((acc, c) => acc + c.usagePercent, 0) / 8);
        const ramUsed = Math.min(7800, 2800 + runningCount * 420 + Math.floor(Math.random() * 120));

        return {
          ...prev,
          cpuCores: newCores,
          avgCpuLoad: avg,
          ramUsedMB: ramUsed,
          binderIpcCallsPerSec: Math.floor(1200 + avg * 25 + Math.random() * 200),
          armHoudiniTranslationsPerSec: Math.floor(600 + runningCount * 180 + Math.random() * 150),
          fps: systemSettings.x86TurboBoost ? 60 : 58 + Math.floor(Math.random() * 3)
        };
      });
    }, 1500);

    return () => clearInterval(interval);
  }, [runningApps, systemSettings.x86TurboBoost]);

  // Window Management Actions
  const focusApp = useCallback((instanceId: string) => {
    setFocusedInstanceId(instanceId);
    setNextZIndex(prev => prev + 1);
    setRunningApps(prev =>
      prev.map(app => ({
        ...app,
        isFocused: app.instanceId === instanceId,
        zIndex: app.instanceId === instanceId ? nextZIndex + 1 : app.zIndex
      }))
    );
  }, [nextZIndex]);

  const launchApp = useCallback((appId: string, customBounds?: WindowBounds): string => {
    const appMeta = installedApps.find(a => a.id === appId);
    if (!appMeta) return '';

    // Check if app is already running
    const existing = runningApps.find(a => a.appId === appId);
    if (existing) {
      if (existing.mode === 'minimized') {
        restoreApp(existing.instanceId);
      } else {
        focusApp(existing.instanceId);
      }
      return existing.instanceId;
    }

    const instanceId = `app_${appId}_${Date.now()}`;
    const initialBounds = customBounds || {
      ...appMeta.defaultBounds,
      x: appMeta.defaultBounds.x + (runningApps.length % 5) * 25,
      y: appMeta.defaultBounds.y + (runningApps.length % 5) * 25
    };

    const newApp: RunningApp = {
      instanceId,
      appId,
      title: appMeta.name,
      iconName: appMeta.iconName,
      mode: 'freeform',
      bounds: initialBounds,
      zIndex: nextZIndex + 1,
      isFocused: true
    };

    setNextZIndex(prev => prev + 2);
    setRunningApps(prev => prev.map(a => ({ ...a, isFocused: false })).concat(newApp));
    setFocusedInstanceId(instanceId);
    setAppDrawerOpen(false);

    return instanceId;
  }, [installedApps, runningApps, nextZIndex, focusApp]);

  const closeApp = useCallback((instanceId: string) => {
    setRunningApps(prev => {
      const filtered = prev.filter(a => a.instanceId !== instanceId);
      if (focusedInstanceId === instanceId) {
        const remaining = filtered.filter(a => a.mode !== 'minimized');
        if (remaining.length > 0) {
          const topApp = remaining.reduce((max, item) => (item.zIndex > max.zIndex ? item : max), remaining[0]);
          setFocusedInstanceId(topApp.instanceId);
        } else {
          setFocusedInstanceId(null);
        }
      }
      return filtered;
    });

    // Exit split screen if closed app was part of split
    if (splitScreen && (splitScreen.leftInstanceId === instanceId || splitScreen.rightInstanceId === instanceId)) {
      setSplitScreen(null);
    }
  }, [focusedInstanceId, splitScreen]);

  const minimizeApp = useCallback((instanceId: string) => {
    setRunningApps(prev =>
      prev.map(a => (a.instanceId === instanceId ? { ...a, mode: 'minimized', isFocused: false } : a))
    );
    if (focusedInstanceId === instanceId) {
      setFocusedInstanceId(null);
    }
  }, [focusedInstanceId]);

  const maximizeApp = useCallback((instanceId: string) => {
    setRunningApps(prev =>
      prev.map(a => {
        if (a.instanceId === instanceId) {
          return {
            ...a,
            previousBounds: a.mode === 'freeform' ? a.bounds : a.previousBounds,
            mode: 'maximized',
            isFocused: true
          };
        }
        return a;
      })
    );
    focusApp(instanceId);
  }, [focusApp]);

  const restoreApp = useCallback((instanceId: string) => {
    setRunningApps(prev =>
      prev.map(a => {
        if (a.instanceId === instanceId) {
          return {
            ...a,
            mode: 'freeform',
            bounds: a.previousBounds || a.bounds,
            isFocused: true
          };
        }
        return a;
      })
    );
    focusApp(instanceId);
  }, [focusApp]);

  const updateWindowBounds = useCallback((instanceId: string, bounds: Partial<WindowBounds>) => {
    setRunningApps(prev =>
      prev.map(a => {
        if (a.instanceId === instanceId) {
          return {
            ...a,
            bounds: { ...a.bounds, ...bounds },
            mode: a.mode === 'maximized' ? 'freeform' : a.mode
          };
        }
        return a;
      })
    );
  }, []);

  const toggleAlwaysOnTop = useCallback((instanceId: string) => {
    setRunningApps(prev =>
      prev.map(a => (a.instanceId === instanceId ? { ...a, isAlwaysOnTop: !a.isAlwaysOnTop } : a))
    );
  }, []);

  // Split Screen Controls
  const enterSplitScreen = useCallback((leftInstanceId: string, rightInstanceId: string) => {
    setSplitScreen({
      leftInstanceId,
      rightInstanceId,
      ratio: 0.5
    });
    setRunningApps(prev =>
      prev.map(a => {
        if (a.instanceId === leftInstanceId) return { ...a, mode: 'split-left' };
        if (a.instanceId === rightInstanceId) return { ...a, mode: 'split-right' };
        return a;
      })
    );
  }, []);

  const exitSplitScreen = useCallback(() => {
    if (splitScreen) {
      setRunningApps(prev =>
        prev.map(a => (a.mode === 'split-left' || a.mode === 'split-right' ? { ...a, mode: 'freeform' } : a))
      );
      setSplitScreen(null);
    }
  }, [splitScreen]);

  const setSplitRatio = useCallback((ratio: number) => {
    setSplitScreen(prev => (prev ? { ...prev, ratio: Math.max(0.2, Math.min(0.8, ratio)) } : null));
  }, []);

  // Launcher Controls
  const setActiveLauncher = useCallback((pkg: LauncherPackage) => {
    setLauncherConfig(prev => ({ ...prev, activeLauncher: pkg }));
    addNotification({
      title: 'Launcher Changed',
      message: `Active launcher set to ${pkg}`,
      appId: 'settings',
      iconName: 'LayoutGrid'
    });
  }, []);

  const updateLauncherConfig = useCallback((config: Partial<LauncherConfig>) => {
    setLauncherConfig(prev => ({ ...prev, ...config }));
  }, []);

  const addShortcutToLauncher = useCallback((appId: string) => {
    setLauncherConfig(prev => {
      if (prev.shortcuts.some(s => s.appId === appId)) return prev;
      const nextId = `sc_${Date.now()}`;
      // Find open grid slot
      const occupied = new Set(prev.shortcuts.map(s => `${s.gridX},${s.gridY}`));
      let freeX = 0, freeY = 0, found = false;
      for (let y = 0; y < prev.gridRows; y++) {
        for (let x = 0; x < prev.gridCols; x++) {
          if (!occupied.has(`${x},${y}`)) {
            freeX = x; freeY = y; found = true; break;
          }
        }
        if (found) break;
      }
      return {
        ...prev,
        shortcuts: [...prev.shortcuts, { id: nextId, appId, gridX: freeX, gridY: freeY }]
      };
    });
  }, []);

  const removeShortcutFromLauncher = useCallback((id: string) => {
    setLauncherConfig(prev => ({
      ...prev,
      shortcuts: prev.shortcuts.filter(s => s.id !== id)
    }));
  }, []);

  const addWidgetToLauncher = useCallback((widget: Omit<WidgetConfig, 'id'>) => {
    setLauncherConfig(prev => ({
      ...prev,
      widgets: [...prev.widgets, { ...widget, id: `widget_${Date.now()}` }]
    }));
  }, []);

  const removeWidgetFromLauncher = useCallback((widgetId: string) => {
    setLauncherConfig(prev => ({
      ...prev,
      widgets: prev.widgets.filter(w => w.id !== widgetId)
    }));
  }, []);

  // System Settings & Wallpaper
  const updateSystemSettings = useCallback((settings: Partial<SystemSettings>) => {
    setSystemSettings(prev => ({ ...prev, ...settings }));
  }, []);

  const setWallpaper = useCallback((wallpaper: WallpaperOption) => {
    setSystemSettings(prev => ({ ...prev, wallpaper }));
  }, []);

  // App Installation
  const installApp = useCallback((app: AppMetadata) => {
    setInstalledApps(prev => {
      if (prev.some(a => a.id === app.id)) return prev;
      return [...prev, { ...app, isInstalled: true }];
    });
    addNotification({
      title: 'App Installed',
      message: `${app.name} (${app.packageName}) installed successfully.`,
      appId: 'play_store',
      iconName: 'Download'
    });
  }, []);

  const uninstallApp = useCallback((appId: string) => {
    setInstalledApps(prev => prev.filter(a => a.id !== appId));
    // Close running instance if open
    setRunningApps(prev => prev.filter(a => a.appId !== appId));
    // Remove shortcuts
    setLauncherConfig(prev => ({
      ...prev,
      shortcuts: prev.shortcuts.filter(s => s.appId !== appId)
    }));
  }, []);

  // Notifications
  const addNotification = useCallback((notif: Omit<NotificationItem, 'id' | 'timestamp' | 'read'>) => {
    const newNotif: NotificationItem = {
      ...notif,
      id: `notif_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      timestamp: 'Just now',
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  }, []);

  const dismissNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  const clearNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  return (
    <SystemContext.Provider
      value={{
        installedApps,
        runningApps,
        focusedInstanceId,
        splitScreen,
        systemSettings,
        launcherConfig,
        notifications,
        systemStats,
        quickSettingsOpen,
        setQuickSettingsOpen,
        notificationsOpen,
        setNotificationsOpen,
        appDrawerOpen,
        setAppDrawerOpen,
        launcherCustomizerOpen,
        setLauncherCustomizerOpen,
        recentsOpen,
        setRecentsOpen,
        launchApp,
        closeApp,
        minimizeApp,
        maximizeApp,
        restoreApp,
        focusApp,
        updateWindowBounds,
        toggleAlwaysOnTop,
        enterSplitScreen,
        exitSplitScreen,
        setSplitRatio,
        setActiveLauncher,
        updateLauncherConfig,
        addShortcutToLauncher,
        removeShortcutFromLauncher,
        addWidgetToLauncher,
        removeWidgetFromLauncher,
        updateSystemSettings,
        setWallpaper,
        installApp,
        uninstallApp,
        addNotification,
        dismissNotification,
        clearNotifications
      }}
    >
      {children}
    </SystemContext.Provider>
  );
};

export const useSystem = () => {
  const context = useContext(SystemContext);
  if (!context) {
    throw new Error('useSystem must be used within a SystemProvider');
  }
  return context;
};
