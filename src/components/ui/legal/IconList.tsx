import React from 'react';
import { Check } from 'lucide-react';

export function IconList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 my-6">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-slate-700 font-medium">
          <div className="w-5 h-5 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
            <Check className="w-3 h-3 text-blue-600" />
          </div>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
