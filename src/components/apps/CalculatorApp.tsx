import React, { useState } from 'react';
import { Calculator } from 'lucide-react';

export const CalculatorApp: React.FC = () => {
  const [display, setDisplay] = useState('0');

  const handleBtn = (val: string) => {
    if (val === 'C') {
      setDisplay('0');
      return;
    }
    if (val === '=') {
      try {
        setDisplay(String(eval(display.replace(/×/g, '*').replace(/÷/g, '/'))));
      } catch {
        setDisplay('Error');
      }
      return;
    }
    if (display === '0' || display === 'Error') {
      setDisplay(val);
    } else {
      setDisplay(display + val);
    }
  };

  const BUTTONS = [
    ['C', '(', ')', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['0', '.', '=']
  ];

  return (
    <div className="h-full bg-slate-950 text-slate-100 p-4 flex flex-col justify-between select-none">
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl text-right mb-4">
        <div className="text-2xl font-mono font-bold text-sky-400 overflow-x-auto">{display}</div>
      </div>

      <div className="grid grid-cols-4 gap-2 flex-1">
        {BUTTONS.flat().map((btn, idx) => (
          <button
            key={idx}
            onClick={() => handleBtn(btn)}
            className={`rounded-xl font-bold text-sm transition-all flex items-center justify-center ${
              btn === '='
                ? 'bg-sky-600 hover:bg-sky-500 text-white col-span-2'
                : btn === 'C'
                ? 'bg-rose-600/30 hover:bg-rose-600 text-rose-300 hover:text-white'
                : ['÷', '×', '-', '+'].includes(btn)
                ? 'bg-slate-800 hover:bg-slate-700 text-sky-400'
                : 'bg-slate-900 hover:bg-slate-800 text-slate-200'
            }`}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
};
