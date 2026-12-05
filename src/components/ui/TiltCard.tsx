import React, { useRef, useState } from 'react';
import { cn } from '../../utils/cn';

interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  accent?: 'cyan' | 'crimson';
  maxTilt?: number;
  className?: string;
}

/**
 * Interactive 3D Tilt / Parallax Glass Card with dynamic radial spotlight sheen.
 * Automatically disables tilt transform on touch devices for smooth scrolling.
 */
export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  accent = 'cyan',
  maxTilt = 7,
  className,
  onClick,
  ...rest
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;

    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;

    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015,1.015,1.015)`
    );
    setGlowPos({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
    setGlowPos((prev) => ({ ...prev, opacity: 0 }));
  };

  const spotlightColor =
    accent === 'crimson' ? 'rgba(239, 68, 68, 0.16)' : 'rgba(56, 189, 248, 0.16)';
  const borderGlow =
    accent === 'crimson'
      ? 'hover:border-[#EF4444]/40 hover:shadow-[0_12px_40px_-14px_rgba(239,68,68,0.32)]'
      : 'hover:border-[#38BDF8]/40 hover:shadow-[0_12px_40px_-14px_rgba(56,189,248,0.32)]';

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transform,
        transformStyle: 'preserve-3d',
        transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1), border-color 250ms ease, box-shadow 250ms ease',
      }}
      className={cn(
        'group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D1117]/80 backdrop-blur-xl',
        borderGlow,
        className
      )}
      {...rest}
    >
      {/* Dynamic pointer spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: glowPos.opacity,
          background: `radial-gradient(420px circle at ${glowPos.x}% ${glowPos.y}%, ${spotlightColor}, transparent 65%)`,
        }}
      />
      {/* Top subtle specular highlight */}
      <div
        className={cn(
          'pointer-events-none absolute inset-x-0 top-0 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100',
          accent === 'crimson'
            ? 'bg-gradient-to-r from-transparent via-[#EF4444]/70 to-transparent'
            : 'bg-gradient-to-r from-transparent via-[#38BDF8]/70 to-transparent'
        )}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};
