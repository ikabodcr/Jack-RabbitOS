import React, { useState } from 'react';
import { Globe, ArrowLeft, ArrowRight, RotateCw, Lock, Search } from 'lucide-react';

export const BrowserApp: React.FC = () => {
  const [url, setUrl] = useState('https://developer.android.com');
  const [activeUrl, setActiveUrl] = useState('https://developer.android.com');

  const handleNavigate = (e: React.FormEvent) => {
    e.preventDefault();
    let target = url.trim();
    if (!target.startsWith('http://') && !target.startsWith('https://')) {
      target = `https://${target}`;
    }
    setActiveUrl(target);
  };

  return (
    <div className="h-full flex flex-col bg-slate-900 text-slate-100 font-sans text-xs">
      {/* Chrome Navigation Bar */}
      <form onSubmit={handleNavigate} className="p-2.5 bg-slate-950 border-b border-slate-800 flex items-center gap-2">
        <button type="button" className="p-1.5 hover:bg-slate-800 rounded text-slate-400">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <button type="button" className="p-1.5 hover:bg-slate-800 rounded text-slate-400">
          <ArrowRight className="w-4 h-4" />
        </button>
        <button type="button" className="p-1.5 hover:bg-slate-800 rounded text-slate-400">
          <RotateCw className="w-4 h-4" />
        </button>

        <div className="flex-1 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700/60 text-slate-200">
          <Lock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <input
            type="text"
            value={url}
            onChange={e => setUrl(e.target.value)}
            className="w-full bg-transparent focus:outline-none text-xs text-slate-100"
          />
        </div>
      </form>

      {/* Browser Web View */}
      <div className="flex-1 bg-white relative">
        <iframe
          src={activeUrl}
          title="Android Chrome Browser"
          className="w-full h-full border-none"
          sandbox="allow-scripts allow-same-origin"
        />
      </div>
    </div>
  );
};
