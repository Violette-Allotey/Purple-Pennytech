
import React from 'react';

interface HanddrawnBoxProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'div';
}

export const HanddrawnBox: React.FC<HanddrawnBoxProps> = ({ children, onClick, className = "", type = "div" }) => {
  const Component = type === 'button' ? 'button' : 'div';
  
  return (
    <Component 
      onClick={onClick}
      className={`relative group p-4 inline-block transition-all active:scale-95 ${type === 'button' ? 'cursor-pointer' : ''} ${className}`}
    >
      <div className="relative z-10">{children}</div>
      <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible" preserveAspectRatio="none">
        <path 
          d="M10 5 Q 50 2 90 5 Q 98 50 90 95 Q 50 98 10 95 Q 2 50 10 5" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="3" 
          className="text-purple-700 group-hover:stroke-purple-900 transition-colors"
          style={{ vectorEffect: 'non-scaling-stroke' }}
        />
        {/* Scribble effect on hover */}
        <path 
          d="M15 15 L85 15 L85 85 L15 85 Z" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="1" 
          className="text-purple-200 opacity-0 group-hover:opacity-40 transition-opacity"
          style={{ vectorEffect: 'non-scaling-stroke' }}
        />
      </svg>
    </Component>
  );
};
