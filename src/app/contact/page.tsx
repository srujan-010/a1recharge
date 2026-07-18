import { Metadata } from "next";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/Motion";
import { MapPin, Phone, Mail, Send, Clock, MessageCircle, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Contact Us | A1 Recharge",
  description: "Get in touch with A1 Recharge for any support, queries, or partnership opportunities.",
};

export default function ContactPage() {
  return (
    <div className="pt-8 md:pt-16 pb-12 md:pb-24">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <FadeIn>
          <div className="text-center max-w-3xl mx-auto mb-8 md:mb-16">
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-3 md:mb-6 tracking-tight">Contact Us</h1>
            <p className="text-[15px] md:text-lg text-slate-600 leading-relaxed line-clamp-2 md:line-clamp-none mx-auto max-w-md md:max-w-none">
              Have questions about our platform or commissions? Our support team is available to help you.
            </p>
            
            {/* Mobile Quick Actions */}
            <div className="flex md:hidden justify-center gap-3 mt-6">
              <a href="tel:9975600499" className="flex-1 bg-blue-600 text-white font-bold h-12 rounded-xl flex items-center justify-center gap-2 shadow-sm active:scale-95 transition-transform">
                <Phone className="w-4 h-4" /> Call Now
              </a>
              <a href="https://wa.me/919975600499" target="_blank" rel="noopener noreferrer" className="flex-1 bg-[#25D366] text-white font-bold h-12 rounded-xl flex items-center justify-center gap-2 shadow-sm active:scale-95 transition-transform">
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
            </div>
          </div>
        </FadeIn>

        <div className="grid lg:grid-cols-3 gap-6 md:gap-10 max-w-6xl mx-auto">
          {/* Contact Info Cards */}
          <StaggerContainer className="lg:col-span-1 flex flex-col gap-4 md:gap-6">
            <StaggerItem>
              <div className="bg-white p-4 md:p-6 rounded-[16px] md:rounded-2xl shadow-sm border border-slate-100 flex items-start gap-3 md:gap-4 h-auto md:h-auto min-h-[110px]">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0 text-blue-600">
                  <MapPin className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-slate-900 mb-1 md:mb-2 text-sm md:text-base">Office Address</h3>
                  <p className="text-slate-600 text-[13px] md:text-sm leading-snug">
                    Ankisa,<br />
                    sironcha,<br />
                    gadchiroli
                  </p>
                  <a href={`https://maps.google.com/?q=Ankisa,sironcha,gadchiroli`} target="_blank" rel="noopener noreferrer" className="inline-flex md:hidden items-center gap-1 text-[11px] font-bold text-blue-600 mt-2">
                    View on Maps <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="bg-white p-4 md:p-6 rounded-[16px] md:rounded-2xl shadow-sm border border-slate-100 flex items-start gap-3 md:gap-4 h-auto md:h-auto min-h-[110px]">
                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0 text-green-600">
                  <Phone className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-slate-900 mb-1 md:mb-2 text-sm md:text-base">Call Us</h3>
                  <p className="text-slate-600 text-[13px] md:text-sm">9975600499</p>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="bg-white p-4 md:p-6 rounded-[16px] md:rounded-2xl shadow-sm border border-slate-100 flex items-start gap-3 md:gap-4 h-auto md:h-auto min-h-[110px]">
                <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center flex-shrink-0 text-purple-600">
                  <Mail className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-slate-900 mb-1 md:mb-2 text-sm md:text-base">Email Us</h3>
                  <p className="text-slate-600 text-[13px] md:text-sm truncate">vasavitechsolutions06@gmail.com</p>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="bg-white p-4 md:p-6 rounded-[16px] md:rounded-2xl shadow-sm border border-slate-100 flex items-start gap-3 md:gap-4 h-auto md:h-auto min-h-[110px]">
                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center flex-shrink-0 text-orange-600">
                  <Clock className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-slate-900 mb-1 md:mb-2 text-sm md:text-base">Business Hours</h3>
                  <p className="text-slate-600 text-[13px] md:text-sm">Mon-Sat, 9AM to 6PM</p>
                  <p className="text-slate-500 text-[11px] mt-1">Sunday Closed</p>
                </div>
              </div>
            </StaggerItem>
          </StaggerContainer>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <FadeIn delay={0.2}>
              <div className="bg-white p-6 md:p-10 rounded-[20px] md:rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
                <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-6 md:mb-8">Send us a message</h2>
                <form className="space-y-4 md:space-y-6">
                  <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                    <div className="space-y-1.5 md:space-y-2">
                      <label className="text-[13px] md:text-sm font-semibold text-slate-700">Full Name</label>
                      <input type="text" className="w-full h-[52px] md:h-12 px-4 rounded-[14px] md:rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-sm" placeholder="John Doe" />
                    </div>
                    <div className="space-y-1.5 md:space-y-2">
                      <label className="text-[13px] md:text-sm font-semibold text-slate-700">Phone Number</label>
                      <input type="tel" className="w-full h-[52px] md:h-12 px-4 rounded-[14px] md:rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-sm" placeholder="9975600499" />
                    </div>
                  </div>
                  
                  <div className="space-y-1.5 md:space-y-2">
                    <label className="text-[13px] md:text-sm font-semibold text-slate-700">Email Address</label>
                    <input type="email" className="w-full h-[52px] md:h-12 px-4 rounded-[14px] md:rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-sm" placeholder="john@example.com" />
                  </div>
                  
                  <div className="space-y-1.5 md:space-y-2">
                    <label className="text-[13px] md:text-sm font-semibold text-slate-700">Message</label>
                    <textarea className="w-full p-4 rounded-[14px] md:rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all h-[120px] md:min-h-[150px] resize-none md:resize-y text-sm" placeholder="How can we help you?"></textarea>
                  </div>
                  
                  <Button className="w-full h-[52px] md:h-14 mt-2 rounded-[14px] md:rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-[15px] md:text-lg flex items-center justify-center gap-2 shadow-md shadow-blue-500/20 active:scale-[0.98] transition-transform">
                    <Send className="w-4 h-4 md:w-5 md:h-5" />
                    Send Message
                  </Button>
                </form>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </div>
  );
}
