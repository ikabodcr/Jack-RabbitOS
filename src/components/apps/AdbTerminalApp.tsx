import React, { useState, useRef, useEffect } from 'react';
import { Terminal, Send, Trash2, HelpCircle, Sparkles } from 'lucide-react';

export const AdbTerminalApp: React.FC = () => {
  const [command, setCommand] = useState('');
  const [logs, setLogs] = useState<Array<{ cmd: string; output: string; time: string }>>([
    {
      cmd: 'adb shell getprop ro.product.cpu.abi',
      output: 'x86_64\nAndroid 15 x86_64 Workstation (Linux 6.6.21-android15-x86_64)\nType "help" or click preset buttons to execute ADB commands.',
      time: new Date().toLocaleTimeString()
    }
  ]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const runAdbCommand = async (cmdToRun: string) => {
    if (!cmdToRun.trim()) return;
    const time = new Date().toLocaleTimeString();

    if (cmdToRun.trim() === 'clear') {
      setLogs([]);
      setCommand('');
      return;
    }

    if (cmdToRun.trim() === 'help') {
      setLogs(prev => [
        ...prev,
        {
          cmd: 'help',
          output: `Available Android x86_64 ADB Commands:
  uname -a                   - Print Linux kernel build & arch
  getprop                    - View Android build system properties
  cat /proc/cpuinfo          - Inspect x86_64 CPU core flags & registers
  dumpsys window             - Query Freeform WindowManager state
  top / ps -ef               - List active process tasks & RAM usage
  pm list packages           - List installed Android APK packages
  clear                      - Clear terminal console screen`,
          time
        }
      ]);
      setCommand('');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/adb/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command: cmdToRun })
      });
      const data = await res.json();
      setLogs(prev => [...prev, { cmd: cmdToRun, output: data.output || 'OK', time }]);
    } catch (err: any) {
      setLogs(prev => [...prev, { cmd: cmdToRun, output: `[Error]: ${err.message || 'Execution failed'}`, time }]);
    } finally {
      setLoading(false);
      setCommand('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      runAdbCommand(command);
    }
  };

  const PRESETS = [
    'uname -a',
    'getprop',
    'cat /proc/cpuinfo',
    'dumpsys window',
    'top',
    'pm list packages'
  ];

  return (
    <div className="h-full flex flex-col bg-slate-950 text-slate-100 font-mono text-xs select-text">
      {/* Top Controls Header */}
      <div className="p-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-emerald-400" />
          <span className="font-bold text-slate-200">Android x86_64 ADB Shell</span>
        </div>

        <button
          onClick={() => runAdbCommand('clear')}
          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-rose-400 transition-colors flex items-center gap-1 text-[11px]"
          title="Clear Console"
        >
          <Trash2 className="w-3.5 h-3.5" /> Clear
        </button>
      </div>

      {/* Quick Command Presets Bar */}
      <div className="px-3 py-2 bg-slate-950/80 border-b border-slate-800/60 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        <span className="text-[10px] text-slate-500 uppercase font-semibold shrink-0">Presets:</span>
        {PRESETS.map(p => (
          <button
            key={p}
            onClick={() => runAdbCommand(p)}
            className="px-2.5 py-1 rounded bg-slate-800/80 hover:bg-sky-600/30 hover:border-sky-500 border border-slate-700/60 text-slate-300 text-[11px] shrink-0 transition-all"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Terminal Output Log Area */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {logs.map((log, idx) => (
          <div key={idx} className="space-y-1">
            <div className="flex items-center justify-between text-sky-400 font-bold">
              <span>root@android-x86_64:~# {log.cmd}</span>
              <span className="text-[10px] text-slate-600">{log.time}</span>
            </div>
            <pre className="text-slate-300 text-[11px] whitespace-pre-wrap leading-relaxed bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/60 font-mono">
              {log.output}
            </pre>
          </div>
        ))}

        {loading && (
          <div className="text-amber-400 animate-pulse flex items-center gap-2">
            <span>Executing ADB instruction on x86_64 kernel...</span>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Command Input Field */}
      <div className="p-3 bg-slate-900 border-t border-slate-800 flex items-center gap-2">
        <span className="text-emerald-400 font-bold shrink-0">$</span>
        <input
          type="text"
          placeholder="Type shell / adb command (e.g. adb shell dumpsys window)..."
          value={command}
          onChange={e => setCommand(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
          className="flex-1 bg-transparent text-slate-100 placeholder-slate-500 focus:outline-none text-xs"
        />
        <button
          onClick={() => runAdbCommand(command)}
          disabled={loading || !command.trim()}
          className="p-2 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-40 text-white transition-all shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
