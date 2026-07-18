"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FadeIn } from "@/components/animations/Motion";

interface StatProps {
  end: number;
  suffix: string;
  label: string;
  duration?: number;
}

function Counter({ end, suffix, label, duration = 2 }: StatProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let startTime: number;
      const startValue = 0;
      
      const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
        
        // easeOutQuart
        const easeOut = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(easeOut * (end - startValue) + startValue));
        
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          setCount(end);
        }
      };
      
      window.requestAnimationFrame(step);
    }
  }, [end, duration, isInView]);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center p-4 md:p-6 bg-white/50 backdrop-blur-sm rounded-2xl md:rounded-3xl border border-white/60 shadow-xl shadow-slate-200/50 hover:shadow-primary/10 transition-shadow">
      <div className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-slate-800 mb-1 md:mb-2">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-[10px] sm:text-xs md:text-sm font-medium text-slate-500 uppercase tracking-wider text-center">{label}</div>
    </div>
  );
}

export function LiveStats() {
  const stats = [
    { end: 10, suffix: "+", label: "Digital Services" },
    { end: 0, suffix: "", label: "Setup Fees" },
    { end: 100, suffix: "%", label: "Secure Transactions" },
    { end: 24, suffix: "/7", label: "Dedicated Support" },
  ];

  return (
    <section className="py-10 md:py-20 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <FadeIn>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <Counter end={stat.end} suffix={stat.suffix} label={stat.label} />
              </motion.div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
