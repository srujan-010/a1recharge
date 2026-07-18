"use client";

import { motion } from "framer-motion";
import { Breadcrumbs } from "./Breadcrumbs";
import { usePathname } from "next/navigation";

interface PageWrapperProps {
  children: React.ReactNode;
  className?: string;
  hideBreadcrumbs?: boolean;
}

export function PageWrapper({ children, className = "", hideBreadcrumbs = false }: PageWrapperProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`flex-1 w-full flex flex-col ${className}`}
    >
      {!isHome && !hideBreadcrumbs && (
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <Breadcrumbs />
        </div>
      )}
      {children}
    </motion.div>
  );
}
