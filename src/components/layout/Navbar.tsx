"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight, ChevronDown, Smartphone, Zap, Monitor, CreditCard, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/Logo";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Commission", href: "/commission" },
  { name: "Contact", href: "/contact" },
];

const SERVICES = [
  { name: "Mobile Recharge", href: "/services/mobile-recharge", icon: Smartphone },
  { name: "DTH Recharge", href: "/services/dth-recharge", icon: Monitor },
  { name: "Electricity Bills", href: "/services/electricity-bills", icon: Zap },
  { name: "Gift Cards", href: "/services/gift-cards", icon: CreditCard },
  { name: "Wallet", href: "/services/wallet", icon: Wallet },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-out border-b flex items-center h-[72px] ${
        scrolled 
          ? "bg-white/90 backdrop-blur-xl border-slate-200/50 shadow-md" 
          : pathname === "/"
          ? "bg-white border-slate-200/50 shadow-sm md:bg-white/85 md:backdrop-blur-xl md:border-slate-200/50 md:shadow-sm"
          : "bg-white/85 backdrop-blur-xl border-slate-200/50 shadow-sm"
      }`}
    >
      <div className="w-full max-w-7xl mx-auto px-4 md:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-3 items-center">
        {/* Left: Logo */}
        <div className="flex justify-start">
          <Link href="/" className="group">
            <Logo 
              variant="header" 
              textClassName="text-slate-900" 
              className="group-hover:opacity-90 transition-opacity" 
            />
          </Link>
        </div>

        {/* Center: Desktop Nav */}
        <div className="hidden lg:flex justify-center items-center gap-8 xl:gap-10 h-full">
          <Link href="/" className={`text-sm font-semibold transition-colors hover:scale-105 ${pathname === "/" ? "text-blue-600" : "text-slate-600 hover:text-primary"}`}>Home</Link>
          
          <div 
            className="relative h-full flex items-center group cursor-pointer"
            onMouseEnter={() => setServicesDropdownOpen(true)}
            onMouseLeave={() => setServicesDropdownOpen(false)}
          >
            <Link href="/services" className={`flex items-center gap-1 text-sm font-semibold transition-colors hover:scale-105 ${pathname.startsWith("/services") ? "text-blue-600" : "text-slate-600 hover:text-primary"}`}>
              Services
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${servicesDropdownOpen ? "rotate-180" : ""}`} />
            </Link>
            
            <AnimatePresence>
              {servicesDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-[60px] left-1/2 -translate-x-1/2 w-[240px] bg-white rounded-2xl shadow-xl border border-slate-100 p-2 z-50 overflow-hidden"
                >
                  <div className="flex flex-col">
                    {SERVICES.map((service) => (
                      <Link
                        key={service.name}
                        href={service.href}
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors group/item"
                      >
                        <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 group-hover/item:bg-blue-600 group-hover/item:text-white transition-colors">
                          <service.icon className="w-4 h-4" />
                        </div>
                        <span className="text-sm font-semibold text-slate-700 group-hover/item:text-slate-900">{service.name}</span>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link href="/commission" className={`text-sm font-semibold transition-colors hover:scale-105 ${pathname === "/commission" ? "text-blue-600" : "text-slate-600 hover:text-primary"}`}>Commission</Link>
          <Link href="/about" className={`text-sm font-semibold transition-colors hover:scale-105 ${pathname === "/about" ? "text-blue-600" : "text-slate-600 hover:text-primary"}`}>About</Link>
          <Link href="/contact" className={`text-sm font-semibold transition-colors hover:scale-105 ${pathname === "/contact" ? "text-blue-600" : "text-slate-600 hover:text-primary"}`}>Contact</Link>
        </div>

        {/* Right: Action Buttons */}
        <div className="hidden lg:flex justify-end items-center gap-4">
          <Link href="/download-app">
            <Button
              variant="outline"
              className="font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-50 border-slate-200 rounded-full px-5 h-10 transition-colors"
            >
              Download App
            </Button>
          </Link>
          <Link href="/become-partner" className="relative group">
            <div className="absolute inset-0 bg-primary/40 rounded-full blur-md group-hover:blur-lg transition-all duration-300 opacity-70 group-hover:opacity-100" />
            <Button className="relative rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white shadow-lg px-6 h-10 gap-2 border border-white/20 transition-all duration-300 hover:-translate-y-0.5 overflow-hidden">
              <span className="relative z-10 font-bold">Become Partner</span>
              <ChevronRight className="relative z-10 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="lg:hidden flex justify-end">
          <button
            className="w-11 h-11 flex items-center justify-center rounded-full transition-colors text-slate-800 hover:bg-slate-100 focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-20 left-4 right-4 bg-white/95 backdrop-blur-xl border border-slate-200 shadow-2xl rounded-2xl overflow-hidden lg:hidden"
          >
            <div className="p-6 flex flex-col gap-4 max-h-[80vh] overflow-y-auto">
              <Link href="/" className="text-base font-semibold text-slate-800 py-3 border-b border-slate-100" onClick={() => setMobileMenuOpen(false)}>Home</Link>
              
              <div className="py-3 border-b border-slate-100">
                <p className="text-base font-semibold text-slate-800 mb-2">Services</p>
                <div className="pl-4 flex flex-col gap-2">
                  {SERVICES.map((service) => (
                    <Link key={service.name} href={service.href} className="text-sm font-medium text-slate-600 py-1" onClick={() => setMobileMenuOpen(false)}>
                      {service.name}
                    </Link>
                  ))}
                </div>
              </div>
              
              <Link href="/commission" className="text-base font-semibold text-slate-800 py-3 border-b border-slate-100" onClick={() => setMobileMenuOpen(false)}>Commission</Link>
              <Link href="/about" className="text-base font-semibold text-slate-800 py-3 border-b border-slate-100" onClick={() => setMobileMenuOpen(false)}>About</Link>
              <Link href="/contact" className="text-base font-semibold text-slate-800 py-3 border-b border-slate-100" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
              
              <div className="flex flex-col gap-3 mt-4">
                <Link href="/download-app" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full justify-center h-12 rounded-xl text-slate-700 font-semibold border-slate-200">
                    Download App
                  </Button>
                </Link>
                <Link href="/become-partner" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full justify-center h-12 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold shadow-lg shadow-blue-500/30">
                    Become Partner
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
