import React from 'react';

export type LogoVariant = 'primary' | 'header' | 'icon' | 'monochrome';

export interface LogoProps {
  variant?: LogoVariant;
  className?: string;
  theme?: 'light' | 'dark'; // For monochrome variant
  textClassName?: string;
}

export function Logo({ variant = 'primary', className = '', theme = 'light', textClassName }: LogoProps) {
  const isMonochrome = variant === 'monochrome';
  const isIconOnly = variant === 'icon';
  const isHeader = variant === 'header';

  const fillColor1 = isMonochrome ? (theme === 'dark' ? '#FFFFFF' : '#0F172A') : '#2563EB'; // Blue-600
  const fillColor2 = isMonochrome ? (theme === 'dark' ? '#FFFFFF' : '#0F172A') : '#16A34A'; // Green-600

  // The provided Cloudinary Image Logo
  const Icon = (
    <div className="relative w-full h-full flex items-center justify-center">
      <img 
        src="https://res.cloudinary.com/dixbhnqnf/image/upload/v1783948537/ChatGPT_Image_Jul_13_2026_06_44_20_PM-Photoroom_crnosm.png" 
        alt="A1Recharge Icon" 
        className="h-full w-full object-contain scale-[1.5] md:scale-[1.75]" 
      />
    </div>
  );

  if (isIconOnly) {
    return <div className={`flex items-center justify-center ${className}`}>{Icon}</div>;
  }

  // Header specific sizing vs Primary sizing
  const containerClasses = isHeader
    ? `flex items-center gap-3 md:gap-4 ${className}`
    : `flex items-center gap-4 md:gap-5 ${className}`;

  const iconContainerClasses = isHeader
    ? "h-[44px] w-[44px] md:h-[52px] md:w-[52px] flex-shrink-0" 
    : "h-[56px] w-[56px] md:h-[64px] md:w-[64px] flex-shrink-0"; 

  const brandClasses = isHeader
    ? "text-[22px] md:text-[32px]"
    : "text-[28px] md:text-[40px]"; 

  const subtitleClasses = isHeader
    ? "text-[10px] md:text-[12px]" 
    : "text-[11px] md:text-[14px]";

  const textColor = textClassName || (isMonochrome 
    ? (theme === 'dark' ? 'text-white' : 'text-slate-900') 
    : 'text-slate-900');
    
  const subtitleColor = isMonochrome 
    ? (theme === 'dark' ? 'text-slate-400' : 'text-slate-500') 
    : 'text-slate-500 text-opacity-80';

  return (
    <div className={containerClasses}>
      <div className={iconContainerClasses}>
        {Icon}
      </div>
      <div className="flex flex-col justify-center leading-none">
        <span className={`font-extrabold tracking-tight ${brandClasses} ${textColor} mb-1 md:mb-1.5`}>
          A1Recharge
        </span>
        <span className={`font-bold uppercase tracking-[0.15em] ${subtitleClasses} ${subtitleColor}`}>
          Powered by Vasavi
        </span>
      </div>
    </div>
  );
}
