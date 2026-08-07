import React, { useState } from 'react';
import { Folder, FileText, HardDrive, Download, ChevronRight, Image as ImageIcon, Code, Package } from 'lucide-react';

export const FilesApp: React.FC = () => {
  const [currentPath, setCurrentPath] = useState('/sdcard');

  const FILES_MAP: Record<string, Array<{ name: string; type: 'dir' | 'file'; size: string; icon: string }>> = {
    '/sdcard': [
      { name: 'Downloads', type: 'dir', size: '1.2 GB', icon: 'Download' },
      { name: 'Pictures', type: 'dir', size: '450 MB', icon: 'Image' },
      { name: 'Documents', type: 'dir', size: '84 MB', icon: 'FileText' },
      { name: 'Android_x86_Build.iso', type: 'file', size: '820 MB', icon: 'Package' },
      { name: 'test_script.sh', type: 'file', size: '2.4 KB', icon: 'Code' }
    ],
    '/sdcard/Downloads': [
      { name: 'Pixel_Desktop_Launcher.apk', type: 'file', size: '18 MB', icon: 'Package' },
      { name: 'x86_64_Kernel_Patch.diff', type: 'file', size: '142 KB', icon: 'Code' }
    ],
    '/sdcard/Pictures': [
      { name: 'Material_You_Wallpaper.png', type: 'file', size: '4.2 MB', icon: 'Image' },
      { name: 'x86_Architecture_Diagram.jpg', type: 'file', size: '2.8 MB', icon: 'Image' }
    ],
    '/sdcard/Documents': [
      { name: 'MultiWindow_Spec_Android15.pdf', type: 'file', size: '1.1 MB', icon: 'FileText' }
    ]
  };

  const files = FILES_MAP[currentPath] || [];

  return (
    <div className="h-full flex flex-col bg-slate-900 text-slate-100 font-sans text-xs">
      {/* Path Bar */}
      <div className="p-3 bg-slate-950 border-b border-slate-800 flex items-center gap-2 font-mono text-[11px]">
        <HardDrive className="w-4 h-4 text-sky-400" />
        <span className="text-slate-400">Path:</span>
        <button
          onClick={() => setCurrentPath('/sdcard')}
          className="hover:underline text-sky-400 font-bold"
        >
          /sdcard
        </button>
        {currentPath !== '/sdcard' && (
          <>
            <ChevronRight className="w-3 h-3 text-slate-600" />
            <span className="text-slate-200">{currentPath.replace('/sdcard/', '')}</span>
          </>
        )}
      </div>

      {/* Files List */}
      <div className="p-4 overflow-y-auto flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {files.map((file, idx) => (
          <div
            key={idx}
            onClick={() => {
              if (file.type === 'dir') {
                setCurrentPath(`${currentPath}/${file.name}`);
              }
            }}
            className="p-3 bg-slate-950/60 hover:bg-slate-800 border border-slate-800 hover:border-sky-500/50 rounded-xl flex items-center gap-3 cursor-pointer transition-all"
          >
            <div className="p-2.5 rounded-lg bg-slate-800 text-sky-400">
              {file.type === 'dir' ? <Folder className="w-5 h-5 fill-sky-400/20" /> : <FileText className="w-5 h-5" />}
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-semibold text-slate-100 truncate">{file.name}</div>
              <div className="text-[10px] text-slate-500 font-mono">{file.size}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
