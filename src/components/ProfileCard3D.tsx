'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

interface ProfileCard3DProps {
  imageSrc?: string;
  name?: string;
  role?: string;
}

export default function ProfileCard3D({
  imageSrc = '/profile.jpg',
  name = 'Anitha Palavalasa',
  role = 'Java Full Stack Developer'
}: ProfileCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Detect touch-only device
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouchDevice(true);
    }
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouchDevice || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Calculate mouse position relative to center of the card (-1 to 1)
    const mouseX = (e.clientX - rect.left - width / 2) / (width / 2);
    const mouseY = (e.clientY - rect.top - height / 2) / (height / 2);

    // X cursor moves card along Y-axis; Y cursor moves card along X-axis
    // Inverted X-rotation so looking up tilts up
    const rotateY = mouseX * 18; // Max 18 deg
    const rotateX = -mouseY * 16; // Max 16 deg

    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseEnter = () => {
    if (!isTouchDevice) {
      setIsHovered(true);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    // Smooth reset
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div
      className="relative w-full max-w-[360px] sm:max-w-[420px] mx-auto select-none"
      style={{ perspective: '1100px' }}
    >
      {/* Soft Blue Glowing Shadow behind image */}
      <div
        className="absolute -inset-4 sm:-inset-6 rounded-[36px] bg-gradient-to-tr from-sky-400/25 via-sky-300/20 to-blue-500/20 blur-2xl transition-opacity duration-700 pointer-events-none -z-10"
        style={{
          transform: isHovered
            ? `translate3d(${rotate.y * 1.5}px, ${-rotate.x * 1.5}px, 0) scale(1.08)`
            : 'scale(1)',
          opacity: isHovered ? 0.9 : 0.65,
        }}
      />

      {/* Main 3D Interactive Card Container */}
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={`relative rounded-[32px] p-4 sm:p-5 transition-transform duration-300 ease-out preserve-3d cursor-pointer ${
          !isHovered ? 'animate-float-subtle' : ''
        }`}
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)${
            isHovered ? ' scale3d(1.02, 1.02, 1.02)' : ''
          }`,
          transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.5s ease-out',
        }}
      >
        {/* Glassmorphism Outer Frame */}
        <div className="relative rounded-[28px] bg-white/80 backdrop-blur-xl border border-sky-100 shadow-[0_20px_50px_rgba(2,132,199,0.12)] p-3 sm:p-4 overflow-hidden preserve-3d">
          
          {/* Subtle light reflection overlay */}
          <div
            className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-sky-100/30 pointer-events-none transition-opacity duration-300"
            style={{
              opacity: isHovered ? 0.6 : 0.2,
              transform: `translate3d(${rotate.y * 2}px, ${-rotate.x * 2}px, 20px)`,
            }}
          />

          {/* Profile Image Wrapper */}
          <div className="relative aspect-square w-full rounded-[22px] overflow-hidden bg-gradient-to-b from-sky-50 to-sky-100/60 border border-sky-100/80 shadow-inner">
            <Image
              src={imageSrc}
              alt={`${name} - ${role}`}
              width={600}
              height={600}
              priority
              className="w-full h-full object-cover object-center transition-transform duration-700 ease-out"
              style={{
                transform: isHovered ? 'scale(1.04)' : 'scale(1)',
              }}
            />

            {/* Inner subtle bottom gradient overlay for depth */}
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/40 via-slate-900/10 to-transparent pointer-events-none" />

            {/* In-card Name Label pill */}
            <div
              className="absolute bottom-3 left-3 right-3 py-2 px-3.5 rounded-xl bg-white/85 backdrop-blur-md border border-white/90 shadow-md flex items-center justify-between pointer-events-none transition-transform duration-300"
              style={{
                transform: 'translateZ(30px)',
              }}
            >
              <div>
                <p className="text-xs font-bold text-slate-900 tracking-tight">{name}</p>
                <p className="text-[10px] font-medium text-sky-600 font-mono tracking-tight">{role}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-sky-50 border border-sky-200/80 text-[10px] font-semibold text-sky-700">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Available
              </span>
            </div>
          </div>
        </div>

        {/* 4 Floating Technology Badges with 3D Depth */}
        {/* Badge 1: Java (Top Left) */}
        <div
          className="absolute -top-3 -left-3 sm:-top-4 sm:-left-4 z-20 py-1.5 px-3 rounded-xl bg-white/90 backdrop-blur-md border border-sky-200/80 shadow-[0_8px_20px_rgba(2,132,199,0.14)] flex items-center gap-2 transition-transform duration-300 animate-badge-float-1"
          style={{
            transform: `translateZ(${isHovered ? 45 : 25}px) translate(${rotate.y * -0.6}px, ${rotate.x * 0.6}px)`,
          }}
        >
          <div className="w-6 h-6 rounded-lg bg-orange-50 border border-orange-200/70 flex items-center justify-center text-orange-600 text-xs font-bold shadow-sm">
            ☕
          </div>
          <span className="text-xs font-bold text-slate-800">Java</span>
        </div>

        {/* Badge 2: React (Top Right) */}
        <div
          className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 z-20 py-1.5 px-3 rounded-xl bg-white/90 backdrop-blur-md border border-sky-200/80 shadow-[0_8px_20px_rgba(2,132,199,0.14)] flex items-center gap-2 transition-transform duration-300 animate-badge-float-2"
          style={{
            transform: `translateZ(${isHovered ? 50 : 30}px) translate(${rotate.y * 0.7}px, ${rotate.x * -0.6}px)`,
          }}
        >
          <div className="w-6 h-6 rounded-lg bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-500 text-xs font-bold shadow-sm">
            ⚛
          </div>
          <span className="text-xs font-bold text-slate-800">React</span>
        </div>

        {/* Badge 3: JavaScript (Bottom Left) */}
        <div
          className="absolute -bottom-2 -left-3 sm:-bottom-3 sm:-left-4 z-20 py-1.5 px-3 rounded-xl bg-white/90 backdrop-blur-md border border-sky-200/80 shadow-[0_8px_20px_rgba(2,132,199,0.14)] flex items-center gap-2 transition-transform duration-300 animate-badge-float-3"
          style={{
            transform: `translateZ(${isHovered ? 45 : 25}px) translate(${rotate.y * -0.5}px, ${rotate.x * -0.5}px)`,
          }}
        >
          <div className="w-6 h-6 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 text-[11px] font-black shadow-sm">
            JS
          </div>
          <span className="text-xs font-bold text-slate-800">JavaScript</span>
        </div>

        {/* Badge 4: Python (Bottom Right) */}
        <div
          className="absolute -bottom-2 -right-3 sm:-bottom-3 sm:-right-4 z-20 py-1.5 px-3 rounded-xl bg-white/90 backdrop-blur-md border border-sky-200/80 shadow-[0_8px_20px_rgba(2,132,199,0.14)] flex items-center gap-2 transition-transform duration-300 animate-badge-float-4"
          style={{
            transform: `translateZ(${isHovered ? 50 : 30}px) translate(${rotate.y * 0.6}px, ${rotate.x * 0.5}px)`,
          }}
        >
          <div className="w-6 h-6 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 text-xs font-bold shadow-sm">
            🐍
          </div>
          <span className="text-xs font-bold text-slate-800">Python</span>
        </div>
      </div>
    </div>
  );
}
