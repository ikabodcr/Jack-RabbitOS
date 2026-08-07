import React, { useState } from 'react';
import { useSystem } from '../../context/SystemContext';
import { AppCategory } from '../../types';
import {
  Search,
  Grid,
  Settings,
  Cpu,
  Terminal,
  Sparkles,
  ShoppingBag,
  Folder,
  Globe,
  Code,
  Activity,
  Image,
  Calculator,
  FileText,
  Plus,
  Trash2,
  Pin,
  X
} from 'lucide-react';

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Settings,
  Cpu,
  Terminal,
  Sparkles,
  ShoppingBag,
  Folder,
  Globe,
  Code,
  Activity,
  Image,
  Calculator,
  FileText,
  LayoutGrid: Grid
};

const CATEGORIES: { id: AppCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All Apps' },
  { id: 'system', label: 'System' },
  { id: 'developer', label: 'x86 Dev' },
  { id: 'productivity', label: 'Productivity' },
  { id: 'tools', label: 'Tools' },
  { id: 'media', label: 'Media' }
];

export const AppDrawerModal: React.FC = () => {
  const {
    installedApps,
    appDrawerOpen,
    setAppDrawerOpen,
    launchApp,
    addShortcutToLauncher,
    uninstallApp,
    launcherConfig
  } = useSystem();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<AppCategory | 'all'>('all');

  if (!appDrawerOpen) return null;

  const filteredApps = installedApps.filter(app => {
    const matchesSearch =
      app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.packageName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || app.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Calculate shape border radius based on iconShape
  const getShapeClasses = () => {
    switch (launcherConfig.iconShape) {
      case 'circle': return 'rounded-full';
      case 'squircle': return 'rounded-2xl';
      case 'teardrop': return 'rounded-2xl rounded-tr-none';
      case 'square': return 'rounded-lg';
      case 'hexagon': return 'rounded-xl rotate-45';
      default: return 'rounded-2xl';
    }
  };

  return (
    <div className="fixed inset-0 z-[9200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="w-full max-w-4xl max-h-[85vh] bg-[#121212]/95 border border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col text-[#E0E0E0]">
        {/* Top Bar with Search */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between gap-4 bg-black/40">
          <div className="relative flex-1 max-w-lg">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              placeholder="Search Android x86 applications..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-sm text-white placeholder-white/40 focus:outline-none focus:border-white/30 font-serif italic transition-all"
              autoFocus
            />
          </div>

          <button
            onClick={() => setAppDrawerOpen(false)}
            className="p-2 rounded-2xl bg-white/10 hover:bg-white/20 text-white/60 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category Tabs */}
        <div className="px-5 py-3 bg-black/20 border-b border-white/10 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all shrink-0 ${
                selectedCategory === cat.id
                  ? 'bg-white text-black font-semibold shadow-md'
                  : 'bg-white/5 border border-white/10 text-white/60 hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* App Grid */}
        <div className="p-6 overflow-y-auto flex-1 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredApps.map(app => {
            const IconComp = ICON_MAP[app.iconName] || Grid;
            return (
              <div
                key={app.id}
                onClick={() => {
                  launchApp(app.id);
                  setAppDrawerOpen(false);
                }}
                className="group relative p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 flex flex-col items-center text-center cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-2xl"
              >
                {/* Icon Box */}
                <div
                  className={`w-14 h-14 mb-3 bg-gradient-to-br from-white/20 via-white/10 to-transparent border border-white/20 ${getShapeClasses()} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-200`}
                >
                  <IconComp className="w-7 h-7" />
                </div>

                <div className="text-xs font-serif italic text-white/90 truncate w-full mb-0.5">
                  {app.name}
                </div>
                <div className="text-[10px] text-white/40 font-mono truncate w-full mb-2">
                  {app.packageName}
                </div>

                {/* Quick Hover Actions */}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 mt-auto pt-2 border-t border-white/10 w-full justify-center">
                  <button
                    onClick={e => {
                      e.stopPropagation();
                      addShortcutToLauncher(app.id);
                    }}
                    className="p-1.5 rounded bg-white/10 hover:bg-white hover:text-black text-white transition-colors text-[10px] flex items-center gap-1 px-2.5 font-medium"
                    title="Pin shortcut to Home Screen"
                  >
                    <Pin className="w-3 h-3" />
                    <span>Home</span>
                  </button>

                  {app.id !== 'settings' && app.id !== 'architecture_inspector' && (
                    <button
                      onClick={e => {
                        e.stopPropagation();
                        uninstallApp(app.id);
                      }}
                      className="p-1.5 rounded bg-white/10 hover:bg-rose-600 text-white transition-colors"
                      title="Uninstall App"
                    >
                      <Trash2 className="w-3 h-3" />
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
