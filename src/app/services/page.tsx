import { Metadata } from "next";
import { Services } from "@/components/sections/Services";
import { FadeIn } from "@/components/animations/Motion";

export const metadata: Metadata = {
  title: "Our Services | A1 Recharge",
  description: "Explore the wide range of services offered by A1 Recharge including Mobile Recharge, DTH, and Utility Payments.",
};

export default function ServicesPage() {
  return (
    <div className="pb-20">
      <Services />
      
      <div className="container mx-auto px-4 md:px-6 max-w-5xl mt-12">
        <FadeIn>
          <div className="bg-blue-50 rounded-3xl p-8 md:p-12 text-center border border-blue-100">
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">Want to start offering these services?</h3>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Partner with us early to secure competitive commissions on every transaction.
            </p>
            <a href="/become-partner" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg shadow-blue-500/30 transition-all">
              Become a Partner Today
            </a>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
