"use client";

import { FadeIn } from "@/components/animations/Motion";
import { Download, ChevronRight, Zap, TrendingUp, History, Shield, Smartphone, MonitorPlay, Lightbulb, Wallet, ArrowUpRight, ArrowDownLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function AppShowcasePreview() {
  return (
    <section className="py-10 md:py-24 bg-white relative overflow-hidden font-sans">
      {/* Premium Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-[10%] w-[600px] h-[600px] bg-blue-50/50 rounded-full blur-[100px] opacity-70" />
        <div className="absolute bottom-0 left-[10%] w-[500px] h-[500px] bg-indigo-50/50 rounded-full blur-[80px] opacity-70" />
      </div>

      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-24 items-center">
          
          {/* Left Content Area (Text & CTA) */}
          <FadeIn className="text-center lg:text-left order-1">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-4 md:mb-6 tracking-tight leading-[1.1]">
              Everything You Need. <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                One Powerful App.
              </span>
            </h2>
            
            <p className="text-sm md:text-lg text-slate-500 mb-6 md:mb-10 leading-relaxed max-w-lg mx-auto lg:mx-0 line-clamp-2 md:line-clamp-none">
              Manage your business effortlessly. Process instant recharges, track live commissions, and view your transaction history securely.
            </p>

            <Link href="/download-app">
              <Button size="lg" className="w-full sm:w-auto h-12 md:h-16 px-8 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-sm md:text-base font-bold shadow-xl shadow-slate-900/10 group transition-all">
                <Download className="w-4 h-4 md:w-5 md:h-5 mr-2 md:mr-3" />
                Download A1Recharge App
                <ChevronRight className="w-4 h-4 md:w-5 md:h-5 ml-1 md:ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            
            {/* Social Proof - hidden on very small mobile for compactness, visible otherwise */}
            <div className="hidden md:flex mt-8 items-center justify-center lg:justify-start gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div className="text-sm text-slate-600 font-medium">
                Joined by our early partners
              </div>
            </div>
          </FadeIn>

          {/* Right Phone Mockup Area */}
          <FadeIn direction="left" delay={0.2} className="relative order-2 flex flex-col items-center">
            
            {/* The Phone */}
            <div className="relative w-[180px] md:w-[320px] mx-auto transform hover:-translate-y-2 transition-transform duration-500 ease-out z-10">
              
              {/* Mobile Blue Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-400 rounded-full blur-3xl opacity-20 md:opacity-0 -z-10" />

              {/* Outer Case */}
              <div className="relative rounded-[1.5rem] md:rounded-[3rem] bg-slate-900 p-1 md:p-3 shadow-2xl shadow-blue-900/20 ring-1 ring-slate-800/50">
                {/* Dynamic Island / Notch */}
                <div className="absolute top-2 md:top-4 left-1/2 -translate-x-1/2 w-12 md:w-28 h-3 md:h-6 bg-black rounded-full z-20"></div>
                
                {/* Screen */}
                <div className="rounded-[1.2rem] md:rounded-[2.5rem] overflow-hidden bg-slate-50 aspect-[9/19.5] relative flex flex-col">
                  
                  {/* Status Bar */}
                  <div className="h-6 md:h-12 w-full flex justify-between items-center px-3 md:px-6 pt-1 md:pt-2 text-[6px] md:text-[10px] font-semibold text-slate-800 bg-white">
                    <span>9:41</span>
                    <div className="flex gap-0.5 md:gap-1.5 items-center">
                      <div className="w-2.5 h-2 md:w-4 md:h-3 flex items-end gap-[1px]">
                        <div className="w-[1px] md:w-1 h-1 md:h-1.5 bg-slate-800 rounded-sm"></div>
                        <div className="w-[1px] md:w-1 h-1.5 md:h-2 bg-slate-800 rounded-sm"></div>
                        <div className="w-[1px] md:w-1 h-2 md:h-2.5 bg-slate-800 rounded-sm"></div>
                        <div className="w-[1px] md:w-1 h-2.5 md:h-3 bg-slate-800 rounded-sm"></div>
                      </div>
                      <div className="w-3 h-1.5 md:w-5 md:h-2.5 bg-slate-800 rounded-[1px] md:rounded-sm relative">
                        <div className="absolute top-[1px] left-[1px] bottom-[1px] w-[80%] bg-white rounded-[1px]"></div>
                      </div>
                    </div>
                  </div>

                  {/* App Header */}
                  <div className="bg-white px-2.5 md:px-5 pt-1 md:pt-2 pb-2 md:pb-4 shadow-sm relative z-10 rounded-b-xl md:rounded-b-3xl">
                    <div className="flex justify-between items-center mb-2 md:mb-4">
                      <div className="flex items-center gap-1.5 md:gap-3">
                        <div className="w-5 h-5 md:w-10 md:h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-[8px] md:text-base">R</div>
                        <div>
                          <p className="text-[6px] md:text-[10px] text-slate-500 font-medium leading-none">Hello, Partner</p>
                          <p className="text-[8px] md:text-sm font-bold text-slate-900 leading-tight md:mt-0.5">Ramesh Store</p>
                        </div>
                      </div>
                      <div className="w-4 h-4 md:w-8 md:h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                        <History className="w-2 h-2 md:w-4 md:h-4" />
                      </div>
                    </div>

                    {/* Wallet Card */}
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl md:rounded-2xl p-2.5 md:p-4 text-white shadow-lg shadow-blue-500/30">
                      <p className="text-blue-100 text-[6px] md:text-[10px] font-medium uppercase tracking-wider mb-0.5 md:mb-1">Wallet Balance</p>
                      <h3 className="text-sm md:text-2xl font-extrabold mb-1.5 md:mb-3">₹ 4,520.00</h3>
                      <div className="flex gap-1 md:gap-2">
                        <button className="flex-1 bg-white/20 py-1 md:py-1.5 rounded md:rounded-lg text-[6px] md:text-xs font-semibold flex items-center justify-center gap-0.5 md:gap-1">
                          <ArrowUpRight className="w-2 h-2 md:w-3 md:h-3" /> Load
                        </button>
                        <button className="flex-1 bg-white/20 py-1 md:py-1.5 rounded md:rounded-lg text-[6px] md:text-xs font-semibold flex items-center justify-center gap-0.5 md:gap-1">
                          <ArrowDownLeft className="w-2 h-2 md:w-3 md:h-3" /> Send
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 overflow-hidden bg-slate-50 px-2.5 md:px-5 pt-2 md:pt-5 pb-3 md:pb-6 flex flex-col gap-2.5 md:gap-5">
                    
                    {/* Services Grid */}
                    <div>
                      <h4 className="text-[8px] md:text-xs font-bold text-slate-900 mb-1.5 md:mb-3">Recharge & Pay Bills</h4>
                      <div className="grid grid-cols-4 gap-1 md:gap-3">
                        <div className="flex flex-col items-center gap-0.5 md:gap-1">
                          <div className="w-7 h-7 md:w-12 md:h-12 rounded-lg md:rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-blue-600">
                            <Smartphone className="w-3 h-3 md:w-5 md:h-5" />
                          </div>
                          <span className="text-[5px] md:text-[9px] font-medium text-slate-600">Mobile</span>
                        </div>
                        <div className="flex flex-col items-center gap-0.5 md:gap-1">
                          <div className="w-7 h-7 md:w-12 md:h-12 rounded-lg md:rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-purple-600">
                            <MonitorPlay className="w-3 h-3 md:w-5 md:h-5" />
                          </div>
                          <span className="text-[5px] md:text-[9px] font-medium text-slate-600">DTH</span>
                        </div>
                        <div className="flex flex-col items-center gap-0.5 md:gap-1">
                          <div className="w-7 h-7 md:w-12 md:h-12 rounded-lg md:rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-yellow-500">
                            <Lightbulb className="w-3 h-3 md:w-5 md:h-5" />
                          </div>
                          <span className="text-[5px] md:text-[9px] font-medium text-slate-600">Electricity</span>
                        </div>
                        <div className="flex flex-col items-center gap-0.5 md:gap-1">
                          <div className="w-7 h-7 md:w-12 md:h-12 rounded-lg md:rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-green-600">
                            <Wallet className="w-3 h-3 md:w-5 md:h-5" />
                          </div>
                          <span className="text-[5px] md:text-[9px] font-medium text-slate-600">AEPS</span>
                        </div>
                      </div>
                    </div>

                    {/* Commissions Earned */}
                    <div className="bg-white rounded-lg md:rounded-2xl p-2 md:p-4 shadow-sm border border-slate-100 flex justify-between items-center">
                      <div className="flex items-center gap-1.5 md:gap-3">
                        <div className="w-5 h-5 md:w-10 md:h-10 rounded-full bg-green-50 text-green-600 flex items-center justify-center">
                          <TrendingUp className="w-3 h-3 md:w-5 md:h-5" />
                        </div>
                        <div>
                          <p className="text-[6px] md:text-[10px] font-medium text-slate-500 leading-none">Today's Commission</p>
                          <p className="text-[8px] md:text-sm font-bold text-slate-900 mt-0.5">₹ 345.50</p>
                        </div>
                      </div>
                      <span className="text-[6px] md:text-xs font-bold text-green-600 bg-green-50 px-1 md:px-2 py-0.5 md:py-1 rounded md:rounded-md">+4.2%</span>
                    </div>

                    {/* Recent Transactions */}
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1.5 md:mb-3">
                        <h4 className="text-[7px] md:text-xs font-bold text-slate-900">Recent</h4>
                        <span className="text-[6px] md:text-[10px] font-bold text-blue-600">See All</span>
                      </div>
                      <div className="flex flex-col gap-1.5 md:gap-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5 md:gap-3">
                            <div className="w-5 h-5 md:w-9 md:h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                              <Smartphone className="w-2.5 h-2.5 md:w-4 md:h-4" />
                            </div>
                            <div>
                              <p className="text-[7px] md:text-[11px] font-bold text-slate-900 leading-tight">Jio Recharge</p>
                              <p className="text-[6px] md:text-[9px] text-slate-500 leading-none mt-0.5">9876543210</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-[7px] md:text-[11px] font-bold text-slate-900 leading-tight">₹299</p>
                            <p className="text-[6px] md:text-[9px] font-bold text-green-600 leading-none mt-0.5">Success</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5 md:gap-3">
                            <div className="w-5 h-5 md:w-9 md:h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                              <MonitorPlay className="w-2.5 h-2.5 md:w-4 md:h-4" />
                            </div>
                            <div>
                              <p className="text-[7px] md:text-[11px] font-bold text-slate-900 leading-tight">Airtel DTH</p>
                              <p className="text-[6px] md:text-[9px] text-slate-500 leading-none mt-0.5">302145678</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-[7px] md:text-[11px] font-bold text-slate-900 leading-tight">₹450</p>
                            <p className="text-[6px] md:text-[9px] font-bold text-green-600 leading-none mt-0.5">Success</p>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </div>

            {/* Feature Chips */}
            <div className="mt-6 md:mt-8 grid grid-cols-2 md:flex md:flex-wrap justify-center gap-2 md:gap-4 w-full max-w-[280px] md:max-w-sm">
              <div className="flex items-center gap-1.5 md:gap-2 bg-white px-2.5 md:px-4 py-1.5 md:py-2 rounded-full border border-slate-100 shadow-sm text-[9px] md:text-xs font-bold text-slate-700 whitespace-nowrap">
                <Zap className="w-3 h-3 md:w-3.5 md:h-3.5 text-blue-500" /> Instant Recharge
              </div>
              <div className="flex items-center gap-1.5 md:gap-2 bg-white px-2.5 md:px-4 py-1.5 md:py-2 rounded-full border border-slate-100 shadow-sm text-[9px] md:text-xs font-bold text-slate-700 whitespace-nowrap">
                <TrendingUp className="w-3 h-3 md:w-3.5 md:h-3.5 text-green-500" /> Live Commission
              </div>
              <div className="flex items-center gap-1.5 md:gap-2 bg-white px-2.5 md:px-4 py-1.5 md:py-2 rounded-full border border-slate-100 shadow-sm text-[9px] md:text-xs font-bold text-slate-700 whitespace-nowrap">
                <History className="w-3 h-3 md:w-3.5 md:h-3.5 text-purple-500" /> Txn History
              </div>
              <div className="flex items-center gap-1.5 md:gap-2 bg-white px-2.5 md:px-4 py-1.5 md:py-2 rounded-full border border-slate-100 shadow-sm text-[9px] md:text-xs font-bold text-slate-700 whitespace-nowrap">
                <Shield className="w-3 h-3 md:w-3.5 md:h-3.5 text-indigo-500" /> Secure Wallet
              </div>
            </div>

          </FadeIn>

        </div>
      </div>
    </section>
  );
}
