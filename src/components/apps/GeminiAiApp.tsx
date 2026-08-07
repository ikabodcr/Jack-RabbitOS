import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, Bot, User, Cpu, Sliders, Code } from 'lucide-react';

export const GeminiAiApp: React.FC = () => {
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'gemini'; content: string }>>([
    {
      sender: 'gemini',
      content: 'Hello! I am Google Gemini, your AI assistant integrated directly into Android 15 x86_64 Operating System. How can I assist you with multi-window multitasking, launcher configuration, code execution, or x86_64 system diagnostics today?'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg = { sender: 'user' as const, content: textToSend };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages.map(m => ({ role: m.sender === 'user' ? 'user' : 'model', content: m.content })),
          systemPrompt: 'You are Google Gemini integrated into Android 15 x86_64 OS. Provide helpful, precise answers about Android multi-window multitasking, custom launchers, Linux kernel 6.6, x86_64 architecture, and general coding.'
        })
      });
      const data = await res.json();
      if (data.reply) {
        setMessages([...updatedMessages, { sender: 'gemini', content: data.reply }]);
      } else {
        setMessages([...updatedMessages, { sender: 'gemini', content: data.error || 'Failed to receive AI response' }]);
      }
    } catch (err: any) {
      setMessages([...updatedMessages, { sender: 'gemini', content: `[Error]: ${err.message || 'Server error'}` }]);
    } finally {
      setLoading(false);
    }
  };

  const PROMPTS = [
    'Analyze x86_64 system performance',
    'How do I customize the Android launcher grid?',
    'Write a shell script to monitor CPU temperature',
    'Explain Android 15 Freeform Multi-Window mode'
  ];

  return (
    <div className="h-full flex flex-col bg-slate-900 text-slate-100 font-sans text-xs">
      {/* Top Header */}
      <div className="p-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-gradient-to-br from-sky-500 to-purple-600 text-white">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="font-bold text-sm text-slate-100">Google Gemini for Android x86_64</div>
            <div className="text-[10px] text-slate-400">AI Assistant & System Diagnostics Engine</div>
          </div>
        </div>
      </div>

      {/* Preset Suggestions */}
      <div className="px-3 py-2 bg-slate-950/50 border-b border-slate-800 flex items-center gap-2 overflow-x-auto no-scrollbar">
        {PROMPTS.map((p, i) => (
          <button
            key={i}
            onClick={() => sendMessage(p)}
            className="px-2.5 py-1 rounded-full bg-slate-800/80 hover:bg-sky-600/30 border border-slate-700/60 hover:border-sky-500 text-slate-300 text-[11px] shrink-0 transition-all"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Chat Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {m.sender === 'gemini' && (
              <div className="p-2 rounded-xl bg-gradient-to-br from-sky-500 to-purple-600 text-white shrink-0 mt-0.5 shadow-md">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div
              className={`max-w-[80%] p-3.5 rounded-2xl leading-relaxed whitespace-pre-wrap select-text ${
                m.sender === 'user'
                  ? 'bg-sky-600 text-white rounded-tr-none shadow-md'
                  : 'bg-slate-800/90 text-slate-200 border border-slate-700/60 rounded-tl-none shadow-md'
              }`}
            >
              {m.content}
            </div>

            {m.sender === 'user' && (
              <div className="p-2 rounded-xl bg-slate-700 text-slate-200 shrink-0 mt-0.5">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-slate-400 text-xs animate-pulse">
            <Bot className="w-4 h-4 text-purple-400" />
            <span>Gemini AI is processing query...</span>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input Box */}
      <div className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2">
        <input
          type="text"
          placeholder="Ask Gemini anything about Android x86_64, launchers, or system code..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage(input)}
          disabled={loading}
          className="flex-1 bg-slate-800/80 border border-slate-700/60 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 placeholder-slate-400 focus:outline-none focus:border-sky-500"
        />
        <button
          onClick={() => sendMessage(input)}
          disabled={loading || !input.trim()}
          className="p-2.5 rounded-xl bg-gradient-to-br from-sky-500 to-purple-600 hover:opacity-90 text-white transition-opacity disabled:opacity-40"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
