
import React from 'react';

interface DoodleProps {
  className?: string;
  type: 'gear' | 'awo' | 'lamp' | 'filter' | 'robot' | 'trotro' | 'pot' | 'susu' | 'cloud' | 'arrow' | 'broccoli' | 'wrench' | 'stickman_snow' | 'coffee_stain' | 'violette';
  color?: string;
  animate?: boolean;
}

export const Doodle: React.FC<DoodleProps> = ({ type, className = "", color = "#6B21A8", animate = false }) => {
  const commonProps = {
    className: `${className} ${animate ? 'wiggle' : ''}`,
    stroke: color,
    strokeWidth: "2",
    fill: "none",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (type) {
    case 'gear':
      return (
        <svg viewBox="0 0 100 100" {...commonProps}>
          <circle cx="50" cy="50" r="20" />
          <path d="M50 10 L50 25 M50 75 L50 90 M10 50 L25 50 M75 50 L90 50 M20 20 L35 35 M65 65 L80 80 M20 80 L35 65 M65 35 L80 20" />
          <circle cx="50" cy="50" r="5" />
        </svg>
      );
    case 'awo':
      return (
        <svg viewBox="0 0 100 100" {...commonProps}>
          {/* Head & Hair */}
          <circle cx="50" cy="35" r="15" />
          <path d="M35 30 Q 30 20 40 15 Q 50 10 60 15 Q 70 20 65 30" strokeWidth="3" />
          {/* Goggles */}
          <rect x="40" y="32" width="20" height="8" rx="4" strokeWidth="1.5" />
          {/* Body/Overalls */}
          <path d="M35 50 L65 50 L70 85 L30 85 Z" />
          <path d="M40 50 L40 40 M60 50 L60 40" />
          {/* Arms */}
          <path d="M35 55 Q 20 60 25 75" />
          <path d="M65 55 Q 80 60 75 75" />
        </svg>
      );
    case 'lamp':
      return (
        <svg viewBox="0 0 100 100" {...commonProps}>
          <path d="M40 80 L60 80 L50 10 Z" />
          <circle cx="50" cy="40" r="15" />
          <path d="M45 40 L55 40 M50 35 L50 45" strokeWidth="1" />
          <path d="M30 20 L40 30 M70 20 L60 30 M50 10 L50 25" color="#EAB308" />
        </svg>
      );
    case 'robot':
      return (
        <svg viewBox="0 0 100 100" {...commonProps}>
          <rect x="35" y="30" width="30" height="30" rx="2" />
          <circle cx="45" cy="40" r="2" fill={color} />
          <circle cx="55" cy="40" r="2" fill={color} />
          <path d="M45 50 Q 50 55 55 50" />
          <path d="M35 45 L25 45 L25 55 M65 45 L75 45 L75 55" />
          <path d="M45 60 L45 80 M55 60 L55 80" />
        </svg>
      );
    case 'arrow':
      return (
        <svg viewBox="0 0 100 40" {...commonProps}>
          <path d="M5 20 Q 50 5 95 20" />
          <path d="M85 15 L95 20 L85 25" />
        </svg>
      );
    case 'trotro':
      return (
        <svg viewBox="0 0 100 100" {...commonProps}>
           <path d="M10 70 L90 70 L85 40 L15 40 Z" />
           <rect x="25" y="45" width="20" height="15" />
           <rect x="55" y="45" width="20" height="15" />
           <circle cx="25" cy="70" r="8" />
           <circle cx="75" cy="70" r="8" />
           <path d="M40 80 L60 80" strokeWidth="3" />
        </svg>
      );
    case 'susu':
      return (
        <svg viewBox="0 0 100 100" {...commonProps}>
          <rect x="30" y="30" width="40" height="50" rx="2" />
          <rect x="40" y="40" width="20" height="4" rx="2" fill={color} />
          <path d="M30 35 L70 35 M30 75 L70 75" />
        </svg>
      );
    case 'coffee_stain':
      return (
        <svg viewBox="0 0 100 100" className={className} opacity="0.3">
          <circle cx="50" cy="50" r="40" stroke="#78350f" strokeWidth="4" fill="none" strokeDasharray="10 5" />
          <circle cx="50" cy="50" r="38" stroke="#78350f" strokeWidth="1" fill="none" opacity="0.5" />
        </svg>
      );
    case 'cloud':
      return (
        <svg viewBox="0 0 100 100" {...commonProps}>
          <path d="M25 60 Q 20 40 40 40 Q 45 25 65 30 Q 85 30 80 55 Q 90 70 70 75 L 30 75 Q 15 75 25 60" />
        </svg>
      );
    case 'wrench':
      return (
        <svg viewBox="0 0 100 100" {...commonProps}>
          <path d="M20 80 L70 30 M75 25 Q 85 15 90 25 L 80 35" />
          <circle cx="75" cy="25" r="8" />
        </svg>
      );
    case 'broccoli':
      return (
        <svg viewBox="0 0 100 100" {...commonProps} stroke="#166534">
          <path d="M50 85 L50 60" strokeWidth="6" />
          <circle cx="40" cy="50" r="15" />
          <circle cx="60" cy="50" r="15" />
          <circle cx="50" cy="40" r="15" />
          <circle cx="45" cy="55" r="2" fill="#166534" />
          <circle cx="55" cy="55" r="2" fill="#166534" />
          <path d="M45 65 Q 50 70 55 65" />
        </svg>
      );
    default:
      return null;
  }
};
