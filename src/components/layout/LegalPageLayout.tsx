import React from 'react';

interface Section {
  id: string;
  title: string;
}

interface LegalPageLayoutProps {
  title: string;
  lastUpdated: string;
  sections: Section[];
  children: React.ReactNode;
}

export function LegalPageLayout({ title, lastUpdated, sections, children }: LegalPageLayoutProps) {
  return (
    <div className="bg-white min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-6 max-w-[1100px]">
        {/* Header */}
        <div className="mb-12 border-b border-slate-200 pb-8">
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">{title}</h1>
          <p className="text-sm font-medium text-slate-500 uppercase tracking-widest">
            Last Updated: {lastUpdated}
          </p>
        </div>

        {/* Layout */}
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* TOC Sidebar */}
          {sections.length > 0 && (
            <aside className="hidden lg:block w-72 flex-shrink-0 sticky top-32">
              <nav className="border-l-2 border-slate-100 pl-5">
                <p className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-5">Table of Contents</p>
                <ul className="space-y-3 max-h-[70vh] overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-slate-200">
                  {sections.map((sec) => (
                    <li key={sec.id}>
                      <a href={`#${sec.id}`} className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors block leading-tight">
                        {sec.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
          )}

          {/* Content */}
          <div className="flex-1 w-full max-w-[900px] print:max-w-full">
            <div className="prose prose-slate prose-blue max-w-none 
              prose-headings:font-bold prose-headings:text-slate-900 prose-headings:scroll-mt-32
              prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-4 prose-h2:border-b prose-h2:border-slate-100 prose-h2:pb-2
              prose-h3:text-lg prose-h3:mt-8 prose-h3:mb-3
              prose-p:text-slate-600 prose-p:leading-relaxed prose-p:mb-5
              prose-li:text-slate-600 prose-li:my-1
              prose-ul:my-4 prose-ol:my-4
              prose-strong:text-slate-800
              prose-a:text-blue-600 hover:prose-a:text-blue-700
              print:prose-p:text-black print:prose-headings:text-black">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
