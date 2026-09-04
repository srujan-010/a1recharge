"use client";

import { ChevronDown } from "lucide-react";
import { FadeIn } from "@/components/animations/Motion";
import { Logo } from "@/components/ui/Logo";
import Link from "next/link";

const Facebook = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>;
const Twitter = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>;
const Instagram = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>;
const Linkedin = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>;

export function Footer() {
  return (
    <footer className="bg-slate-50 pt-8 md:pt-20 pb-6 md:pb-10 border-t border-slate-200">
      <div className="container mx-auto px-4 md:px-6 max-w-[1200px]">
        <FadeIn className="grid grid-cols-1 lg:grid-cols-4 gap-8 md:gap-10 mb-8 md:mb-16">
          
          {/* Logo Column */}
          <div>
            <Link href="/" className="inline-block mb-4 md:mb-6">
              <Logo variant="primary" />
            </Link>
            <p className="text-slate-500 mb-6 leading-relaxed text-xs md:text-base max-w-sm">
              The modern multi-recharge platform built for growth. Empowering our early partners with transparent commissions, instant processing, and dedicated support.
            </p>
            <div className="flex gap-3 md:gap-4">
              <a href="#" className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white transition-colors">
                <Facebook />
              </a>
              <a href="#" className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white transition-colors">
                <Twitter />
              </a>
              <a href="#" className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white transition-colors">
                <Instagram />
              </a>
              <a href="#" className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white transition-colors">
                <Linkedin />
              </a>
            </div>
          </div>
          
          {/* Links Columns container */}
          <div className="lg:col-span-3">
            {/* Desktop Links */}
            <div className="hidden md:grid grid-cols-3 gap-8">
              <div>
                <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-sm">Company</h4>
                <ul className="space-y-4">
                  {[
                    { name: 'Home', href: '/' },
                    { name: 'About', href: '/about' },
                    { name: 'Services', href: '/services' },
                    { name: 'Commission', href: '/commission' },
                    { name: 'Contact', href: '/contact' },
                  ].map((link) => (
                    <li key={link.name}>
                      <Link href={link.href} className="text-sm text-slate-500 hover:text-primary transition-colors">{link.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-sm">Support</h4>
                <ul className="space-y-4">
                  {[
                    { name: 'Download App', href: '/download-app' },
                    { name: 'Become Partner', href: '/become-partner' },
                  ].map((link) => (
                    <li key={link.name}>
                      <Link href={link.href} className="text-sm text-slate-500 hover:text-primary transition-colors">{link.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-sm">Legal</h4>
                <ul className="space-y-4">
                  {[
                    { name: 'Terms & Conditions', href: '/terms-and-conditions' },
                    { name: 'Privacy Policy', href: '/privacy-policy' },
                    { name: 'Refund Policy', href: '/refund-policy' },
                    { name: 'Delete Account', href: '/delete-account' },
                  ].map((link) => (
                    <li key={link.name}>
                      <Link href={link.href} className="text-sm text-slate-500 hover:text-primary transition-colors">{link.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Mobile Accordion Links */}
            <div className="md:hidden mt-2 border-t border-slate-200">
              <details className="group border-b border-slate-200 py-3">
                <summary className="flex justify-between items-center font-bold text-slate-900 text-sm cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  Company
                  <ChevronDown className="w-4 h-4 text-slate-500 group-open:rotate-180 transition-transform" />
                </summary>
                <ul className="pt-3 pb-1 space-y-3">
                  {[
                    { name: 'Home', href: '/' },
                    { name: 'About', href: '/about' },
                    { name: 'Services', href: '/services' },
                    { name: 'Commission', href: '/commission' },
                    { name: 'Contact', href: '/contact' },
                  ].map((link) => (
                    <li key={link.name}>
                      <Link href={link.href} className="text-[13px] text-slate-500 hover:text-primary transition-colors block">{link.name}</Link>
                    </li>
                  ))}
                </ul>
              </details>
              <details className="group border-b border-slate-200 py-3">
                <summary className="flex justify-between items-center font-bold text-slate-900 text-sm cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  Support
                  <ChevronDown className="w-4 h-4 text-slate-500 group-open:rotate-180 transition-transform" />
                </summary>
                <ul className="pt-3 pb-1 space-y-3">
                  {[
                    { name: 'Download App', href: '/download-app' },
                    { name: 'Become Partner', href: '/become-partner' },
                  ].map((link) => (
                    <li key={link.name}>
                      <Link href={link.href} className="text-[13px] text-slate-500 hover:text-primary transition-colors block">{link.name}</Link>
                    </li>
                  ))}
                </ul>
              </details>
              <details className="group border-b border-slate-200 py-3">
                <summary className="flex justify-between items-center font-bold text-slate-900 text-sm cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  Legal
                  <ChevronDown className="w-4 h-4 text-slate-500 group-open:rotate-180 transition-transform" />
                </summary>
                <ul className="pt-3 pb-1 space-y-3">
                  {[
                    { name: 'Terms & Conditions', href: '/terms-and-conditions' },
                    { name: 'Privacy Policy', href: '/privacy-policy' },
                    { name: 'Refund Policy', href: '/refund-policy' },
                    { name: 'Delete Account', href: '/delete-account' },
                  ].map((link) => (
                    <li key={link.name}>
                      <Link href={link.href} className="text-[13px] text-slate-500 hover:text-primary transition-colors block">{link.name}</Link>
                    </li>
                  ))}
                </ul>
              </details>
            </div>
          </div>
          
        </FadeIn>
        
        <div className="pt-6 md:pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-slate-500 text-xs md:text-sm">
            &copy; 2026 A1Recharge. All Rights Reserved.
          </p>
          <div className="text-[11px] md:text-sm font-medium text-slate-600 bg-slate-100 px-4 py-2 rounded-full border border-slate-200">
            Powered by <span className="font-bold text-primary">Vasavi Tech Solutions</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
