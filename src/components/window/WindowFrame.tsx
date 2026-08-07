import React, { useState, useRef, useEffect } from 'react';
import { useSystem } from '../../context/SystemContext';
import { RunningApp, WindowBounds } from '../../types';
import {
  Minus,
  Square,
  Copy,
  X,
  Pin,
  Columns,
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
  FileText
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

interface WindowFrameProps {
  app: RunningApp;
  children: React.ReactNode;
}

export const WindowFrame: React.FC<WindowFrameProps> = ({ app, children }) => {
  const {
    focusApp,
    closeApp,
    minimizeApp,
    maximizeApp,
    restoreApp,
    updateWindowBounds,
    toggleAlwaysOnTop,
    enterSplitScreen,
    runningApps
  } = useSystem();

  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isResizing, setIsResizing] = useState<string | null>(null);
  const [resizeStart, setResizeStart] = useState({ x: 0, y: 0, width: 0, height: 0, windowX: 0, windowY: 0 });

  const windowRef = useRef<HTMLDivElement>(null);
  const IconComp = ICON_MAP[app.iconName] || Grid;

  const isMaximized = app.mode === 'maximized';
  const isMinimized = app.mode === 'minimized';

  if (isMinimized) return null;

  // Window Dragging Handlers
  const handleMouseDownHeader = (e: React.MouseEvent) => {
    if (isMaximized) return;
    focusApp(app.instanceId);
    setIsDragging(true);
    setDragOffset({
      x: e.clientX - app.bounds.x,
      y: e.clientY - app.bounds.y
    });
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        const newX = Math.max(0, Math.min(window.innerWidth - 100, e.clientX - dragOffset.x));
        const newY = Math.max(32, Math.min(window.innerHeight - 80, e.clientY - dragOffset.y));
        updateWindowBounds(app.instanceId, { x: newX, y: newY });
      } else if (isResizing) {
        const dx = e.clientX - resizeStart.x;
        const dy = e.clientY - resizeStart.y;

        let newWidth = resizeStart.width;
        let newHeight = resizeStart.height;
        let newX = resizeStart.windowX;
        let newY = resizeStart.windowY;

        if (isResizing.includes('e')) newWidth = Math.max(350, resizeStart.width + dx);
        if (isResizing.includes('s')) newHeight = Math.max(250, resizeStart.height + dy);
        if (isResizing.includes('w')) {
          const w = Math.max(350, resizeStart.width - dx);
          if (w > 350) {
            newWidth = w;
            newX = resizeStart.windowX + dx;
          }
        }
        if (isResizing.includes('n')) {
          const h = Math.max(250, resizeStart.height - dy);
          if (h > 250) {
            newHeight = h;
            newY = resizeStart.windowY + dy;
          }
        }

        updateWindowBounds(app.instanceId, {
          width: newWidth,
          height: newHeight,
          x: newX,
          y: newY
        });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(null);
    };

    if (isDragging || isResizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, isResizing, dragOffset, resizeStart, app.instanceId, updateWindowBounds]);

  const handleStartResize = (direction: string) => (e: React.MouseEvent) => {
    e.stopPropagation();
    focusApp(app.instanceId);
    setIsResizing(direction);
    setResizeStart({
      x: e.clientX,
      y: e.clientY,
      width: app.bounds.width,
      height: app.bounds.height,
      windowX: app.bounds.x,
      windowY: app.bounds.y
    });
  };

  // Determine Window Placement Style
  const windowStyle: React.CSSProperties = isMaximized
    ? {
        position: 'absolute',
        top: '32px', // below top status bar
        left: 0,
        width: '100vw',
        height: 'calc(100vh - 80px)', // below status bar, above taskbar
        zIndex: app.zIndex
      }
    : {
        position: 'absolute',
        left: `${app.bounds.x}px`,
        top: `${app.bounds.y}px`,
        width: `${app.bounds.width}px`,
        height: `${app.bounds.height}px`,
        zIndex: app.isAlwaysOnTop ? 8000 : app.zIndex
      };

  return (
    <div
      ref={windowRef}
      style={windowStyle}
      onClick={() => focusApp(app.instanceId)}
      className={`flex flex-col bg-[#121212]/95 backdrop-blur-xl border transition-all duration-150 overflow-hidden select-none text-[#E0E0E0] ${
        isMaximized ? 'rounded-none border-none' : 'rounded-xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)]'
      } ${
        app.isFocused
          ? 'border-white/20 ring-1 ring-white/10 shadow-black/80'
          : 'border-white/10'
      }`}
    >
      {/* Window Header / Title Bar */}
      <div
        onMouseDown={handleMouseDownHeader}
        className={`h-10 px-4 flex items-center justify-between border-b cursor-grab active:cursor-grabbing transition-colors ${
          app.isFocused
            ? 'bg-white/10 text-white border-white/10'
            : 'bg-white/5 text-white/60 border-white/5'
        }`}
      >
        {/* Left: Icon & App Title */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="p-1 rounded bg-white/10 text-white">
            <IconComp className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs font-serif italic text-white/90 truncate">{app.title}</span>
          <span className="text-[10px] text-white/40 uppercase tracking-widest font-mono hidden sm:inline">
            x86_64
          </span>
        </div>

        {/* Right: Window Controls */}
        <div className="flex items-center gap-1">
          {/* Always on top Pin */}
          <button
            onClick={e => {
              e.stopPropagation();
              toggleAlwaysOnTop(app.instanceId);
            }}
            className={`p-1.5 rounded hover:bg-white/10 transition-colors ${
              app.isAlwaysOnTop ? 'text-white bg-white/20' : 'text-white/60 hover:text-white'
            }`}
            title="Always On Top"
          >
            <Pin className="w-3.5 h-3.5" />
          </button>

          {/* Split Screen Trigger */}
          {runningApps.length >= 2 && (
            <button
              onClick={e => {
                e.stopPropagation();
                const otherApp = runningApps.find(a => a.instanceId !== app.instanceId);
                if (otherApp) {
                  enterSplitScreen(app.instanceId, otherApp.instanceId);
                }
              }}
              className="p-1.5 rounded hover:bg-white/10 text-white/60 hover:text-white transition-colors"
              title="Split Screen Multitask"
            >
              <Columns className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Minimize */}
          <button
            onClick={e => {
              e.stopPropagation();
              minimizeApp(app.instanceId);
            }}
            className="p-1.5 rounded hover:bg-white/10 text-white/60 hover:text-white transition-colors"
            title="Minimize Window"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>

          {/* Maximize / Restore */}
          <button
            onClick={e => {
              e.stopPropagation();
              if (isMaximized) restoreApp(app.instanceId);
              else maximizeApp(app.instanceId);
            }}
            className="p-1.5 rounded hover:bg-white/10 text-white/60 hover:text-white transition-colors"
            title={isMaximized ? 'Restore Window' : 'Maximize Window'}
          >
            {isMaximized ? <Copy className="w-3.5 h-3.5" /> : <Square className="w-3.5 h-3.5" />}
          </button>

          {/* Close */}
          <button
            onClick={e => {
              e.stopPropagation();
              closeApp(app.instanceId);
            }}
            className="p-1.5 rounded hover:bg-rose-500/80 hover:text-white text-white/60 transition-colors"
            title="Close Window"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Window Main Content View */}
      <div className="flex-1 bg-[#0D0D0D] overflow-auto relative select-text text-[#E0E0E0]">
        {children}
      </div>

      {/* Resizable Edges & Corners (Only if not maximized) */}
      {!isMaximized && (
        <>
          <div
            onMouseDown={handleStartResize('n')}
            className="absolute top-0 left-0 right-0 h-1.5 cursor-n-resize hover:bg-sky-500/50"
          />
          <div
            onMouseDown={handleStartResize('s')}
            className="absolute bottom-0 left-0 right-0 h-1.5 cursor-s-resize hover:bg-sky-500/50"
          />
          <div
            onMouseDown={handleStartResize('w')}
            className="absolute top-0 bottom-0 left-0 w-1.5 cursor-w-resize hover:bg-sky-500/50"
          />
          <div
            onMouseDown={handleStartResize('e')}
            className="absolute top-0 bottom-0 right-0 w-1.5 cursor-e-resize hover:bg-sky-500/50"
          />
          <div
            onMouseDown={handleStartResize('nw')}
            className="absolute top-0 left-0 w-3 h-3 cursor-nw-resize z-10"
          />
          <div
            onMouseDown={handleStartResize('ne')}
            className="absolute top-0 right-0 w-3 h-3 cursor-ne-resize z-10"
          />
          <div
            onMouseDown={handleStartResize('sw')}
            className="absolute bottom-0 left-0 w-3 h-3 cursor-sw-resize z-10"
          />
          <div
            onMouseDown={handleStartResize('se')}
            className="absolute bottom-0 right-0 w-3 h-3 cursor-se-resize z-10"
          />
        </>
      )}
    </div>
  );
};
