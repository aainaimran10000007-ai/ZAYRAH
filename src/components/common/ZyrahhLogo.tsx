import React from 'react';

interface ZyrahhLogoProps {
  variant?: 'light' | 'dark' | 'cream' | 'emerald';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  className?: string;
  iconOnly?: boolean;
}

export const ZyrahhLogo: React.FC<ZyrahhLogoProps> = ({
  variant = 'light',
  size = 'md',
  showTagline = true,
  className = '',
  iconOnly = false,
}) => {
  // Theme color definitions based on uploaded logo:
  // Emerald leaf: #0D5C50, Blush pink petal: #F8B6AF
  // Light mode text: #232323, Dark mode text: #FFFFFF
  const isDark = variant === 'dark' || variant === 'emerald';
  const textColor = isDark ? '#FFFFFF' : '#232323';
  const taglineColor = isDark ? '#E5E7EB' : '#1A1A1A';
  const leafColor = isDark ? '#34D399' : '#0D5C50'; // Vivid emerald on dark, deep pine-teal on light
  const petalColor = '#F8B6AF'; // Soft blush pink petal from user's logo

  // Sizing map for the full logo
  const sizeStyles = {
    xs: { height: 26, viewBoxHeight: showTagline ? 200 : 160 },
    sm: { height: 34, viewBoxHeight: showTagline ? 200 : 160 },
    md: { height: 46, viewBoxHeight: showTagline ? 200 : 160 },
    lg: { height: 60, viewBoxHeight: showTagline ? 200 : 160 },
    xl: { height: 80, viewBoxHeight: showTagline ? 200 : 160 },
  };

  const currentSize = sizeStyles[size] || sizeStyles.md;

  if (iconOnly) {
    return (
      <svg
        viewBox="0 0 160 140"
        className={`inline-block shrink-0 ${className}`}
        style={{ width: currentSize.height, height: currentSize.height }}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Zyrahh Logo Icon"
      >
        <g transform="translate(80, 70)">
          {/* Soft Blush/Pink Horizontal Swoosh Petal (Pointing Left) */}
          <path
            d="M -75 39 C -45 20, -5 19, 35 39 C 10 52, -35 54, -75 39 Z"
            fill={petalColor}
          />

          {/* Left Emerald Leaf */}
          <path
            d="M -40 17 C -52 -12, -27 -40, -17 -52 C -12 -27, -22 2, -40 17 Z"
            fill={leafColor}
          />

          {/* Middle Tallest Emerald Leaf */}
          <path
            d="M -10 39 C -20 -2, -7 -42, 10 -57 C 16 -20, 5 17, -10 39 Z"
            fill={leafColor}
          />

          {/* Right Emerald Leaf */}
          <path
            d="M 1 25 C 17 7, 37 -10, 57 -17 C 46 7, 30 27, 1 25 Z"
            fill={leafColor}
          />
        </g>
      </svg>
    );
  }

  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <svg
        viewBox={`0 0 460 ${showTagline ? 210 : 170}`}
        className="w-auto block overflow-visible"
        style={{ height: currentSize.height }}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        aria-label="Zyrahh - Where Style Meets Streets"
      >
        {/* =================================================================
            1. BOTANICAL EMBLEM (Above 'r' and 'a')
            Exact proportions and placement matching uploaded logo
            ================================================================= */}
        <g transform="translate(254, 48) scale(0.68)">
          {/* Soft Blush/Pink Horizontal Swoosh Petal (Pointing Left) */}
          <path
            d="M -150 78 C -90 40, -10 38, 70 78 C 20 105, -70 108, -150 78 Z"
            fill={petalColor}
          />

          {/* Left Emerald Leaf */}
          <path
            d="M -80 35 C -105 -25, -55 -80, -35 -105 C -25 -55, -45 5, -80 35 Z"
            fill={leafColor}
          />

          {/* Middle Tallest Emerald Leaf */}
          <path
            d="M -20 78 C -40 -5, -15 -85, 20 -115 C 32 -40, 10 35, -20 78 Z"
            fill={leafColor}
          />

          {/* Right Emerald Leaf */}
          <path
            d="M 2 50 C 35 15, 75 -20, 115 -35 C 92 15, 60 55, 2 50 Z"
            fill={leafColor}
          />
        </g>

        {/* =================================================================
            2. WORDMARK: "Zyrahh"
            Exact bold geometric sans-serif typography matching uploaded logo
            ================================================================= */}
        <text
          x="230"
          y="136"
          textAnchor="middle"
          fill={textColor}
          style={{
            fontFamily: "'Plus Jakarta Sans', 'Inter', 'Montserrat', -apple-system, sans-serif",
            fontWeight: 900,
            fontSize: '98px',
            letterSpacing: '-0.04em',
          }}
        >
          Zyrahh
        </text>

        {/* =================================================================
            3. TAGLINE: "WHERE STYLE MEETS STREETS"
            Widely spaced uppercase subtitle exactly as shown in uploaded logo
            ================================================================= */}
        {showTagline && (
          <text
            x="230"
            y="182"
            textAnchor="middle"
            fill={taglineColor}
            style={{
              fontFamily: "'Plus Jakarta Sans', 'Inter', -apple-system, sans-serif",
              fontWeight: 600,
              fontSize: '13.5px',
              letterSpacing: '0.46em',
              textTransform: 'uppercase',
            }}
          >
            WHERE STYLE MEETS STREETS
          </text>
        )}
      </svg>
    </div>
  );
};
