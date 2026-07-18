"use client";

import { motion } from "framer-motion";
import { ChevronRight, Play, Zap, CreditCard, Wallet, ArrowUpRight, ArrowDownRight, ShieldCheck, CheckCircle2, Smartphone, TrendingUp, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/Motion";
import { useEffect, useState } from "react";

// For the animated stats
function Counter({ end, suffix, label }: { end: number, suffix: string, label: string }) {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let startTimestamp: number;
    const duration = 2000;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOut * end));
      if (progress < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  }, [end]);

  return (
    <div className="flex flex-col items-center justify-center p-3 md:p-4 text-center">
      <div className="text-xl md:text-3xl font-extrabold text-slate-800 mb-1">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-[9px] md:text-xs font-semibold text-slate-500 uppercase tracking-wider">{label}</div>
    </div>
  );
}

export function Hero() {
  return (
    <>
      {/* Mobile Split Wave Hero - Hidden on Desktop */}
      <section className="md:hidden relative w-full h-auto min-h-screen overflow-hidden flex flex-col bg-slate-50">
        {/* Split Wave Background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="relative w-full h-[550px] bg-[#0F172A]">
            <div className="absolute top-10 right-0 w-48 h-48 bg-blue-500/30 blur-3xl rounded-full" />
            <div className="absolute top-20 right-10 w-40 h-40 bg-cyan-400/20 blur-3xl rounded-full" />
            <svg className="absolute -bottom-1 w-full h-12 text-slate-50 fill-current" viewBox="0 0 1440 74" preserveAspectRatio="none">
              <path d="M0,74 L1440,74 L1440,0 C1080,74 360,74 0,0 Z" />
            </svg>
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 w-full px-4 flex flex-col pt-24 pb-12 items-center text-center">
          
          <FadeIn>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-[10px] font-semibold mb-6 shadow-sm">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
              Early Access Partner Program
            </div>
          </FadeIn>
          
          <StaggerContainer className="flex flex-col items-center">
            <StaggerItem>
              <h1 className="text-[32px] leading-[1.2] font-extrabold tracking-tight text-white mb-4">
                The Modern <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-green-400">
                  Multi-Recharge
                </span> <br />
                Platform
              </h1>
            </StaggerItem>

            <StaggerItem>
              <p className="text-[13px] text-slate-300 max-w-[280px] leading-relaxed mb-8 font-medium">
                Be among the first to experience transparent commissions, instant processing, and dedicated support.
              </p>
            </StaggerItem>

            <StaggerItem className="w-full max-w-[280px]">
              <div className="flex flex-col gap-3 w-full">
                <Button className="w-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold h-14 shadow-lg shadow-blue-500/25 border border-blue-500/50">
                  Start Earning Now
                </Button>
                <Button variant="outline" className="w-full rounded-full h-14 border-white/20 bg-white/10 text-white font-bold hover:bg-white/20 backdrop-blur-sm shadow-none">
                  Download App
                </Button>
              </div>
            </StaggerItem>
          </StaggerContainer>

          {/* Phone Mockup Stacked Below */}
          <div className="relative mt-12 mb-8 flex justify-center w-full">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[400px] bg-blue-500/20 blur-[50px] rounded-full pointer-events-none" />

            <motion.div 
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-[240px] h-[490px] bg-slate-900 rounded-[2rem] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.5)] border-[6px] border-slate-900 overflow-hidden z-10"
            >
              <div className="absolute top-0 inset-x-0 h-5 bg-slate-900 rounded-b-[1rem] w-24 mx-auto z-50 flex items-center justify-center">
                <div className="w-10 h-1 bg-slate-800 rounded-full" />
              </div>
              
              <div className="absolute top-0 left-0 w-[380px] h-[776px] bg-slate-50 flex flex-col origin-top-left" style={{ transform: 'scale(0.6315)' }}>
                <div className="bg-gradient-to-b from-blue-600 to-blue-700 pt-16 pb-8 px-6 text-white rounded-b-[2rem] shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
                  <p className="text-white/80 text-xs font-medium mb-1">Wallet Balance</p>
                  <h3 className="text-4xl font-extrabold tracking-tight">₹ 45,250.00</h3>
                  <div className="flex gap-3 mt-6 relative z-10">
                    <button className="flex-1 bg-white/20 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 backdrop-blur-md">
                      <ArrowUpRight className="w-4 h-4" /> Add Money
                    </button>
                    <button className="flex-1 bg-white/20 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 backdrop-blur-md">
                      <ArrowDownRight className="w-4 h-4" /> Transfer
                    </button>
                  </div>
                </div>

                <div className="flex-1 p-6 flex flex-col gap-6 bg-slate-50">
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 mb-4">Quick Recharge</h4>
                    <div className="grid grid-cols-4 gap-3">
                      {[
                        { icon: Smartphone, label: "Mobile", color: "bg-blue-100 text-blue-600 border-blue-200" },
                        { icon: Zap, label: "Electric", color: "bg-yellow-100 text-yellow-600 border-yellow-200" },
                        { icon: ShieldCheck, label: "DTH", color: "bg-purple-100 text-purple-600 border-purple-200" },
                        { icon: CreditCard, label: "Credit", color: "bg-green-100 text-green-600 border-green-200" },
                        { icon: Wallet, label: "Fastag", color: "bg-orange-100 text-orange-600 border-orange-200" },
                        { icon: Activity, label: "Broadband", color: "bg-teal-100 text-teal-600 border-teal-200" },
                        { icon: Zap, label: "Gas", color: "bg-red-100 text-red-600 border-red-200" },
                        { icon: CreditCard, label: "More", color: "bg-slate-200 text-slate-600 border-slate-300" },
                      ].map((item, i) => (
                        <div key={i} className="flex flex-col items-center gap-1.5">
                          <div className={`w-14 h-14 rounded-[14px] flex items-center justify-center ${item.color} shadow-sm border`}>
                            <item.icon className="w-6 h-6" />
                          </div>
                          <span className="text-[10px] font-semibold text-slate-600">{item.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex-1 bg-white rounded-[1.25rem] p-5 shadow-sm border border-slate-200 flex flex-col relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50/50 rounded-full blur-2xl" />
                    <div className="flex justify-between items-center mb-4 relative z-10">
                      <h4 className="text-xs font-bold text-slate-800">Recent Transactions</h4>
                      <span className="text-[10px] text-blue-600 font-bold cursor-pointer">View All</span>
                    </div>
                    <div className="space-y-4 flex-1 relative z-10">
                      {[
                        { title: "Airtel Prepaid", time: "Today, 10:45 AM", amount: "-₹299", color: "text-slate-800" },
                        { title: "Commission Added", time: "Today, 10:45 AM", amount: "+₹12.50", color: "text-green-600" },
                        { title: "Jio Postpaid", time: "Yesterday", amount: "-₹799", color: "text-slate-800" },
                      ].map((tx, i) => (
                        <div key={i} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center border border-slate-200">
                              <Smartphone className="w-5 h-5 text-slate-600" />
                            </div>
                            <div>
                              <p className="text-xs font-bold text-slate-800">{tx.title}</p>
                              <p className="text-[10px] font-medium text-slate-500 mt-0.5">{tx.time}</p>
                            </div>
                          </div>
                          <span className={`text-sm font-extrabold ${tx.color}`}>{tx.amount}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Stats Row */}
          <div className="w-full mt-2 z-30">
            <div className="w-full bg-white rounded-2xl border border-slate-100 p-4 shadow-lg flex justify-between items-center max-w-[340px] mx-auto">
              <div className="flex flex-col items-center gap-1"><span className="text-base leading-none">🚀</span><span className="text-[10px] font-extrabold text-slate-700">Fast Setup</span></div>
              <div className="w-px h-6 bg-slate-100"></div>
              <div className="flex flex-col items-center gap-1"><span className="text-base leading-none">⚡</span><span className="text-[10px] font-extrabold text-slate-700">Instant</span></div>
              <div className="w-px h-6 bg-slate-100"></div>
              <div className="flex flex-col items-center gap-1"><span className="text-base leading-none">🛡</span><span className="text-[10px] font-extrabold text-slate-700">Secure</span></div>
              <div className="w-px h-6 bg-slate-100"></div>
              <div className="flex flex-col items-center gap-1"><span className="text-base leading-none">🎧</span><span className="text-[10px] font-extrabold text-slate-700">24×7</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Desktop Hero - Hidden on Mobile */}
      <section className="hidden relative min-h-[95vh] pt-40 pb-32 overflow-visible md:flex flex-row items-start bg-white z-10">
        
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Soft Grid / Dots */}
          <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />
          {/* Mesh Gradients & Glowing Blobs */}
          <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-blue-100/50 rounded-full blur-[100px] mix-blend-multiply opacity-70" />
          <div className="absolute top-40 right-0 w-[600px] h-[600px] bg-cyan-100/50 rounded-full blur-[100px] mix-blend-multiply opacity-60" />
          <div className="absolute bottom-0 left-1/4 w-[700px] h-[700px] bg-green-50/50 rounded-full blur-[100px] mix-blend-multiply opacity-60" />
        </div>
        
        <div className="container mx-auto max-w-7xl px-6 relative z-10 flex-1">
          {/* Layout: Grid on desktop */}
          <div className="grid grid-cols-[52%_48%] gap-8 items-start">
            
            {/* Left Content */}
            <div className="w-full text-left z-20 mt-6 pr-6">
              <FadeIn>
                {/* Glass Pill Badge */}
                <div className="inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-white/60 backdrop-blur-md border border-blue-200 shadow-sm text-blue-800 font-semibold text-xs mb-8 hover:bg-white transition-colors">
                  <ShieldCheck className="w-4 h-4 text-blue-600" />
                  Early Access Partner Program
                </div>
              </FadeIn>
              
              <StaggerContainer>
                <StaggerItem>
                  <h1 className="text-[68px] xl:text-[76px] leading-[1.1] font-extrabold tracking-tight text-slate-900 mb-6">
                    The Modern <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-cyan-500 to-green-500 animate-gradient-x">
                      Multi-Recharge
                    </span> <br />
                    Platform
                  </h1>
                </StaggerItem>

                <StaggerItem>
                  <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-[550px] font-medium">
                    Be among the first to experience transparent commissions, instant processing, and dedicated support as an early partner with A1 Recharge.
                  </p>
                </StaggerItem>

                <StaggerItem className="flex flex-row justify-start items-center gap-4 mb-12">
                  <div className="relative group w-auto">
                    <div className="absolute inset-0 bg-blue-500/40 rounded-full blur-md group-hover:blur-lg transition-all duration-300 opacity-70 group-hover:opacity-100" />
                    <Button size="lg" className="relative w-auto rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white shadow-lg shadow-blue-500/25 border border-white/20 h-16 px-10 text-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                      <span className="relative z-10 font-bold">Start Earning Now</span>
                      <ChevronRight className="relative z-10 ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                    </Button>
                  </div>
                  <Button variant="outline" className="w-auto rounded-full h-12 px-6 text-sm border-slate-200 hover:border-slate-300 bg-transparent text-slate-500 font-bold transition-all duration-300 shadow-none">
                    <Play className="mr-2 w-4 h-4" />
                    Watch Demo
                  </Button>
                </StaggerItem>

                {/* Trust Indicators */}
                <StaggerItem>
                  <div className="flex flex-wrap justify-start gap-x-6 gap-y-3">
                    {[
                      { icon: ShieldCheck, label: "Secure Transactions" },
                      { icon: Zap, label: "Instant Recharge" },
                      { icon: CheckCircle2, label: "Reliable Tech" },
                      { icon: Smartphone, label: "Dedicated Support" }
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-start gap-2 text-slate-700 bg-transparent p-0 rounded-none">
                        <item.icon className="w-4 h-4 text-green-500" />
                        <span className="text-sm font-semibold">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </StaggerItem>
              </StaggerContainer>
            </div>

            {/* Right Content - Phone Mockup & Radial Composition */}
            <div className="w-full relative h-[800px] flex justify-center items-start mt-6 z-20">
              {/* Background Glows (Large radial blue & subtle green) */}
              <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[90px] pointer-events-none" />
              <div className="absolute top-[30%] right-[10%] w-[250px] h-[250px] bg-green-400/20 rounded-full blur-[70px] pointer-events-none" />

              {/* CSS Phone Mockup */}
              <motion.div 
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-[370px] h-[760px] bg-slate-900 rounded-[3rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.4)] border-[10px] border-slate-900 overflow-hidden z-10 origin-center perspective-1000 rotate-y-[-6deg] rotate-x-[4deg] rotate-[-2deg]"
              >
                <div className="absolute top-0 inset-x-0 h-7 bg-slate-900 rounded-b-[1.25rem] w-40 mx-auto z-50 flex items-center justify-center">
                  <div className="w-14 h-1.5 bg-slate-800 rounded-full" />
                </div>
                
                <div className="absolute inset-0 bg-slate-50 overflow-hidden flex flex-col pointer-events-auto origin-top">
                  <div className="bg-gradient-to-b from-blue-600 to-blue-700 pt-16 pb-8 px-6 text-white rounded-b-[2rem] shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
                    <p className="text-white/80 text-xs font-medium mb-1">Wallet Balance</p>
                    <h3 className="text-4xl font-extrabold tracking-tight">₹ 45,250.00</h3>
                    <div className="flex gap-3 mt-6 relative z-10">
                      <button className="flex-1 bg-white/20 hover:bg-white/30 transition-colors py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 backdrop-blur-md">
                        <ArrowUpRight className="w-4 h-4" /> Add Money
                      </button>
                      <button className="flex-1 bg-white/20 hover:bg-white/30 transition-colors py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 backdrop-blur-md">
                        <ArrowDownRight className="w-4 h-4" /> Transfer
                      </button>
                    </div>
                  </div>

                  <div className="flex-1 p-6 flex flex-col gap-6 bg-slate-50">
                    <div>
                      <h4 className="text-sm font-bold text-slate-800 mb-4">Quick Recharge</h4>
                      <div className="grid grid-cols-4 gap-3">
                        {[
                          { icon: Smartphone, label: "Mobile", color: "bg-blue-100 text-blue-600 border-blue-200" },
                          { icon: Zap, label: "Electric", color: "bg-yellow-100 text-yellow-600 border-yellow-200" },
                          { icon: ShieldCheck, label: "DTH", color: "bg-purple-100 text-purple-600 border-purple-200" },
                          { icon: CreditCard, label: "Credit", color: "bg-green-100 text-green-600 border-green-200" },
                          { icon: Wallet, label: "Fastag", color: "bg-orange-100 text-orange-600 border-orange-200" },
                          { icon: Activity, label: "Broadband", color: "bg-teal-100 text-teal-600 border-teal-200" },
                          { icon: Zap, label: "Gas", color: "bg-red-100 text-red-600 border-red-200" },
                          { icon: CreditCard, label: "More", color: "bg-slate-200 text-slate-600 border-slate-300" },
                        ].map((item, i) => (
                          <div key={i} className="flex flex-col items-center gap-1.5">
                            <div className={`w-14 h-14 rounded-[14px] flex items-center justify-center ${item.color} shadow-sm border`}>
                              <item.icon className="w-6 h-6" />
                            </div>
                            <span className="text-[10px] font-semibold text-slate-600">{item.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex-1 bg-white rounded-[1.25rem] p-5 shadow-sm border border-slate-200 flex flex-col relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50/50 rounded-full blur-2xl" />
                      <div className="flex justify-between items-center mb-4 relative z-10">
                        <h4 className="text-xs font-bold text-slate-800">Recent Transactions</h4>
                        <span className="text-[10px] text-blue-600 font-bold cursor-pointer">View All</span>
                      </div>
                      <div className="space-y-4 flex-1 relative z-10">
                        {[
                          { title: "Airtel Prepaid", time: "Today, 10:45 AM", amount: "-₹299", color: "text-slate-800" },
                          { title: "Commission Added", time: "Today, 10:45 AM", amount: "+₹12.50", color: "text-green-600" },
                          { title: "Jio Postpaid", time: "Yesterday", amount: "-₹799", color: "text-slate-800" },
                        ].map((tx, i) => (
                          <div key={i} className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center border border-slate-200">
                                <Smartphone className="w-5 h-5 text-slate-600" />
                              </div>
                              <div>
                                <p className="text-xs font-bold text-slate-800">{tx.title}</p>
                                <p className="text-[10px] font-medium text-slate-500 mt-0.5">{tx.time}</p>
                              </div>
                            </div>
                            <span className={`text-sm font-extrabold ${tx.color}`}>{tx.amount}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Orbiting Floating Cards - Maintaining 24-32px spacing, avoiding edges */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute top-[15%] -left-8 bg-white/80 backdrop-blur-xl p-4 rounded-2xl shadow-[0_15px_30px_rgb(0,0,0,0.08)] border border-white z-30 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 shadow-sm border border-green-200">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Today's Earnings</p>
                  <div className="flex items-end gap-1.5 mt-0.5">
                    <h4 className="text-lg font-extrabold text-slate-900">₹1,245</h4>
                    <span className="inline-block text-[9px] font-extrabold text-green-600 mb-0.5 bg-green-100 px-1 py-0.5 rounded">+18%</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                className="absolute bottom-[25%] -right-1 bg-white/80 backdrop-blur-xl p-5 rounded-2xl shadow-[0_15px_30px_rgb(0,0,0,0.08)] border border-white z-30 flex flex-col gap-1"
              >
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wide mb-1">Best Commission</p>
                <h4 className="text-lg font-extrabold text-slate-900">Up To ₹12.5</h4>
                <p className="text-[10px] font-semibold text-blue-600">Per Recharge</p>
              </motion.div>
              
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
                className="absolute top-[42%] -right-2 bg-white/80 backdrop-blur-xl p-4 rounded-2xl shadow-[0_15px_30px_rgb(0,0,0,0.08)] border border-white z-30 flex items-center gap-2.5"
              >
                <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 border border-blue-200">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-extrabold text-slate-900">99.99%</h4>
                  <p className="block text-[9px] font-bold text-slate-500 uppercase tracking-wide">Success Rate</p>
                </div>
              </motion.div>
              
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 3.5 }}
                className="flex absolute bottom-[15%] -left-6 bg-slate-900 p-4 rounded-2xl shadow-[0_15px_30px_rgba(37,99,235,0.15)] border border-slate-700 z-30 items-center gap-2.5 text-white"
              >
                <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white border border-blue-500">
                  <Activity className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-white">24/7 Active</h4>
                  <p className="text-[9px] font-medium text-slate-400">System Status</p>
                </div>
              </motion.div>

            </div>
          </div>
        </div>
        
        {/* Desktop Bottom Stats */}
        <div className="absolute bottom-0 left-0 right-0 translate-y-1/2 z-40 px-6 w-full mb-0">
          <div className="container mx-auto max-w-7xl">
            <div className="bg-white/80 backdrop-blur-xl border-white shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] rounded-[2rem] p-6 lg:p-8">
              <div className="grid grid-cols-6 gap-4 border-0 rounded-xl overflow-hidden divide-x divide-slate-100 bg-transparent">
                <Counter end={10} suffix="+" label="Services Integrated" />
                <Counter end={0} suffix="" label="Setup Fees" />
                <Counter end={100} suffix="%" label="Secure Platform" />
                <Counter end={24} suffix="/7" label="Dedicated Support" />
                <div className="flex flex-col items-center justify-center p-4 text-center bg-transparent rounded-none shadow-none m-0">
                  <div className="text-3xl font-extrabold text-slate-800 mb-1">Instant</div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Recharge</div>
                </div>
                <div className="flex flex-col items-center justify-center p-4 text-center bg-transparent rounded-none shadow-none m-0">
                  <div className="text-3xl font-extrabold text-slate-800 mb-1">Best</div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Commission</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
