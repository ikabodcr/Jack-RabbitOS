import React, { useState } from 'react';
import { useSystem } from '../../context/SystemContext';
import { RunningApp } from '../../types';
import { Columns, X, GripVertical } from 'lucide-react';

interface SplitScreenContainerProps {
  leftApp: RunningApp;
  rightApp: RunningApp;
  renderAppContent: (app: RunningApp) => React.ReactNode;
}

export const SplitScreenContainer: React.FC<SplitScreenContainerProps> = ({
  leftApp,
  rightApp,
  renderAppContent
}) => {
  const { splitScreen, setSplitRatio, exitSplitScreen, closeApp } = useSystem();
  const [isDraggingDivider, setIsDraggingDivider] = useState(false);

  const ratio = splitScreen?.ratio || 0.5;

  const handleMouseDown = () => {
    setIsDraggingDivider(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDraggingDivider) {
      const containerWidth = window.innerWidth;
      const newRatio = e.clientX / containerWidth;
      setSplitRatio(newRatio);
    }
  };

  const handleMouseUp = () => {
    setIsDraggingDivider(false);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      className="absolute inset-0 top-8 bottom-12 flex bg-slate-950 z-[7000] overflow-hidden"
    >
      {/* Top Split Header Indicator */}
      <div className="absolute top-2 left-1/2 -translate-x-1/2 z-[7100] bg-slate-900/90 border border-slate-800 text-slate-300 text-[11px] font-semibold px-3 py-1 rounded-full shadow-lg flex items-center gap-2">
        <Columns className="w-3.5 h-3.5 text-emerald-400" />
        <span>Android Split Screen Mode</span>
        <button
          onClick={exitSplitScreen}
          className="ml-1 p-0.5 hover:bg-slate-800 rounded text-slate-400 hover:text-white"
          title="Exit Split Screen"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Left Window Container */}
      <div
        style={{ width: `${ratio * 100}%` }}
        className="h-full border-r border-slate-800 flex flex-col bg-slate-900 overflow-hidden"
      >
        <div className="h-9 px-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-200">{leftApp.title}</span>
          <button
            onClick={() => closeApp(leftApp.instanceId)}
            className="p-1 text-slate-400 hover:text-rose-400"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="flex-1 overflow-auto">{renderAppContent(leftApp)}</div>
      </div>

      {/* Draggable Divider Bar */}
      <div
        onMouseDown={handleMouseDown}
        className="w-2.5 bg-slate-800 hover:bg-sky-500/80 cursor-col-resize flex items-center justify-center transition-colors z-[7050]"
      >
        <GripVertical className="w-4 h-4 text-slate-500" />
      </div>

      {/* Right Window Container */}
      <div
        style={{ width: `${(1 - ratio) * 100}%` }}
        className="h-full flex flex-col bg-slate-900 overflow-hidden"
      >
        <div className="h-9 px-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-200">{rightApp.title}</span>
          <button
            onClick={() => closeApp(rightApp.instanceId)}
            className="p-1 text-slate-400 hover:text-rose-400"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="flex-1 overflow-auto">{renderAppContent(rightApp)}</div>
      </div>
    </div>
  );
};
