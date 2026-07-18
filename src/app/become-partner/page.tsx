import { Metadata } from "next";
import { FadeIn } from "@/components/animations/Motion";
import { ChevronRight, ShieldCheck, Zap, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Become a Partner | A1 Recharge",
  description: "Join A1 Recharge's early partner program as a Retailer or Distributor and start earning competitive commissions on multi-recharge services.",
};

export default function BecomePartnerPage() {
  return (
    <div className="pt-8 pb-20">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <FadeIn>
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 font-semibold text-xs mb-8">
                <ShieldCheck className="w-4 h-4" />
                #1 Choice for Retailers in India
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6 leading-[1.1]">
                Start Your Digital <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
                  Business Today
                </span>
              </h1>
              
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Join our early partner program to grow your income with our single-balance multi-recharge platform. Zero setup fees, instant activation.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Button size="lg" className="h-14 px-8 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg shadow-blue-500/30">
                  Register as Retailer
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-8 rounded-xl border-2 border-slate-200 text-slate-700 font-bold hover:bg-slate-50">
                  Register as Distributor
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-8 border-t border-slate-100">
                <div>
                  <h4 className="text-3xl font-extrabold text-slate-900 mb-1">₹12.5</h4>
                  <p className="text-sm font-semibold text-slate-500 uppercase">Max Commission</p>
                </div>
                <div>
                  <h4 className="text-3xl font-extrabold text-slate-900 mb-1">0%</h4>
                  <p className="text-sm font-semibold text-slate-500 uppercase">Setup Cost</p>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="left" delay={0.2}>
            <div className="bg-white p-8 rounded-[2rem] shadow-2xl border border-slate-100 relative">
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-blue-500 rounded-full blur-2xl opacity-20" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-cyan-500 rounded-full blur-3xl opacity-20" />
              
              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">Create Free Account</h3>
                
                <form className="space-y-5">
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-slate-700">Mobile Number</label>
                    <input type="tel" className="w-full h-12 px-4 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all" placeholder="Enter 10 digit number" />
                  </div>
                  
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-slate-700">Full Name</label>
                    <input type="text" className="w-full h-12 px-4 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all" placeholder="As per PAN card" />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-slate-700">Pincode</label>
                    <input type="text" className="w-full h-12 px-4 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all" placeholder="e.g. 560001" />
                  </div>
                  
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-slate-700">Role</label>
                    <select className="w-full h-12 px-4 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all bg-white">
                      <option value="retailer">Retailer</option>
                      <option value="distributor">Distributor</option>
                    </select>
                  </div>
                  
                  <Button className="w-full h-14 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-lg mt-2 shadow-lg shadow-blue-500/25">
                    Proceed Securely
                  </Button>
                </form>

                <p className="text-xs text-center text-slate-500 mt-6">
                  By proceeding, you agree to our <Link href="/terms" className="text-blue-600 hover:underline">Terms of Service</Link> and <Link href="/privacy-policy" className="text-blue-600 hover:underline">Privacy Policy</Link>.
                </p>
              </div>
            </div>
          </FadeIn>

        </div>
      </div>
    </div>
  );
}
