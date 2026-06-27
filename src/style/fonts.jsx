import React from "react";

/**
 * Global font + utility styles for the apothecary design system.
 * Mount once near the root of the page.
 */
export const FontStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..900;1,9..144,300..900&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');

    .font-display { font-family: 'Fraunces', serif; font-optical-sizing: auto; }
    .font-body { font-family: 'Inter', sans-serif; }
    .font-mono { font-family: 'JetBrains Mono', monospace; }

    .label-card {
      clip-path: polygon(
        0% 6px, 6px 0%, calc(100% - 6px) 0%, 100% 6px,
        100% calc(100% - 6px), calc(100% - 6px) 100%, 6px 100%, 0% calc(100% - 6px)
      );
    }

    .perforated {
      background-image: radial-gradient(circle, #F7F3EC 1.5px, transparent 1.5px);
      background-size: 10px 10px;
    }

    .blister-rule {
      background-image: repeating-linear-gradient(to right, currentColor 0 6px, transparent 6px 14px);
      height: 1px;
      opacity: 0.35;
    }

    @keyframes capSpin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    .cap-spin-hover:hover .cap-ridges {
      animation: capSpin 6s linear infinite;
    }

    @media (prefers-reduced-motion: reduce) {
      * { animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; transition-duration: 0.001ms !important; }
    }
  `}</style>
);

export default FontStyles;
