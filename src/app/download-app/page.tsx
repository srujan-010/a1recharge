import { Metadata } from "next";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/Motion";
import { Download, Star, CheckCircle2, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Download App | A1 Recharge",
  description: "Download the A1 Recharge mobile app for Android and iOS. Manage your retail business on the go.",
};

export default function DownloadAppPage() {
  return (
    <div className="pt-8 pb-20 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <FadeIn>
            <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-100 text-blue-700 font-semibold text-xs mb-6 border border-blue-200">
                    <Star className="w-4 h-4 fill-blue-500 text-blue-500" />
                    Early Access Partner App
                  </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6 leading-[1.1]">
                Your Business in <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
                  Your Pocket
                </span>
              </h1>
              
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Download the A1 Recharge mobile app to manage recharges, track commissions, and process payments instantly from anywhere, anytime.
              </p>

              <ul className="space-y-4 mb-10">
                {[
                  "Lightning fast transactions",
                  "Real-time commission tracking",
                  "Secure biometric login",
                  "Offline mode support"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="h-16 px-8 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold shadow-xl shadow-slate-900/20 flex items-center gap-3">
                  <Download className="w-6 h-6" />
                  <div className="flex flex-col items-start text-left">
                    <span className="text-[10px] uppercase font-semibold text-slate-400">Get it on</span>
                    <span className="text-lg leading-tight">Google Play</span>
                  </div>
                </Button>
                <Button size="lg" className="h-16 px-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold border border-slate-200 shadow-sm flex items-center gap-3">
                  <Smartphone className="w-6 h-6" />
                  <div className="flex flex-col items-start text-left">
                    <span className="text-[10px] uppercase font-semibold text-slate-500">Download for</span>
                    <span className="text-lg leading-tight">iOS (Coming Soon)</span>
                  </div>
                </Button>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="left" delay={0.2} className="relative hidden lg:block">
            {/* Background glowing effects */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[80px]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-cyan-400/20 rounded-full blur-[60px]" />
            
            {/* Phone Mockup */}
            <div className="relative z-10 w-[350px] mx-auto">
              <div className="relative rounded-[2.5rem] bg-slate-900 p-3 shadow-2xl border-4 border-slate-800 border-t-slate-700">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-xl z-20"></div>
                <div className="rounded-[2rem] overflow-hidden bg-white aspect-[9/19.5] relative">
                  <img src="https://images.unsplash.com/photo-1616803140344-6682afb13cda?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="App Preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent flex flex-col justify-end p-6">
                    <div className="bg-white/20 backdrop-blur-md rounded-xl p-4 border border-white/20 text-white">
                      <p className="text-xs font-semibold uppercase tracking-wider mb-1 opacity-80">Today's Earnings</p>
                      <h4 className="text-2xl font-bold">₹2,450.00</h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

        </div>
      </div>
    </div>
  );
}
