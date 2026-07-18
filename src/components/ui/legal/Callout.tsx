import React from 'react';
import { AlertTriangle, ShieldCheck } from 'lucide-react';

export function Callout({ type, title, children }: { type: 'important' | 'privacy', title: string, children: React.ReactNode }) {
  const isImportant = type === 'important';
  
  return (
    <div className={`my-8 p-5 md:p-6 rounded-2xl border ${isImportant ? 'bg-amber-50/50 border-amber-200' : 'bg-blue-50/50 border-blue-200'}`}>
      <div className="flex items-center gap-3 mb-3">
        {isImportant ? (
          <AlertTriangle className="w-5 h-5 text-amber-600" />
        ) : (
          <ShieldCheck className="w-5 h-5 text-blue-600" />
        )}
        <h4 className={`font-bold ${isImportant ? 'text-amber-900' : 'text-blue-900'}`}>{title}</h4>
      </div>
      <div className={`text-sm md:text-base leading-relaxed ${isImportant ? 'text-amber-800' : 'text-blue-800'}`}>
        {children}
      </div>
    </div>
  );
}
