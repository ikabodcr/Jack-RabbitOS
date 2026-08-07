import React from 'react';
import { useSystem } from '../../context/SystemContext';
import { PixelDesktopLauncher } from './PixelDesktopLauncher';
import { AndroidX86TaskbarLauncher } from './AndroidX86TaskbarLauncher';
import { CyberMatrixLauncher } from './CyberMatrixLauncher';
import { MinimalistLauncher } from './MinimalistLauncher';

export const LauncherContainer: React.FC = () => {
  const { launcherConfig } = useSystem();

  switch (launcherConfig.activeLauncher) {
    case 'com.android.launcher3':
      return <PixelDesktopLauncher />;
    case 'org.android_x86.desktoplauncher':
      return <AndroidX86TaskbarLauncher />;
    case 'com.cyber.x86launcher':
      return <CyberMatrixLauncher />;
    case 'com.minimal.launcher':
      return <MinimalistLauncher />;
    default:
      return <PixelDesktopLauncher />;
  }
};
