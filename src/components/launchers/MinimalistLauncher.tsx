import React, { useState } from 'react';
import { useSystem } from '../../context/SystemContext';
import { Search, ArrowRight } from 'lucide-react';

export const MinimalistLauncher: React.FC = () => {
  const { installedApps, launchApp } = useSystem();
  const [filter, setFilter] = useState('');

  const filtered = installedApps.filter(a => a.name.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div className="w-full h-full p-12 max-w-2xl mx-auto flex flex-col justify-between select-none font-sans text-slate-100">
      {/* Search Input */}
      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
        <input
          type="text"
          placeholder="Type to filter Android apps..."
          value={filter}
          onChange={e => setFilter(e.target.value)}
          className="w-full pl-12 pr-4 py-4 rounded-3xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-slate-600 shadow-xl"
        />
      </div>

      {/* Typography List */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-2">
        {filtered.map(app => (
          <div
            key={app.id}
            onClick={() => launchApp(app.id)}
            className="group flex items-center justify-between p-3 rounded-2xl hover:bg-slate-900/80 cursor-pointer transition-all"
          >
            <span className="text-base font-medium text-slate-300 group-hover:text-white transition-colors">
              {app.name}
            </span>
            <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-sky-400 group-hover:translate-x-1 transition-all" />
          </div>
        ))}
      </div>
    </div>
  );
};
