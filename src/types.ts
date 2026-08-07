export type WindowMode = 'freeform' | 'maximized' | 'minimized' | 'split-left' | 'split-right';

export interface WindowBounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

export type AppCategory = 'system' | 'productivity' | 'developer' | 'media' | 'tools';

export interface AppMetadata {
  id: string;
  packageName: string;
  name: string;
  iconName: string; // Lucide icon name or custom key
  category: AppCategory;
  description: string;
  defaultBounds: WindowBounds;
  minBounds?: { width: number; height: number };
  isPinnedToTaskbar?: boolean;
  isInstalled?: boolean;
  version: string;
}

export interface RunningApp {
  instanceId: string;
  appId: string;
  title: string;
  iconName: string;
  mode: WindowMode;
  bounds: WindowBounds;
  previousBounds?: WindowBounds;
  zIndex: number;
  isFocused: boolean;
  isAlwaysOnTop?: boolean;
  customData?: any;
}

export type IconShape = 'circle' | 'squircle' | 'teardrop' | 'square' | 'hexagon';

export type LauncherPackage = 
  | 'com.android.launcher3' // Pixel Desktop Launcher
  | 'org.android_x86.desktoplauncher' // Android-x86 Taskbar Launcher
  | 'com.cyber.x86launcher' // Cyber Matrix Launcher
  | 'com.minimal.launcher'; // Minimalist Focus Launcher

export interface LauncherInfo {
  packageName: LauncherPackage;
  name: string;
  author: string;
  description: string;
  previewGradient: string;
  features: string[];
}

export interface AppShortcut {
  id: string;
  appId: string;
  customLabel?: string;
  gridX: number;
  gridY: number;
}

export type WidgetType = 'clock_weather' | 'cpu_ram_monitor' | 'quick_notes' | 'media_player' | 'calendar';

export interface WidgetConfig {
  id: string;
  type: WidgetType;
  title: string;
  gridX: number;
  gridY: number;
  widthSpan: number; // grid columns
  heightSpan: number; // grid rows
}

export interface LauncherConfig {
  activeLauncher: LauncherPackage;
  gridRows: number;
  gridCols: number;
  iconShape: IconShape;
  iconScale: number; // 0.8 to 1.2
  showSearchWidget: boolean;
  showAtAGlance: boolean;
  shortcuts: AppShortcut[];
  widgets: WidgetConfig[];
}

export type AccentColor = 'blue' | 'emerald' | 'purple' | 'amber' | 'rose' | 'indigo' | 'cyan';

export interface WallpaperOption {
  id: string;
  title: string;
  css: string;
  thumbnail: string;
  category: 'gradient' | 'cyber' | 'minimal' | 'nature' | 'ai';
}

export interface SystemSettings {
  themeMode: 'dark' | 'light';
  accentColor: AccentColor;
  wallpaper: WallpaperOption;
  freeformMultiWindowEnabled: boolean;
  windowAnimationScale: number; // 0, 0.5, 1, 1.5
  fpsLimit: 60 | 120;
  adbDebuggingEnabled: boolean;
  x86TurboBoost: boolean;
  soundVolume: number; // 0 to 100
  screenBrightness: number; // 10 to 100
  wifiConnected: boolean;
  bluetoothEnabled: boolean;
  showCpuUsageOverlay: boolean;
  showFpsCounter: boolean;
  customDpi: number; // 160, 240, 320, 480
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  appId: string;
  timestamp: string;
  iconName: string;
  read: boolean;
}

export interface X86CoreStats {
  coreId: number;
  frequencyGHz: number;
  usagePercent: number;
  temperatureC: number;
}

export interface X86SystemStats {
  cpuCores: X86CoreStats[];
  avgCpuLoad: number;
  ramUsedMB: number;
  ramTotalMB: 8192;
  artDexCount: number;
  binderIpcCallsPerSec: number;
  armHoudiniTranslationsPerSec: number;
  fps: number;
}
