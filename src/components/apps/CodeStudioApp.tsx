import React, { useState } from 'react';
import { Code, Play, FileCode, Check } from 'lucide-react';

export const CodeStudioApp: React.FC = () => {
  const [code, setCode] = useState(`<!DOCTYPE html>
<html>
<head>
  <style>
    body { background: #0f172a; color: #f8fafc; font-family: sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; margin: 0; }
    h1 { color: #38bdf8; text-shadow: 0 0 20px rgba(56, 189, 248, 0.5); }
    .card { background: #1e293b; padding: 20px; border-radius: 16px; border: 1px solid #334155; text-align: center; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Hello from Android x86_64 Code Studio!</h1>
    <p>Multi-window live preview rendering seamlessly on x86 architecture.</p>
  </div>
</body>
</html>`);

  const [activeTab, setActiveTab] = useState<'editor' | 'preview'>('editor');

  return (
    <div className="h-full flex flex-col bg-slate-950 text-slate-100 font-mono text-xs">
      {/* Top Header */}
      <div className="p-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Code className="w-4 h-4 text-sky-400" />
          <span className="font-bold text-slate-200">Android Code Studio (x86_64)</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('editor')}
            className={`px-3 py-1 rounded-lg ${activeTab === 'editor' ? 'bg-sky-600 text-white' : 'bg-slate-800 text-slate-400'}`}
          >
            Code
          </button>
          <button
            onClick={() => setActiveTab('preview')}
            className={`px-3 py-1 rounded-lg flex items-center gap-1 ${activeTab === 'preview' ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'}`}
          >
            <Play className="w-3.5 h-3.5" /> Run
          </button>
        </div>
      </div>

      {/* Editor or Preview View */}
      <div className="flex-1 p-2 overflow-hidden">
        {activeTab === 'editor' ? (
          <textarea
            value={code}
            onChange={e => setCode(e.target.value)}
            className="w-full h-full bg-slate-900 text-sky-300 p-4 border border-slate-800 rounded-xl font-mono text-xs focus:outline-none resize-none leading-relaxed"
          />
        ) : (
          <iframe
            srcDoc={code}
            title="Code Preview"
            className="w-full h-full bg-white rounded-xl border border-slate-800"
          />
        )}
      </div>
    </div>
  );
};
