"use client";

import { motion } from "framer-motion";
import { 
  ChevronRight, 
  Smartphone, 
  Tv, 
  Zap, 
  Wifi, 
  Car, 
  Gift, 
  Wallet, 
  Percent, 
  ShieldCheck, 
  CheckCircle2, 
  Headphones, 
  Download, 
  Lock,
  TrendingUp,
  Flame,
  CreditCard,
  Bell,
  Search,
  QrCode,
  Home,
  FileText,
  BarChart3,
  HelpCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { StaggerContainer, StaggerItem } from "@/components/animations/Motion";
import { useState, useEffect } from "react";

export function Hero() {
  // Desktop Simulator States
  const [activeService, setActiveService] = useState<'jio' | 'airtel' | 'dth' | 'electricity'>('jio');
  const [amount, setAmount] = useState<number>(299);

  // Live Ledger States
  const [ledger, setLedger] = useState([
    { id: "TXN40182", service: "Airtel Prepaid", amount: 299, commission: "₹7.48", time: "Just now" },
    { id: "TXN40181", service: "Jio Prepaid", amount: 666, commission: "₹19.98", time: "2 min ago" },
    { id: "TXN40180", service: "Dish TV DTH", amount: 450, commission: "₹17.10", time: "5 min ago" },
    { id: "TXN40179", service: "Electricity (BBPS)", amount: 1250, commission: "₹12.00", time: "8 min ago" },
  ]);

  useEffect(() => {
    const services = [
      { name: "Jio Prepaid", commissionRate: 0.03, isFlat: false },
      { name: "Airtel Prepaid", commissionRate: 0.025, isFlat: false },
      { name: "Dish TV DTH", commissionRate: 0.038, isFlat: false },
      { name: "Electricity (BBPS)", commissionRate: 12.0, isFlat: true },
      { name: "Vi Prepaid", commissionRate: 0.032, isFlat: false },
    ];
    
    const interval = setInterval(() => {
      const randomService = services[Math.floor(Math.random() * services.length)];
      const randomAmount = randomService.isFlat 
        ? Math.floor(Math.random() * 1500) + 500
        : Math.floor(Math.random() * 800) + 100;
        
      const commVal = randomService.isFlat
        ? randomService.commissionRate
        : randomAmount * randomService.commissionRate;
        
      const newTx = {
        id: `TXN${Math.floor(Math.random() * 90000) + 10000}`,
        service: randomService.name,
        amount: randomAmount,
        commission: `₹${commVal.toFixed(2)}`,
        time: "Just now",
      };

      setLedger((prev) => {
        const updated = prev.map((item, idx) => ({
          ...item,
          time: idx === 0 ? "1 min ago" : `${idx * 2 + 1} min ago`,
        }));
        return [newTx, ...updated.slice(0, 3)];
      });
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  // Simulator Commission calculation
  let commission = 0;
  let commissionRateText = "";
  if (activeService === 'jio') {
    commission = amount * 0.03;
    commissionRateText = "3.0% B2B Margin";
  } else if (activeService === 'airtel') {
    commission = amount * 0.025;
    commissionRateText = "2.5% B2B Margin";
  } else if (activeService === 'dth') {
    commission = amount * 0.038;
    commissionRateText = "3.8% DTH Margin";
  } else {
    commission = 12.00;
    commissionRateText = "Flat ₹12.00 BBPS Payout";
  }
  const netCost = amount - commission;

  return (
    <>
      {/* Mobile Hero - Viewport < 768px (Redesigned for curved bottom & emerging phone) */}
      <div className="md:hidden">
        <section className="relative w-full bg-[#0B132B] pt-24 pb-0 overflow-hidden z-10 flex flex-col items-center">
          
          {/* Subtle radial glows */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/15 rounded-full blur-3xl z-0 pointer-events-none" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-blue-600/20 rounded-full blur-[80px] z-0 pointer-events-none" />

          {/* Text Content Block */}
          <div className="container mx-auto px-6 relative z-10 text-center flex flex-col items-center">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-blue-200 text-[10px] font-bold uppercase tracking-wider mb-4">
              Now Onboarding Founding Partners
            </div>
            
            {/* Heading */}
            <h1 className="text-3xl font-black text-white leading-[1.2] mb-3 tracking-tight font-display">
              Lock In Your Lifetime <br />
              Commission Margin
            </h1>
            
            {/* Copy */}
            <p className="text-xs text-slate-300 max-w-[280px] leading-relaxed mb-6 font-sans">
              Be among the first 100 retailers to join our pre-launch billing engine. Secure early-bird commission rates forever.
            </p>

            {/* CTAs */}
            <div className="w-full flex flex-col items-center gap-3 max-w-[250px] mb-8">
              <Button size="lg" className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold h-11 shadow-sm transition-all duration-200 uppercase tracking-wider text-[10.5px] border border-blue-600">
                Apply for Founding Access
              </Button>
              
              <a href="#download" className="text-[10.5px] font-bold text-slate-300 hover:text-white flex items-center gap-0.5 py-1 transition-colors">
                View Pre-Launch Commissions
                <ChevronRight className="w-3 h-3" />
              </a>
            </div>

          </div>

          {/* Visual Container with SVG Curve at the bottom */}
          <div className="relative w-full flex justify-center items-end mt-4">
            
            {/* White bottom curve transitioning to next section */}
            <svg className="absolute bottom-0 left-0 w-full h-16 text-white fill-current z-10" viewBox="0 0 1440 100" preserveAspectRatio="none">
              <path d="M0,80 Q720,20 1440,80 L1440,100 L0,100 Z" />
            </svg>

            {/* Phone Mockup physically breaking through the curve (z-20) */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative w-[230px] h-[320px] bg-slate-950 rounded-t-[2.5rem] shadow-[0_-5px_25px_rgba(0,0,0,0.15),0_15px_35px_rgba(0,0,0,0.25)] border-[6px] border-slate-900 border-b-0 overflow-hidden z-20 bottom-[-10px]"
            >
              {/* Notch */}
              <div className="absolute top-0 inset-x-0 h-4 bg-slate-900 w-28 mx-auto rounded-b-lg z-50 flex items-center justify-center">
                <div className="w-8 h-1 bg-slate-800 rounded-full" />
              </div>

              {/* App Screen (Brand navy color scheme) */}
              <div className="w-full h-full bg-[#0B132B] flex flex-col pt-5 text-white">
                {/* Header */}
                <div className="px-3.5 py-2.5 flex items-center justify-between border-b border-white/5 bg-[#0B132B]">
                  <div className="flex items-center gap-1.5">
                    <div className="w-5 h-5 rounded bg-blue-600 flex items-center justify-center text-white text-[9px] font-black">
                      A1
                    </div>
                    <span className="text-[10px] font-extrabold tracking-tight">A1 Recharge</span>
                  </div>
                  <span className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center text-[8px] font-bold">SU</span>
                </div>

                {/* Content */}
                <div className="flex-1 p-3 space-y-3 overflow-y-auto">
                  {/* Balance card */}
                  <div className="bg-white/5 border border-white/10 p-2.5 rounded-xl flex items-center justify-between">
                    <div>
                      <span className="text-[7px] text-slate-400 uppercase tracking-wider block leading-none">Wallet Balance</span>
                      <span className="text-xs font-black mt-1 block">₹14,580.00</span>
                    </div>
                    <span className="text-[8px] bg-emerald-500/20 text-emerald-400 font-extrabold px-1.5 py-0.5 rounded">Active</span>
                  </div>

                  {/* Services Grid (Mobile, DTH, Electric, FASTag) */}
                  <div className="space-y-2">
                    <span className="text-[7.5px] font-bold text-slate-400 uppercase tracking-wider block">Quick Services</span>
                    <div className="grid grid-cols-4 gap-2">
                      {[
                        { icon: Smartphone, label: "Mobile" },
                        { icon: Tv, label: "DTH" },
                        { icon: Zap, label: "Electric" },
                        { icon: Car, label: "FASTag" },
                      ].map((svc, i) => (
                        <div key={i} className="flex flex-col items-center">
                          <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center mb-1">
                            <svc.icon className="w-4 h-4 text-blue-400" />
                          </div>
                          <span className="text-[7.5px] font-bold text-slate-300">{svc.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recent success list */}
                  <div className="space-y-1.5">
                    <span className="text-[7.5px] font-bold text-slate-400 uppercase tracking-wider block">Live Payouts</span>
                    <div className="bg-white/5 border border-white/10 p-2 rounded-lg flex items-center justify-between text-[8.5px]">
                      <div className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        <span className="font-bold">Jio Recharge</span>
                      </div>
                      <span className="font-extrabold text-emerald-400">+₹8.97 Comm</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </section>
      </div>

      {/* Tablet Hero - Viewports >= 768px and < 1280px (Touched layout nothing, updated copy/no-gradient only) */}
      <div className="hidden md:block xl:hidden">
        <section className="relative w-full overflow-hidden bg-gradient-to-b from-blue-50/40 via-white to-white border-b border-slate-100 flex items-center min-h-[85vh] lg:min-h-0 lg:h-[75vh] py-16 lg:py-0">
          {/* Background patterns */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-[45%] h-[60%] bg-gradient-to-bl from-blue-100/20 to-cyan-50/10 rounded-full blur-[80px]" />
            <div className="absolute top-[20%] left-[5%] w-[30%] h-[40%] bg-blue-50/10 rounded-full blur-[60px]" />
            <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.25]" />
          </div>

          <div className="container mx-auto max-w-7xl px-4 md:px-6 relative z-10 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              
              {/* Left Column (Content) */}
              <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
                <StaggerContainer>
                  <StaggerItem>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100/50 text-blue-700 text-xs font-semibold mb-6">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
                      Now Onboarding Founding Partners
                    </div>
                  </StaggerItem>
                  
                  <StaggerItem>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15] mb-6">
                      Lock In Your Lifetime <br className="hidden md:inline" />
                      Commission Margin
                    </h1>
                  </StaggerItem>

                  <StaggerItem>
                    <p className="text-base sm:text-lg text-slate-600 max-w-[580px] leading-relaxed mb-8">
                      Be among the first 100 retailers to join our pre-launch billing engine. Lock in early-bird commission rates forever and directly influence our product roadmap.
                    </p>
                  </StaggerItem>

                  <StaggerItem className="w-full flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mb-10">
                    <Button size="lg" className="w-full sm:w-auto rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold h-14 px-8 shadow-md shadow-blue-600/10 transition-all duration-200">
                      Apply for Founding Access
                      <ChevronRight className="ml-2 w-5 h-5" />
                    </Button>
                    <Button variant="outline" size="lg" className="w-full sm:w-auto rounded-xl h-14 px-8 border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold transition-all duration-200">
                      View Pre-Launch Commissions
                    </Button>
                  </StaggerItem>

                  {/* Compact Trust Strip */}
                  <StaggerItem>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-4 gap-x-6 pt-6 border-t border-slate-100 max-w-[620px] w-full text-left">
                      <div className="flex items-center gap-2.5">
                        <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0" />
                        <div>
                          <p className="text-xs font-bold text-slate-800 leading-none">RBI-Compliant</p>
                          <p className="text-[10px] text-slate-500 font-medium mt-1">BBPS Processing</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <TrendingUp className="w-5 h-5 text-blue-600 shrink-0" />
                        <div>
                          <p className="text-xs font-bold text-slate-800 leading-none">Locked Margins</p>
                          <p className="text-[10px] text-slate-500 font-medium mt-1">Founding Member Rates</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Lock className="w-5 h-5 text-blue-600 shrink-0" />
                        <div>
                          <p className="text-xs font-bold text-slate-800 leading-none">Zero Setup Fee</p>
                          <p className="text-[10px] text-slate-500 font-medium mt-1">Pre-Launch Benefit</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Headphones className="w-5 h-5 text-blue-600 shrink-0" />
                        <div>
                          <p className="text-xs font-bold text-slate-800 leading-none">Direct Support</p>
                          <p className="text-[10px] text-slate-500 font-medium mt-1">WhatsApp Dev Desk</p>
                        </div>
                      </div>
                    </div>
                  </StaggerItem>
                </StaggerContainer>
              </div>
              
              {/* Right Column (Phone Mockup) */}
              <div className="lg:col-span-5 relative w-full flex justify-center items-center h-[520px] md:h-[580px] lg:h-full">
                {/* Background Soft Glows */}
                <div className="absolute w-[300px] h-[300px] bg-blue-500/10 rounded-full blur-[80px] pointer-events-none" />
                
                {/* Phone Container */}
                <motion.div
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="relative w-[300px] sm:w-[320px] h-[480px] sm:h-[520px] bg-slate-950 rounded-[40px] shadow-[0_25px_60px_-15px_rgba(15,23,42,0.12)] border-[8px] border-slate-900 overflow-hidden flex flex-col"
                >
                  {/* Notch */}
                  <div className="absolute top-0 inset-x-0 h-5 bg-slate-900 w-32 mx-auto rounded-b-xl z-50 flex items-center justify-center">
                    <div className="w-10 h-1 bg-slate-800 rounded-full" />
                  </div>

                  {/* App Screen */}
                  <div className="flex-1 bg-slate-50 flex flex-col pt-6 overflow-hidden">
                    {/* App Header */}
                    <div className="bg-white px-4 py-3 flex items-center justify-between border-b border-slate-100">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-lg bg-blue-600 flex items-center justify-center text-white text-xs font-black">
                          A1
                        </div>
                        <span className="text-xs font-extrabold text-slate-800 tracking-tight">A1 Recharge</span>
                      </div>
                      <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 text-[10px] font-bold">
                        SU
                      </div>
                    </div>

                    {/* Main Content Area */}
                    <div className="flex-1 overflow-y-auto px-3.5 py-4 space-y-4">
                      
                      {/* Quick Cards Grid (Wallet & Commission) */}
                      <div className="grid grid-cols-2 gap-2">
                        <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                            <Wallet className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-[8px] text-slate-500 font-medium leading-none">Wallet</p>
                            <p className="text-xs font-bold text-slate-800 mt-0.5">₹14,580.00</p>
                          </div>
                        </div>
                        <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center text-green-600">
                            <TrendingUp className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-[8px] text-slate-500 font-medium leading-none">Earnings</p>
                            <p className="text-xs font-bold text-slate-800 mt-0.5">₹1,245.50</p>
                          </div>
                        </div>
                      </div>

                      {/* Recharge & Utility Services */}
                      <div className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-sm">
                        <p className="text-[10px] font-bold text-slate-800 mb-3 tracking-wide uppercase">Recharge & Utilities</p>
                        <div className="grid grid-cols-3 gap-3">
                          {[
                            { icon: Smartphone, label: "Mobile", bg: "bg-blue-50 text-blue-600" },
                            { icon: Tv, label: "DTH", bg: "bg-purple-50 text-purple-600" },
                            { icon: Zap, label: "Electricity", bg: "bg-yellow-50 text-yellow-600" },
                            { icon: Wifi, label: "Broadband", bg: "bg-cyan-50 text-cyan-600" },
                            { icon: Car, label: "FASTag", bg: "bg-orange-50 text-orange-600" },
                            { icon: Gift, label: "Gift Cards", bg: "bg-rose-50 text-rose-600" },
                          ].map((svc, i) => (
                            <div key={i} className="flex flex-col items-center text-center">
                              <div className={`w-10 h-10 rounded-xl ${svc.bg} flex items-center justify-center mb-1.5 transition-transform active:scale-95`}>
                                <svc.icon className="w-5 h-5" />
                              </div>
                              <span className="text-[9px] font-semibold text-slate-700 leading-tight">{svc.label}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Recent Recharges */}
                      <div className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-sm">
                        <div className="flex justify-between items-center mb-3">
                          <p className="text-[10px] font-bold text-slate-800 tracking-wide uppercase">Recent Success</p>
                          <span className="text-[9px] text-blue-600 font-bold">View History</span>
                        </div>
                        <div className="space-y-3">
                          {[
                            { name: "Jio Prepaid", details: "9876543210 • 1.5GB/day", amount: "₹299", time: "2 min ago" },
                            { name: "Tata Play DTH", details: "ID: 403810294 • Monthly Pack", amount: "₹350", time: "10 min ago" },
                            { name: "Airtel Prepaid", details: "9012345678 • Talktime + 1GB", amount: "₹199", time: "25 min ago" },
                          ].map((rec, i) => (
                            <div key={i} className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100">
                                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                                </div>
                                <div>
                                  <p className="text-[10px] font-bold text-slate-800 leading-tight">{rec.name}</p>
                                  <p className="text-[8px] text-slate-500 font-medium mt-0.5 leading-none">{rec.details}</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="text-[10px] font-bold text-slate-800 leading-none">{rec.amount}</p>
                                <p className="text-[7px] text-slate-400 font-semibold mt-0.5">{rec.time}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>
                </motion.div>

                {/* Overlapping Floating Badges (Only 2) */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-[20%] -left-6 sm:-left-8 bg-white/95 border border-slate-100 p-3 rounded-xl shadow-lg z-30 flex items-center gap-2 max-w-[170px]"
                >
                  <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center text-green-600">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[9px] font-bold text-slate-800 leading-tight">RBI-Compliant</p>
                    <p className="text-[8px] text-slate-500 font-medium">BBPS Processing</p>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute bottom-[20%] -right-4 sm:-right-6 bg-white/95 border border-[#1E40AF]/10 p-3 rounded-xl shadow-lg z-30 flex items-center gap-2 max-w-[170px]"
                >
                  <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                    <Percent className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[9px] font-bold text-slate-800 leading-tight">Pre-Launch Rates</p>
                    <p className="text-[8px] text-slate-500 font-medium">Locked margins forever</p>
                  </div>
                </motion.div>

              </div>
              
            </div>
          </div>
        </section>
      </div>

      {/* Premium Desktop Hero - Viewports >= 1280px (xl Breakpoint) */}
      <section className="hidden xl:flex relative w-full h-[78vh] max-h-[820px] bg-[#F8FAFC] border-b border-[#E2E8F0] pt-[72px] items-center overflow-hidden z-10">
        
        {/* Subtle grid lines background */}
        <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1.2px,transparent_1.2px)] [background-size:28px_28px] opacity-[0.25] z-0 pointer-events-none" />
        
        {/* Soft Radial Blue Glow Behind Simulator */}
        <div className="absolute right-[-10%] top-[10%] w-[600px] h-[600px] bg-gradient-to-tr from-blue-600/10 via-indigo-600/8 to-transparent rounded-full blur-[100px] pointer-events-none z-0" />

        <div className="container mx-auto max-w-7xl px-8 relative z-10 grid grid-cols-12 gap-12 items-center">
          
          {/* Left Column (Content) */}
          <div className="col-span-7 text-left flex flex-col items-start pr-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#E2E8F0] border border-[#CBD5E1] text-[#0B132B] text-xs font-bold uppercase tracking-wider mb-6">
              Now Onboarding Founding Partners
            </div>

            <h1 className="text-[52px] xl:text-[58px] font-black font-display text-[#0B132B] leading-[1.1] mb-6 tracking-tight">
              Lock In Your Lifetime <br />
              Commission Margin
            </h1>

            <p className="text-base text-slate-600 max-w-[500px] leading-relaxed mb-10 font-sans">
              Be among the first 100 retailers to join our pre-launch billing engine. Lock in early-bird commission rates forever and directly influence our product roadmap.
            </p>

            <div className="flex items-center gap-8">
              <Button size="lg" className="rounded-lg bg-[#1E40AF] hover:bg-[#152e80] text-white font-bold h-14 px-8 shadow-sm transition-all duration-200 uppercase tracking-wider text-xs border border-[#1E40AF]">
                Apply for Founding Access
              </Button>
              
              <a href="#download" className="text-sm font-bold text-slate-600 hover:text-[#1E40AF] flex items-center gap-1.5 transition-colors group">
                View Pre-Launch Commissions
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right Column (Simulator & Ledger) */}
          <div className="col-span-5 relative flex justify-center items-center">
            {/* The Unified Dashboard Panel */}
            <div className="w-[430px] bg-white border border-[#E2E8F0] rounded-2xl shadow-[0_20px_50px_rgba(15,23,42,0.03)] overflow-hidden flex flex-col z-10">
              
              {/* Simulator Header */}
              <div className="bg-[#0B132B] px-5 py-4 text-white flex justify-between items-center border-b border-[#0B132B]">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Merchant Tools</h3>
                  <h4 className="text-sm font-black tracking-tight mt-0.5">B2B Profit Simulator</h4>
                </div>
                <div className="flex items-center gap-1.5 bg-emerald-950/55 px-2 py-1 rounded border border-emerald-500/30 text-emerald-400 text-[10px] font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Pre-Launch Margins
                </div>
              </div>

              {/* Interactive Area */}
              <div className="p-5 space-y-5 border-b border-[#E2E8F0]">
                {/* Service Selection Tabs */}
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Select Service</label>
                  <div className="grid grid-cols-4 gap-1 bg-slate-50 p-1 rounded-lg border border-[#E2E8F0]">
                    {[
                      { id: "jio", label: "Jio", dot: "bg-blue-600" },
                      { id: "airtel", label: "Airtel", dot: "bg-red-600" },
                      { id: "dth", label: "Dish TV", dot: "bg-purple-600" },
                      { id: "electricity", label: "BBPS Bill", dot: "bg-yellow-600" },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveService(tab.id as any)}
                        className={`py-2 px-1 rounded-md text-[10px] font-bold transition-all flex items-center justify-center gap-1.5 ${
                          activeService === tab.id
                            ? "bg-white text-[#0B132B] shadow-sm border border-[#E2E8F0]"
                            : "text-slate-500 hover:text-[#0B132B] cursor-pointer"
                        }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${tab.dot}`} />
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Amount Slider */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Transaction Amount</label>
                    <span className="text-sm font-black text-[#0B132B] font-mono">₹{amount}</span>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max="1000"
                    step="10"
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#1E40AF] border border-[#E2E8F0]"
                  />
                  <div className="flex justify-between text-[9px] font-bold text-slate-400 mt-1 font-mono">
                    <span>₹100</span>
                    <span>₹500</span>
                    <span>₹1000</span>
                  </div>
                </div>

                {/* Calculation Earnings Card */}
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-4 rounded-xl grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Your Commission</span>
                    <span className="text-lg font-black text-emerald-600 mt-1 block font-mono">
                      +₹{commission.toFixed(2)}
                    </span>
                    <span className="text-[8px] text-slate-500 font-semibold block mt-0.5">
                      {commissionRateText}
                    </span>
                  </div>
                  <div className="border-l border-[#E2E8F0] pl-4">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Net Wallet Cost</span>
                    <span className="text-lg font-black text-slate-800 mt-1 block font-mono">
                      ₹{netCost.toFixed(2)}
                    </span>
                    <span className="text-[8px] text-slate-500 font-semibold block mt-0.5">
                      Instant Payout
                    </span>
                  </div>
                </div>
              </div>

              {/* Receipt Ledger Header */}
              <div className="bg-slate-50/50 px-5 py-2.5 flex justify-between items-center border-b border-[#E2E8F0]">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Live Successful Receipts</span>
                <span className="text-[8px] bg-emerald-100 text-emerald-800 font-black px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                  RBI-Compliant BBPS
                </span>
              </div>

              {/* Ledger Receipts List */}
              <div className="p-4 bg-white max-h-[160px] overflow-hidden flex flex-col gap-2 relative">
                {ledger.map((item) => (
                  <div key={item.id} className="flex justify-between items-center text-xs border border-dashed border-[#E2E8F0] p-2.5 rounded-lg bg-slate-50/30">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center border border-emerald-100">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-[#0B132B]">{item.service}</span>
                          <span className="text-[8px] text-slate-400 font-mono">#{item.id}</span>
                        </div>
                        <span className="text-[9px] text-slate-400 font-semibold leading-none">{item.time}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="font-extrabold text-[#0B132B] font-mono block text-[11px]">₹{item.amount}</span>
                      <span className="text-[9.5px] text-emerald-600 font-bold font-mono block">+{item.commission} Profit</span>
                    </div>
                  </div>
                ))}
                {/* Subtle fade overlay at the bottom */}
                <div className="absolute bottom-0 inset-x-0 h-8 bg-gradient-to-t from-white to-transparent pointer-events-none" />
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  );
}
