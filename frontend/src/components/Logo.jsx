import React from 'react';

const Logo = ({ variant = 'primary', className = '' }) => {
  // Sizing definitions based on variant
  const sizeMap = {
    primary: { svg: 'w-24 h-24', title: 'text-2xl mt-4', subtitle: 'text-xs mt-2', gap: 'mb-4' },
    splash: { svg: 'w-32 h-32', title: 'text-4xl mt-6', subtitle: 'text-sm mt-3', gap: 'mb-6' },
    icon: { svg: 'w-12 h-12', title: 'hidden', subtitle: 'hidden', gap: 'mb-0' },
    header: { svg: 'w-10 h-10 mr-4', title: 'text-lg', subtitle: 'hidden', gap: 'mb-0' },
  };

  const sizes = sizeMap[variant];

  // The intricate floral SVG with SB initials and divider
  const BrandIcon = () => (
    <div className={`relative flex items-center justify-center ${sizes.svg}`}>
      {/* Divider Line */}
      <div className="absolute top-[10%] bottom-[10%] w-[1px] bg-[#EBD3CB] left-1/2 -translate-x-1/2"></div>
      
      {/* S and B Initials */}
      <div className="absolute inset-0 flex justify-between items-center text-[#2F6F5E] font-serif px-[10%]">
        <span className="text-[120%] leading-none relative top-3 right-1">S</span>
        <span className="text-[120%] leading-none relative bottom-3 left-1">B</span>
      </div>

      {/* Subtle Floral SVG overlay - approximated luxury style */}
      <svg className="absolute inset-0 w-full h-full text-[#EBD3CB]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
        {/* Top left flower */}
        <path d="M30 20 C25 15, 35 10, 40 20 C45 10, 55 15, 50 20 C60 25, 55 35, 50 30 C55 40, 45 45, 40 35 C35 45, 25 40, 30 30 C20 25, 25 15, 30 20 Z" />
        <path d="M40 28 Q 45 40 50 50" />
        <path d="M38 28 Q 20 30 15 40" />
        {/* Bottom right flower */}
        <path d="M70 80 C65 75, 75 70, 80 80 C85 70, 95 75, 90 80 C100 85, 95 95, 90 90 C95 100, 85 105, 80 95 C75 105, 65 100, 70 90 C60 85, 65 75, 70 80 Z" />
        <path d="M80 88 Q 65 60 50 50" />
        <path d="M82 88 Q 95 70 90 60" />
      </svg>
    </div>
  );

  if (variant === 'header') {
    return (
      <div className={`flex items-center ${className}`}>
        <BrandIcon />
        <h1 className={`font-serif tracking-[0.2em] text-charcoal font-medium ${sizes.title}`}>
          SOLAH BOUTIQUE
        </h1>
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center justify-center text-center ${className}`}>
      <div className={sizes.gap}>
        <BrandIcon />
      </div>
      <h1 className={`font-serif tracking-[0.25em] text-charcoal font-medium uppercase ${sizes.title}`}>
        Solah Boutique
      </h1>
      
      {variant !== 'icon' && (
        <div className={`flex items-center gap-4 ${sizes.subtitle}`}>
          <div className="h-[1px] w-8 bg-[#C9B8A7] opacity-50"></div>
          <p className="tracking-[0.15em] text-charcoal/70 font-light italic font-serif">
            Solah : Sixteen Shades Of Elegance
          </p>
          <div className="h-[1px] w-8 bg-[#C9B8A7] opacity-50"></div>
        </div>
      )}
    </div>
  );
};

export default Logo;
