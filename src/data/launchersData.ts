import { LauncherInfo, WallpaperOption } from '../types';

export const LAUNCHER_PACKAGES: LauncherInfo[] = [
  {
    packageName: 'com.android.launcher3',
    name: 'Pixel Desktop Launcher',
    author: 'Google / Android Open Source Project',
    description: 'Clean Android 15 Pixel home screen experience with dynamic Material You accent grid, Google search widget, and At a Glance bar.',
    previewGradient: 'from-blue-600 to-indigo-900',
    features: [
      'At a Glance Weather & Clock Widget',
      'Material You Dynamic Color Integration',
      'Smooth icon entrance physics',
      'Configurable 4x4 / 5x5 / 6x6 app grid'
    ]
  },
  {
    packageName: 'org.android_x86.desktoplauncher',
    name: 'Android-x86 Taskbar Launcher',
    author: 'Android-x86 Open Source Project',
    description: 'Classic desktop-style launcher designed specifically for x86_64 PCs with desktop icon grid, start menu, and taskbar integration.',
    previewGradient: 'from-slate-700 to-slate-900',
    features: [
      'Desktop Grid Align with icon labels',
      'Bottom-left Start Menu trigger',
      'Fast mouse & keyboard navigation',
      'Direct shortcut creation on desktop'
    ]
  },
  {
    packageName: 'com.cyber.x86launcher',
    name: 'Cyber Matrix x86 Launcher',
    author: 'x86 Gamer & Workstation Labs',
    description: 'High-tech gamer HUD launcher featuring live x86_64 CPU core load rings, memory frequency meters, and neon RGB glow customization.',
    previewGradient: 'from-cyan-500 via-purple-600 to-emerald-500',
    features: [
      'Real-time x86_64 CPU Core Load Rings',
      'RAM Frequency & ART JIT gauge',
      'Cyberpunk Neon Glassmorphism theme',
      'Quick Turbo Mode Toggle'
    ]
  },
  {
    packageName: 'com.minimal.launcher',
    name: 'Minimalist Focus Launcher',
    author: 'Clean Mobile Studio',
    description: 'Distraction-free, typography-driven launcher layout focusing purely on quick app launching, search, and minimalist elegance.',
    previewGradient: 'from-zinc-900 to-black',
    features: [
      'Typography-first app list',
      'Instant fuzzy search filter',
      'Daily inspirational tech quote widget',
      'Monochrome or muted color schemes'
    ]
  }
];

export const WALLPAPER_PRESETS: WallpaperOption[] = [
  {
    id: 'wp_dark_obsidian',
    title: 'Sophisticated Obsidian Dark',
    css: 'linear-gradient(135deg, #050505 0%, #0D0D0D 50%, #050505 100%)',
    thumbnail: 'bg-gradient-to-br from-[#050505] via-[#0D0D0D] to-[#050505]',
    category: 'minimal'
  },
  {
    id: 'wp_android15',
    title: 'Material You Horizon',
    css: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 40%, #312e81 70%, #4c1d95 100%)',
    thumbnail: 'bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-950',
    category: 'gradient'
  },
  {
    id: 'wp_cyber_x86',
    title: 'Cyber x86 Silicon',
    css: 'radial-gradient(circle at 50% 50%, #0369a1 0%, #0f172a 60%, #020617 100%)',
    thumbnail: 'bg-gradient-to-br from-sky-800 via-slate-900 to-slate-950',
    category: 'cyber'
  },
  {
    id: 'wp_emerald_nexus',
    title: 'Emerald Nexus x86',
    css: 'linear-gradient(135deg, #064e3b 0%, #022c22 40%, #0f172a 100%)',
    thumbnail: 'bg-gradient-to-br from-emerald-900 via-teal-950 to-slate-950',
    category: 'minimal'
  },
  {
    id: 'wp_sunset_amber',
    title: 'Warm Amber Dusk',
    css: 'linear-gradient(135deg, #451a03 0%, #78350f 30%, #1e1b4b 100%)',
    thumbnail: 'bg-gradient-to-br from-amber-950 via-amber-900 to-indigo-950',
    category: 'nature'
  }
];
