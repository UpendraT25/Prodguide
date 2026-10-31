import React from 'react';

interface BrandLogoProps {
  isAdmin?: boolean;
  size?: 'sm' | 'md' | 'lg';
  theme?: 'light' | 'dark';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  isAdmin = false,
  size = 'md',
  theme = 'light',
}) => {
  const iconSize = size === 'sm' ? 24 : size === 'lg' ? 36 : 28;
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';
  const textColor = theme === 'dark' ? 'text-white' : 'text-[#182230]';
  const subtextColor = theme === 'dark' ? 'text-slate-400' : 'text-[#526171]';

  return (
    <div className="flex items-center gap-2.5 select-none group">
      {/* Lightweight SVG icon: Guide reticle & product discovery spark */}
      <div 
        className="relative flex items-center justify-center rounded-lg bg-[#0F766E] shadow-sm transition-transform duration-200 group-hover:scale-105"
        style={{ width: iconSize + 6, height: iconSize + 6 }}
        aria-label="ProdGuide brand icon"
      >
        <svg
          width={iconSize}
          height={iconSize}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Subtle outer guide ring */}
          <circle
            cx="12"
            cy="12"
            r="8.5"
            stroke="#CCFBF1"
            strokeWidth="1.25"
            strokeDasharray="2 2"
            strokeOpacity="0.7"
          />
          {/* Compass / Discovery Reticle Axes */}
          <path
            d="M12 4.5V8M12 16V19.5M4.5 12H8M16 12H19.5"
            stroke="#FFFFFF"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          {/* Central precision guide dot */}
          <circle cx="12" cy="12" r="2.2" fill="#CCFBF1" />
        </svg>
      </div>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-1.5">
          <span className={`font-heading font-bold tracking-tight ${textSize} ${textColor}`}>
            Prod<span className="text-[#0F766E] font-bold">Guide</span>
          </span>
          {isAdmin && (
            <span className="rounded bg-[#CCFBF1] px-1.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#0F766E] uppercase">
              Admin
            </span>
          )}
        </div>
        {size === 'lg' && (
          <span className={`text-[11px] font-medium tracking-wide mt-1 ${subtextColor}`}>
            Smart gadgets. Clear choices.
          </span>
        )}
      </div>
    </div>
  );
};

