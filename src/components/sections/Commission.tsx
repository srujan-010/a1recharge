"use client";

import { Check } from "lucide-react";
import { FadeIn, SlideUp } from "@/components/animations/Motion";

const COMMISSION_DATA = [
  { service: "Prepaid Recharge", comm: "Up to 3.5%", settlement: "Instant", status: "Active" },
  { service: "DTH Recharge", comm: "Up to 3.5%", settlement: "Instant", status: "Active" },
  { service: "Electricity", comm: "₹1.00 - ₹5.00", settlement: "Instant", status: "Active" },
  { service: "Google Play", comm: "Up to 2.0%", settlement: "Instant", status: "Active" },
];

export function Commission() {
  return (
    <section id="commission" className="py-12 md:py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <FadeIn className="text-center max-w-3xl mx-auto mb-8 md:mb-16">
          <h2 className="text-xs md:text-sm font-bold text-primary uppercase tracking-widest mb-2 md:mb-3">Transparent Earnings</h2>
          <h3 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 md:mb-6 tracking-tight">
            Transparent & Honest <br className="hidden md:block" /> Commission Rates
          </h3>
          <p className="text-sm md:text-lg text-slate-500 max-w-lg mx-auto">
            Competitive commission rates with transparent payouts from day one. No hidden fees, no inflated numbers.
          </p>
        </FadeIn>

        <div className="max-w-4xl mx-auto">
          <SlideUp delay={0.2}>
            
            {/* Mobile Layout: Stacked Cards */}
            <div className="md:hidden space-y-3 mb-6">
              {COMMISSION_DATA.map((row, i) => (
                <div key={i} className="bg-slate-50 border border-slate-100 rounded-xl p-4 flex flex-col gap-2 shadow-sm">
                  <div className="flex justify-between items-center">
                    <h4 className="font-semibold text-slate-900 text-sm">{row.service}</h4>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-green-50 text-green-700 border border-green-200">
                      <Check className="w-2 h-2" /> {row.status}
                    </span>
                  </div>
                  <div className="flex justify-between items-center mt-1">
                    <span className="text-xs text-slate-500">Commission</span>
                    <span className="text-sm font-bold text-primary">{row.comm}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Layout: Table */}
            <div className="hidden md:block bg-white rounded-[2rem] shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden mb-6">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100">
                      <th className="py-5 px-6 font-semibold text-slate-700">Service Type</th>
                      <th className="py-5 px-6 font-semibold text-slate-700">Margin / Commission</th>
                      <th className="py-5 px-6 font-semibold text-slate-700">Settlement</th>
                      <th className="py-5 px-6 font-semibold text-slate-700">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMMISSION_DATA.map((row, i) => (
                      <tr key={i} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                        <td className="py-5 px-6 font-medium text-slate-900">{row.service}</td>
                        <td className="py-5 px-6 text-primary font-bold">{row.comm}</td>
                        <td className="py-5 px-6 text-slate-600">{row.settlement}</td>
                        <td className="py-5 px-6">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-200">
                            <Check className="w-3 h-3" /> {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-gradient-to-r from-primary/5 to-secondary/5 p-4 md:p-6 text-center border md:border-t border-slate-100 rounded-xl md:rounded-b-[2rem] md:rounded-t-none">
              <p className="text-[11px] md:text-sm text-slate-600 font-medium">
                Want a custom plan for high volume? <a href="#contact" className="text-primary hover:underline font-bold">Contact Sales</a>
              </p>
            </div>
          </SlideUp>
        </div>
      </div>
    </section>
  );
}
