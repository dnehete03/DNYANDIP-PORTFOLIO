import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export const CustomCursor = () => {
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const springConfig = { damping: 25, stiffness: 250, mass: 0.5 };
  const cursorX = useSpring(-100, springConfig);
  const cursorY = useSpring(-100, springConfig);

  useEffect(() => {
    // Only enable on desktop with mouse pointer
    const mediaQuery = window.matchMedia('(pointer: fine)');
    setIsPointer(mediaQuery.matches);

    if (!mediaQuery.matches) return;

    const moveHandler = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const enterHandler = () => setIsVisible(true);
    const leaveHandler = () => setIsVisible(false);

    const checkHoverable = (e) => {
      const target = e.target;
      const isInteractive =
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') ||
        target.closest('a') ||
        target.getAttribute('role') === 'button' ||
        target.classList.contains('cursor-pointer');
      setIsHovered(!!isInteractive);
    };

    window.addEventListener('mousemove', moveHandler);
    window.addEventListener('mouseover', checkHoverable);
    document.body.addEventListener('mouseenter', enterHandler);
    document.body.addEventListener('mouseleave', leaveHandler);

    return () => {
      window.removeEventListener('mousemove', moveHandler);
      window.removeEventListener('mouseover', checkHoverable);
      document.body.removeEventListener('mouseenter', enterHandler);
      document.body.removeEventListener('mouseleave', leaveHandler);
    };
  }, [cursorX, cursorY, isVisible]);

  if (!isPointer || !isVisible) return null;

  return (
    <>
      {/* Outer Ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-50 rounded-full border border-purple-400/60 transition-transform duration-100 ease-out"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          width: isHovered ? 48 : 28,
          height: isHovered ? 48 : 28,
          backgroundColor: isHovered ? 'rgba(139, 92, 246, 0.15)' : 'transparent',
          boxShadow: isHovered ? '0 0 20px rgba(139, 92, 246, 0.4)' : 'none',
        }}
      />
      {/* Center Cyan Dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-50 w-1.5 h-1.5 bg-cyan-400 rounded-full shadow-[0_0_8px_#22d3ee]"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />
    </>
  );
};

export default CustomCursor;
