'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function RobotCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMoving, setIsMoving] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    let timeout;
    
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setIsMoving(true);
      
      clearTimeout(timeout);
      timeout = setTimeout(() => setIsMoving(false), 100);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <>
      <motion.div
        className="fixed pointer-events-none z-[9999] mix-blend-difference"
        animate={{
          x: mousePosition.x - 20,
          y: mousePosition.y - 20,
          scale: isClicking ? 0.8 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 28,
          mass: 0.5,
        }}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Robot Head */}
          <rect
            x="8"
            y="12"
            width="24"
            height="20"
            rx="2"
            fill="#00f3ff"
            className={isMoving ? 'animate-pulse' : ''}
          />
          
          {/* Antenna */}
          <line
            x1="20"
            y1="12"
            x2="20"
            y2="6"
            stroke="#00f3ff"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="20" cy="6" r="2" fill="#b026ff" />
          
          {/* Eyes */}
          <circle
            cx="15"
            cy="20"
            r="2"
            fill="#0a0a0a"
            className={isMoving ? 'animate-pulse' : ''}
          />
          <circle
            cx="25"
            cy="20"
            r="2"
            fill="#0a0a0a"
            className={isMoving ? 'animate-pulse' : ''}
          />
          
          {/* Mouth */}
          <rect
            x="14"
            y="26"
            width="12"
            height="2"
            rx="1"
            fill="#0a0a0a"
          />
          
          {/* Arms */}
          <motion.rect
            x="4"
            y="18"
            width="4"
            height="8"
            rx="1"
            fill="#00f3ff"
            animate={{
              rotate: isMoving ? [-5, 5, -5] : 0,
            }}
            transition={{
              duration: 0.3,
              repeat: isMoving ? Infinity : 0,
            }}
          />
          <motion.rect
            x="32"
            y="18"
            width="4"
            height="8"
            rx="1"
            fill="#00f3ff"
            animate={{
              rotate: isMoving ? [5, -5, 5] : 0,
            }}
            transition={{
              duration: 0.3,
              repeat: isMoving ? Infinity : 0,
            }}
          />
        </svg>
      </motion.div>

      {/* Cursor Trail */}
      <motion.div
        className="fixed pointer-events-none z-[9998]"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
        }}
        transition={{
          type: 'spring',
          stiffness: 150,
          damping: 15,
        }}
      >
        <div className="w-2 h-2 rounded-full bg-neon-purple opacity-50" />
      </motion.div>
    </>
  );
}
