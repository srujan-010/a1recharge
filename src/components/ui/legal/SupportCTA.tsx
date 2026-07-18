import React from 'react';
import { Mail, Phone, MessageCircle } from 'lucide-react';

export function SupportCTA() {
  return (
    <div className="mt-16 md:mt-24 bg-slate-900 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500 rounded-full blur-[80px] opacity-20 pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-cyan-500 rounded-full blur-[80px] opacity-20 pointer-events-none" />
      
      <div className="relative z-10">
        <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-4 tracking-tight">Still have questions?</h3>
        <p className="text-slate-400 mb-8 max-w-md mx-auto text-sm md:text-base">
          Our support team is always ready to help you with any queries regarding our policies or services.
        </p>
        <div className="flex flex-wrap justify-center gap-3 md:gap-4">
          <a href="mailto:vasavitechsolutions06@gmail.com" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/5 text-white px-5 md:px-6 py-3 rounded-full text-sm font-bold transition-all hover:scale-105 active:scale-95">
            <Mail className="w-4 h-4" /> Email Us
          </a>
          <a href="tel:+919975600499" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/5 text-white px-5 md:px-6 py-3 rounded-full text-sm font-bold transition-all hover:scale-105 active:scale-95">
            <Phone className="w-4 h-4" /> Call Us
          </a>
          <a href="https://wa.me/919975600499" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-5 md:px-6 py-3 rounded-full text-sm font-bold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-[#25D366]/20">
            <MessageCircle className="w-4 h-4" /> WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
