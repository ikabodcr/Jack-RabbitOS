import React, { useState } from 'react';
import { useSystem } from '../../context/SystemContext';
import { Cpu, Activity, Database, Layers, Zap, Terminal, ShieldCheck } from 'lucide-react';

export const X86ArchitectureInspectorApp: React.FC = () => {
  const { systemStats } = useSystem();
  const [activeTab, setActiveTab] = useState<'cpu' | 'memory' | 'stack' | 'houdini'>('cpu');

  return (
    <div className="h-full flex flex-col bg-slate-950 text-slate-100 font-mono text-xs">
      {/* Top Inspector Navigation Bar */}
      <div className="p-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Cpu className="w-5 h-5 text-sky-400" />
          <span className="font-bold text-sm text-slate-100">x86_64 Architecture & Kernel Inspector</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('cpu')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              activeTab === 'cpu' ? 'bg-sky-600 text-white font-semibold' : 'bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            CPU Cores (8x)
          </button>
          <button
            onClick={() => setActiveTab('memory')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              activeTab === 'memory' ? 'bg-sky-600 text-white font-semibold' : 'bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            Linux Memory
          </button>
          <button
            onClick={() => setActiveTab('stack')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              activeTab === 'stack' ? 'bg-sky-600 text-white font-semibold' : 'bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            Android Stack
          </button>
          <button
            onClick={() => setActiveTab('houdini')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              activeTab === 'houdini' ? 'bg-sky-600 text-white font-semibold' : 'bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            Houdini ARM Translator
          </button>
        </div>
      </div>

      {/* Main Inspector View */}
      <div className="flex-1 p-5 overflow-y-auto">
        {/* TAB 1: CPU Topology */}
        {activeTab === 'cpu' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between bg-slate-900 p-4 rounded-2xl border border-slate-800">
              <div>
                <h3 className="font-bold text-sm text-sky-400">Intel(R) Core(TM) i9-13900K x86_64 Virtual Topology</h3>
                <p className="text-[11px] text-slate-400">Instructions: AVX-512, SSE4.2, x86_64 Long Mode, VT-x Virtualization</p>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-emerald-400">{systemStats.avgCpuLoad}%</div>
                <div className="text-[10px] text-slate-500">Average Load</div>
              </div>
            </div>

            {/* 8 Cores Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {systemStats.cpuCores.map(core => (
                <div key={core.coreId} className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-2">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="font-bold text-slate-300">Core #{core.coreId}</span>
                    <span className="text-sky-400">{core.frequencyGHz} GHz</span>
                  </div>

                  {/* Core usage bar */}
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      style={{ width: `${core.usagePercent}%` }}
                      className={`h-full transition-all duration-300 ${
                        core.usagePercent > 70 ? 'bg-rose-500' : core.usagePercent > 40 ? 'bg-amber-400' : 'bg-sky-400'
                      }`}
                    />
                  </div>

                  <div className="flex justify-between text-[10px] text-slate-500">
                    <span>Load: {core.usagePercent}%</span>
                    <span>Temp: {core.temperatureC}°C</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: Memory Map */}
        {activeTab === 'memory' && (
          <div className="space-y-4">
            <h3 className="font-bold text-sm text-sky-400 mb-2">Linux 6.6 Kernel x86_64 Memory Allocation Map</h3>
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span>RAM Usage ({systemStats.ramUsedMB} MB / 8192 MB)</span>
                  <span>{((systemStats.ramUsedMB / 8192) * 100).toFixed(1)}%</span>
                </div>
                <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden flex">
                  <div style={{ width: '30%' }} className="bg-sky-500" title="ART Heap" />
                  <div style={{ width: '15%' }} className="bg-purple-500" title="Virgl GPU Framebuffer" />
                  <div style={{ width: '10%' }} className="bg-emerald-500" title="Linux Kernel Buffer" />
                  <div style={{ width: `${((systemStats.ramUsedMB / 8192) * 100 - 55)}%` }} className="bg-slate-600" />
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 pt-3 border-t border-slate-800 text-[11px]">
                <div className="p-2 bg-slate-950 rounded-lg border border-slate-800">
                  <span className="text-sky-400 block font-bold">ART DEX Heap</span>
                  <span className="text-slate-300">2,458 MB (JIT Cache)</span>
                </div>
                <div className="p-2 bg-slate-950 rounded-lg border border-slate-800">
                  <span className="text-purple-400 block font-bold">Mesa Virgl GPU</span>
                  <span className="text-slate-300">1,228 MB VRAM</span>
                </div>
                <div className="p-2 bg-slate-950 rounded-lg border border-slate-800">
                  <span className="text-emerald-400 block font-bold">Kernel Buffer</span>
                  <span className="text-slate-300">820 MB</span>
                </div>
                <div className="p-2 bg-slate-950 rounded-lg border border-slate-800">
                  <span className="text-amber-400 block font-bold">Free Memory</span>
                  <span className="text-slate-300">{8192 - systemStats.ramUsedMB} MB</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Android Abstraction Layer Stack */}
        {activeTab === 'stack' && (
          <div className="space-y-3">
            <h3 className="font-bold text-sm text-sky-400 mb-2">Android 15 x86_64 OS Abstraction Stack</h3>
            {[
              { level: 'Level 6: Applications & Custom Launchers', desc: 'com.android.launcher3, com.google.android.gemini, adb shell', color: 'bg-indigo-950 border-indigo-700 text-indigo-300' },
              { level: 'Level 5: Application Framework', desc: 'ActivityManager, WindowManager (Freeform multiwindow), Binder IPC 64-bit', color: 'bg-purple-950 border-purple-700 text-purple-300' },
              { level: 'Level 4: Android Runtime (ART x86_64)', desc: 'DEX2OAT JIT compiler, native lib64, Houdini NDK translator', color: 'bg-sky-950 border-sky-700 text-sky-300' },
              { level: 'Level 3: Hardware Abstraction Layer (HAL)', desc: 'Mesa 3D Gallium Virgl OpenGL/Vulkan, Audio HAL, Input HAL', color: 'bg-teal-950 border-teal-700 text-teal-300' },
              { level: 'Level 2: Linux Kernel 6.6 x86_64', desc: 'Preempt Kernel, Memory Paging, VirtIO Drivers, Binder Kernel Driver', color: 'bg-emerald-950 border-emerald-700 text-emerald-300' },
              { level: 'Level 1: Hardware Architecture', desc: 'x86_64 Long Mode, AVX-512, VT-x, PCIe, Virtual Graphics', color: 'bg-slate-900 border-slate-700 text-slate-300' }
            ].map((layer, idx) => (
              <div key={idx} className={`p-3.5 rounded-xl border ${layer.color} flex flex-col gap-0.5`}>
                <span className="font-bold text-xs">{layer.level}</span>
                <span className="text-[11px] opacity-80">{layer.desc}</span>
              </div>
            ))}
          </div>
        )}

        {/* TAB 4: Houdini ARM Translation Engine */}
        {activeTab === 'houdini' && (
          <div className="space-y-4">
            <h3 className="font-bold text-sm text-sky-400">Intel Houdini ARM64-to-x86_64 Dynamic Translation Engine</h3>
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
              <p className="text-slate-300 leading-relaxed text-xs">
                The Houdini translation layer dynamically converts ARM64 (aarch64) native instructions into x86_64 CPU assembly in real-time, enabling full compatibility with standard Android ARM APK packages on x86_64 systems.
              </p>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex justify-between items-center">
                <span className="text-slate-400">Translation Rate:</span>
                <span className="text-emerald-400 font-bold text-sm">{systemStats.armHoudiniTranslationsPerSec} inst/sec</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
