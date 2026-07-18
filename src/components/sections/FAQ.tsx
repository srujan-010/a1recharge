"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FadeIn, SlideUp } from "@/components/animations/Motion";

const FAQS = [
  {
    question: "How do I join A1 Recharge?",
    answer: "Joining is simple! Click on 'Become Partner', fill in your basic details, complete a quick digital KYC process, and your account will be activated instantly."
  },
  {
    question: "How much commission do I earn?",
    answer: "We offer industry-leading commissions up to 3.5% on prepaid and DTH recharges. For a detailed commission structure based on your user type (Retailer/Distributor), please check our Commission tab or contact support."
  },
  {
    question: "How do I add wallet balance?",
    answer: "You can load your wallet instantly 24x7 using UPI, NEFT, IMPS, or Net Banking. The balance reflects in your account immediately without any manual intervention."
  },
  {
    question: "Is the platform secure?",
    answer: "Yes, 100% secure. We use bank-grade 256-bit encryption for all transactions. Our platform is powered by Vasavi Tech Solutions, ensuring maximum reliability and data protection."
  },
  {
    question: "How quickly are recharges processed?",
    answer: "Thanks to our direct operator connections, 99.9% of recharges are processed in less than 3 seconds. We have one of the lowest failure rates in the industry."
  },
  {
    question: "Can I access reports?",
    answer: "Absolutely. We provide comprehensive real-time reports including daily transaction history, commission statements, settlement reports, and overall business analytics."
  }
];

export function FAQ() {
  return (
    <section id="faqs" className="py-12 md:py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-24 items-start">
          
          <div className="lg:sticky lg:top-32 text-center md:text-left">
            <FadeIn>
              <h2 className="text-xs md:text-sm font-bold text-primary uppercase tracking-widest mb-2 md:mb-3">Got Questions?</h2>
              <h3 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 md:mb-6 tracking-tight">
                Frequently Asked <br className="hidden lg:block"/> Questions
              </h3>
              <p className="text-sm md:text-lg text-slate-500 mb-6 md:mb-8 max-w-md mx-auto md:mx-0">
                Find answers to common questions about our platform, commissions, and how you can grow your business with A1 Recharge.
              </p>
              
              <div className="p-4 md:p-6 bg-slate-50 rounded-2xl border border-slate-100 max-w-sm mx-auto md:mx-0">
                <h4 className="font-bold text-sm md:text-base text-slate-800 mb-1 md:mb-2">Still have questions?</h4>
                <p className="text-[11px] md:text-sm text-slate-500 mb-3 md:mb-4">Our support team is available 24x7.</p>
                <a href="#contact" className="inline-flex font-semibold text-xs md:text-base text-primary hover:text-primary/80 transition-colors">
                  Contact Support &rarr;
                </a>
              </div>
            </FadeIn>
          </div>
          
          <div>
            <SlideUp>
              <Accordion type="single" collapsible className="w-full space-y-3 md:space-y-4">
                {FAQS.map((faq, i) => (
                  <AccordionItem key={i} value={`item-${i}`} className="bg-white border border-slate-100 rounded-2xl px-4 md:px-6 data-[state=open]:border-primary/20 data-[state=open]:shadow-md transition-all">
                    <AccordionTrigger className="text-left font-semibold text-slate-800 hover:text-primary py-4 md:py-6 text-sm md:text-lg">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-slate-600 pb-4 md:pb-6 leading-relaxed text-[11px] md:text-base">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </SlideUp>
          </div>
          
        </div>
      </div>
    </section>
  );
}
