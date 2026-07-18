"use client";

import React, { useState } from 'react';
import { ChevronDown, Clock, Calendar, ShieldCheck, Tag } from 'lucide-react';

interface Section {
  id: string;
  title: string;
}

interface PremiumLegalLayoutProps {
  icon: string;
  title: string;
  description: string;
  lastUpdated: string;
  version: string;
  readingTime: string;
  sections: Section[];
  children: React.ReactNode;
}

export function PremiumLegalLayout({
  icon, title, description, lastUpdated, version, readingTime, sections, children
}: PremiumLegalLayoutProps) {
  const [isMobileTocOpen, setIsMobileTocOpen] = useState(false);

  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-24 font-sans">
      {/* Hero Section */}
      <div className="bg-white border-b border-slate-200 py-16">
        <div className="container mx-auto px-4 md:px-6 max-w-[1100px]">
          <div className="flex items-center gap-4 mb-6">
            <span className="text-4xl">{icon}</span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">{title}</h1>
          </div>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl leading-relaxed mb-12">
            {description}
          </p>

          {/* Summary Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-slate-50 p-4 md:p-5 rounded-2xl border border-slate-100 flex flex-col gap-1.5 shadow-sm">
              <span className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5"/> Applies To</span>
              <span className="text-sm md:text-base font-semibold text-slate-900">Website, App, Partners</span>
            </div>
            <div className="bg-slate-50 p-4 md:p-5 rounded-2xl border border-slate-100 flex flex-col gap-1.5 shadow-sm">
              <span className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5"/> Effective Date</span>
              <span className="text-sm md:text-base font-semibold text-slate-900">{lastUpdated}</span>
            </div>
            <div className="bg-slate-50 p-4 md:p-5 rounded-2xl border border-slate-100 flex flex-col gap-1.5 shadow-sm">
              <span className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5"><Tag className="w-3.5 h-3.5"/> Version</span>
              <span className="text-sm md:text-base font-semibold text-slate-900">{version}</span>
            </div>
            <div className="bg-slate-50 p-4 md:p-5 rounded-2xl border border-slate-100 flex flex-col gap-1.5 shadow-sm">
              <span className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5"><Clock className="w-3.5 h-3.5"/> Reading Time</span>
              <span className="text-sm md:text-base font-semibold text-slate-900">{readingTime}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="container mx-auto px-4 md:px-6 max-w-[1100px] mt-10 md:mt-16 flex flex-col lg:flex-row gap-12 items-start">
        
        {/* Mobile TOC Accordion */}
        <div className="w-full lg:hidden bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
          <button 
            onClick={() => setIsMobileTocOpen(!isMobileTocOpen)}
            className="w-full flex items-center justify-between p-5 font-bold text-slate-900"
          >
            Table of Contents
            <ChevronDown className={`w-5 h-5 text-slate-500 transition-transform ${isMobileTocOpen ? 'rotate-180' : ''}`} />
          </button>
          {isMobileTocOpen && (
            <div className="border-t border-slate-100 p-5 bg-slate-50">
              <ul className="space-y-4">
                {sections.map(sec => (
                  <li key={sec.id}>
                    <a onClick={() => setIsMobileTocOpen(false)} href={`#${sec.id}`} className="text-sm font-medium text-slate-600 hover:text-blue-600 block">
                      {sec.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Desktop TOC */}
        <aside className="hidden lg:block w-64 flex-shrink-0 sticky top-32">
          <nav>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">On this page</p>
            <ul className="space-y-3.5 border-l-2 border-slate-200 pl-4">
              {sections.map(sec => (
                <li key={sec.id}>
                  <a href={`#${sec.id}`} className="text-[13px] font-medium text-slate-500 hover:text-blue-600 hover:border-blue-600 -ml-[18px] pl-[18px] border-l-2 border-transparent transition-colors block leading-tight">
                    {sec.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Document Content */}
        <div className="flex-1 w-full max-w-[760px] bg-white p-6 md:p-12 lg:p-16 rounded-3xl border border-slate-200 shadow-sm">
          {children}
        </div>
        
      </div>
    </div>
  );
}
