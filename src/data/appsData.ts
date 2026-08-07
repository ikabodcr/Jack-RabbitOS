import { AppMetadata } from '../types';

export const INITIAL_APPS: AppMetadata[] = [
  {
    id: 'settings',
    packageName: 'com.android.settings',
    name: 'Settings',
    iconName: 'Settings',
    category: 'system',
    description: 'System configurations, Launcher manager, x86_64 settings, and Developer options',
    defaultBounds: { x: 120, y: 60, width: 850, height: 620 },
    isPinnedToTaskbar: true,
    isInstalled: true,
    version: '15.0.0-x86_64'
  },
  {
    id: 'architecture_inspector',
    packageName: 'org.android_x86.inspector',
    name: 'x86_64 Inspector',
    iconName: 'Cpu',
    category: 'developer',
    description: 'Low-level x86_64 CPU topology, Linux 6.6 memory map, ART runtime, and ARM64 Houdini engine',
    defaultBounds: { x: 160, y: 80, width: 920, height: 680 },
    isPinnedToTaskbar: true,
    isInstalled: true,
    version: '2.4.0'
  },
  {
    id: 'adb_terminal',
    packageName: 'com.android.terminal',
    name: 'ADB Terminal',
    iconName: 'Terminal',
    category: 'developer',
    description: 'Linux shell & Android Debug Bridge terminal with real x86_64 command execution and AI assist',
    defaultBounds: { x: 200, y: 100, width: 880, height: 580 },
    isPinnedToTaskbar: true,
    isInstalled: true,
    version: '1.2.0'
  },
  {
    id: 'gemini_assistant',
    packageName: 'com.google.android.gemini',
    name: 'Gemini Assistant',
    iconName: 'Sparkles',
    category: 'tools',
    description: 'AI Assistant for Android x86_64: ask questions, run OS diagnostics, generate code',
    defaultBounds: { x: 240, y: 70, width: 780, height: 650 },
    isPinnedToTaskbar: true,
    isInstalled: true,
    version: '3.1.0'
  },
  {
    id: 'play_store',
    packageName: 'com.android.vending',
    name: 'Play Store',
    iconName: 'ShoppingBag',
    category: 'tools',
    description: 'Browse, download, and install simulated Android x86_64 APK packages and custom launchers',
    defaultBounds: { x: 180, y: 90, width: 860, height: 620 },
    isPinnedToTaskbar: true,
    isInstalled: true,
    version: '38.2.14'
  },
  {
    id: 'files',
    packageName: 'com.android.filemanager',
    name: 'Files',
    iconName: 'Folder',
    category: 'system',
    description: 'Explore /sdcard, /system, /data, downloads, and execute simulated APK installers',
    defaultBounds: { x: 140, y: 110, width: 820, height: 560 },
    isPinnedToTaskbar: true,
    isInstalled: true,
    version: '15.0.0'
  },
  {
    id: 'browser',
    packageName: 'com.android.browser',
    name: 'Chrome x86',
    iconName: 'Globe',
    category: 'productivity',
    description: 'High performance web browser optimized for multi-window x86_64 surfing',
    defaultBounds: { x: 100, y: 50, width: 960, height: 680 },
    isPinnedToTaskbar: true,
    isInstalled: true,
    version: '124.0.0'
  },
  {
    id: 'code_studio',
    packageName: 'com.android.codeeditor',
    name: 'Code Studio',
    iconName: 'Code',
    category: 'developer',
    description: 'Android Studio Lite: Write HTML/JS/CSS or Python script and preview inside Android window',
    defaultBounds: { x: 220, y: 80, width: 900, height: 640 },
    isPinnedToTaskbar: false,
    isInstalled: true,
    version: '1.0.4'
  },
  {
    id: 'cpu_monitor',
    packageName: 'com.android.sysmonitor',
    name: 'CPU-Z x86',
    iconName: 'Activity',
    category: 'system',
    description: 'Live real-time x86_64 CPU core frequencies, memory allocation, and GPU rendering graphs',
    defaultBounds: { x: 260, y: 120, width: 760, height: 540 },
    isPinnedToTaskbar: false,
    isInstalled: true,
    version: '2.1.0'
  },
  {
    id: 'gallery',
    packageName: 'com.android.gallery',
    name: 'Photos',
    iconName: 'Image',
    category: 'media',
    description: 'Browse photos, wallpapers, sample screenshots, and set home screen wallpapers',
    defaultBounds: { x: 190, y: 100, width: 800, height: 580 },
    isPinnedToTaskbar: false,
    isInstalled: true,
    version: '15.0.0'
  },
  {
    id: 'calculator',
    packageName: 'com.android.calculator',
    name: 'Calculator',
    iconName: 'Calculator',
    category: 'tools',
    description: 'Scientific calculator with expression history and memory functions',
    defaultBounds: { x: 300, y: 140, width: 440, height: 580 },
    isPinnedToTaskbar: false,
    isInstalled: true,
    version: '15.0.0'
  },
  {
    id: 'notes',
    packageName: 'com.android.notes',
    name: 'Sticky Notes',
    iconName: 'FileText',
    category: 'productivity',
    description: 'Quick notes, task checklists, and markdown scratchpad',
    defaultBounds: { x: 320, y: 120, width: 520, height: 560 },
    isPinnedToTaskbar: false,
    isInstalled: true,
    version: '1.5.0'
  }
];
