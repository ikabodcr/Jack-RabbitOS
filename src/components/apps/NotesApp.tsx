import React, { useState } from 'react';
import { FileText, Plus, Trash2 } from 'lucide-react';

export const NotesApp: React.FC = () => {
  const [notes, setNotes] = useState<Array<{ id: string; title: string; body: string }>>([
    {
      id: '1',
      title: 'Android x86_64 Multi-Window Architecture',
      body: 'Freeform window management enabled via WindowManager AP3A.240905.015. Supports split screen, resizable window bounds, and custom launchers.'
    }
  ]);
  const [selectedId, setSelectedId] = useState('1');

  const activeNote = notes.find(n => n.id === selectedId) || notes[0];

  const handleAdd = () => {
    const newNote = { id: String(Date.now()), title: 'New Sticky Note', body: '' };
    setNotes([...notes, newNote]);
    setSelectedId(newNote.id);
  };

  const handleUpdate = (title: string, body: string) => {
    setNotes(notes.map(n => (n.id === selectedId ? { ...n, title, body } : n)));
  };

  return (
    <div className="h-full flex bg-slate-900 text-slate-100 text-xs">
      <div className="w-48 bg-slate-950 border-r border-slate-800 p-2 flex flex-col gap-1">
        <button
          onClick={handleAdd}
          className="p-2 bg-sky-600 hover:bg-sky-500 rounded-xl text-white font-semibold flex items-center gap-1 justify-center mb-2"
        >
          <Plus className="w-4 h-4" /> New Note
        </button>

        {notes.map(n => (
          <button
            key={n.id}
            onClick={() => setSelectedId(n.id)}
            className={`p-2 rounded-xl text-left truncate transition-colors ${
              n.id === selectedId ? 'bg-slate-800 text-sky-400 font-semibold' : 'text-slate-400 hover:bg-slate-900'
            }`}
          >
            {n.title || 'Untitled'}
          </button>
        ))}
      </div>

      <div className="flex-1 p-4 flex flex-col gap-2">
        <input
          type="text"
          value={activeNote?.title || ''}
          onChange={e => handleUpdate(e.target.value, activeNote.body)}
          className="bg-transparent text-sm font-bold border-b border-slate-800 pb-2 focus:outline-none text-slate-100"
          placeholder="Note title..."
        />
        <textarea
          value={activeNote?.body || ''}
          onChange={e => handleUpdate(activeNote.title, e.target.value)}
          className="flex-1 bg-transparent resize-none focus:outline-none text-slate-300 leading-relaxed font-mono"
          placeholder="Write notes here..."
        />
      </div>
    </div>
  );
};
