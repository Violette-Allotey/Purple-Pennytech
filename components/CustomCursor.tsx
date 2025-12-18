
import React, { useEffect, useState, useRef } from 'react';

const TRAIL_LENGTH = 12;

const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState<{ x: number; y: number; id: number }[]>([]);
  const trailIdCounter = useRef(0);

  useEffect(() => {
    const updateCursor = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      setPosition({ x: clientX, y: clientY });
      
      setTrail((prev) => {
        const newTrail = [
          { x: clientX, y: clientY, id: trailIdCounter.current++ },
          ...prev.slice(0, TRAIL_LENGTH - 1)
        ];
        return newTrail;
      });
    };

    window.addEventListener('mousemove', updateCursor);
    return () => window.removeEventListener('mousemove', updateCursor);
  }, []);

  return (
    <>
      {/* Ink Trail */}
      {trail.map((point, index) => (
        <div
          key={point.id}
          className="fixed pointer-events-none rounded-full bg-purple-500 z-[9998]"
          style={{
            left: point.x,
            top: point.y,
            width: `${Math.max(1, 4 - index * 0.4)}px`,
            height: `${Math.max(1, 4 - index * 0.4)}px`,
            opacity: 1 - index / TRAIL_LENGTH,
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}

      {/* Pen Tip */}
      <div
        className="fixed pointer-events-none z-[9999] transition-transform duration-75"
        style={{
          left: position.x,
          top: position.y,
          transform: 'translate(-10%, -10%) rotate(-15deg)',
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M13.5 3.5L20.5 10.5L7 24H0V17L13.5 3.5Z" fill="#6B21A8" stroke="white" strokeWidth="1" />
          <path d="M12 5L19 12" stroke="white" strokeWidth="1" strokeLinecap="round" />
        </svg>
      </div>
    </>
  );
};

export default CustomCursor;
