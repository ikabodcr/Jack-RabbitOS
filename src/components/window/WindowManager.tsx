import React from 'react';
import { useSystem } from '../../context/SystemContext';
import { WindowFrame } from './WindowFrame';
import { SplitScreenContainer } from './SplitScreenContainer';
import { RunningApp } from '../../types';

// Apps
import { SettingsApp } from '../apps/SettingsApp';
import { X86ArchitectureInspectorApp } from '../apps/X86ArchitectureInspectorApp';
import { AdbTerminalApp } from '../apps/AdbTerminalApp';
import { GeminiAiApp } from '../apps/GeminiAiApp';
import { PlayStoreApp } from '../apps/PlayStoreApp';
import { FilesApp } from '../apps/FilesApp';
import { BrowserApp } from '../apps/BrowserApp';
import { CodeStudioApp } from '../apps/CodeStudioApp';
import { CpuMonitorApp } from '../apps/CpuMonitorApp';
import { GalleryApp } from '../apps/GalleryApp';
import { CalculatorApp } from '../apps/CalculatorApp';
import { NotesApp } from '../apps/NotesApp';

export const WindowManager: React.FC = () => {
  const { runningApps, splitScreen } = useSystem();

  const renderAppContent = (app: RunningApp) => {
    switch (app.appId) {
      case 'settings':
        return <SettingsApp />;
      case 'architecture_inspector':
        return <X86ArchitectureInspectorApp />;
      case 'adb_terminal':
        return <AdbTerminalApp />;
      case 'gemini_assistant':
        return <GeminiAiApp />;
      case 'play_store':
        return <PlayStoreApp />;
      case 'files':
        return <FilesApp />;
      case 'browser':
        return <BrowserApp />;
      case 'code_studio':
        return <CodeStudioApp />;
      case 'cpu_monitor':
        return <CpuMonitorApp />;
      case 'gallery':
        return <GalleryApp />;
      case 'calculator':
        return <CalculatorApp />;
      case 'notes':
        return <NotesApp />;
      default:
        return (
          <div className="p-6 text-center text-slate-400">
            <p className="font-semibold">{app.title}</p>
            <p className="text-xs text-slate-500">Package: {app.appId}</p>
          </div>
        );
    }
  };

  // If Split Screen mode is active
  if (splitScreen && splitScreen.leftInstanceId && splitScreen.rightInstanceId) {
    const leftApp = runningApps.find(a => a.instanceId === splitScreen.leftInstanceId);
    const rightApp = runningApps.find(a => a.instanceId === splitScreen.rightInstanceId);

    if (leftApp && rightApp) {
      return (
        <SplitScreenContainer
          leftApp={leftApp}
          rightApp={rightApp}
          renderAppContent={renderAppContent}
        />
      );
    }
  }

  // Render Freeform Windows
  return (
    <>
      {runningApps.map(app => (
        <WindowFrame key={app.instanceId} app={app}>
          {renderAppContent(app)}
        </WindowFrame>
      ))}
    </>
  );
};
