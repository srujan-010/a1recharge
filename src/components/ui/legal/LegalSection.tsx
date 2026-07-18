import React from 'react';

export function LegalSection({ id, number, title, children }: { id: string, number: string, title: string, children: React.ReactNode }) {
  return (
    <div id={id} className="mb-12 md:mb-16 scroll-mt-32">
      <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-start mb-6">
        <span className="text-4xl md:text-5xl font-extrabold text-slate-100 leading-none">{number}</span>
        <div className="flex-1 w-full">
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-5">{title}</h2>
          <div className="prose prose-slate prose-blue max-w-none prose-p:text-slate-600 prose-p:leading-relaxed prose-a:text-blue-600 hover:prose-a:text-blue-700">
            {children}
          </div>
        </div>
      </div>
      <hr className="border-slate-100 mt-10" />
    </div>
  );
}
