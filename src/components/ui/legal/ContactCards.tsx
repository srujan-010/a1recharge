import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

export function ContactCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 my-8">
      <div className="p-4 md:p-6 rounded-2xl border border-slate-200 bg-white shadow-sm flex items-center md:flex-col md:items-start gap-4 overflow-hidden">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
          <Mail className="w-4 h-4 md:w-5 md:h-5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] md:text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-0.5 md:mb-1.5">Email</p>
          <a href="mailto:vasavitechsolutions06@gmail.com" className="text-[13px] md:text-sm font-semibold text-slate-900 hover:text-blue-600 transition-colors block truncate w-full" title="vasavitechsolutions06@gmail.com">vasavitechsolutions06@gmail.com</a>
        </div>
      </div>
      
      <div className="p-4 md:p-6 rounded-2xl border border-slate-200 bg-white shadow-sm flex items-center md:flex-col md:items-start gap-4 overflow-hidden">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
          <Phone className="w-4 h-4 md:w-5 md:h-5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] md:text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-0.5 md:mb-1.5">Phone</p>
          <a href="tel:+919975600499" className="text-[13px] md:text-sm font-semibold text-slate-900 hover:text-blue-600 transition-colors block truncate w-full">9975600499</a>
        </div>
      </div>
      
      <div className="p-4 md:p-6 rounded-2xl border border-slate-200 bg-white shadow-sm flex items-center md:flex-col md:items-start gap-4 overflow-hidden">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
          <MapPin className="w-4 h-4 md:w-5 md:h-5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] md:text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-0.5 md:mb-1.5">Address</p>
          <p className="text-[13px] md:text-sm font-medium text-slate-600 leading-snug md:leading-relaxed truncate md:whitespace-normal md:overflow-visible">Ankisa, sironcha, gadchiroli</p>
        </div>
      </div>
    </div>
  );
}
