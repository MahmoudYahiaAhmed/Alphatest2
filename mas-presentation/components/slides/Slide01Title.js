'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Slide01Title() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden">
      {/* Animated Background Particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-neon-blue rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
          />
        ))}
      </div>

      {/* Main Title */}
      <motion.div
        className="relative z-10 text-center"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <motion.h1
          className="text-7xl font-bold mb-6 text-glow"
          style={{
            background: 'linear-gradient(135deg, #00f3ff 0%, #b026ff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
          animate={{
            scale: [1, 1.02, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        >
          Communication in
        </motion.h1>
        <motion.h1
          className="text-8xl font-bold mb-8 text-glow"
          style={{
            background: 'linear-gradient(135deg, #b026ff 0%, #ff006e 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
          animate={{
            scale: [1, 1.02, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatType: 'reverse',
            delay: 0.5,
          }}
        >
          Multi-Agent Systems
        </motion.h1>

        <motion.p
          className="text-2xl text-neon-blue/80 font-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Exploring the Future of Collective Intelligence
        </motion.p>
      </motion.div>

      {/* Animated Robot Icon */}
      <motion.div
        className="absolute"
        style={{
          left: mousePos.x * 0.05,
          top: mousePos.y * 0.05,
        }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 0.3, scale: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
          <motion.rect
            x="50"
            y="60"
            width="100"
            height="80"
            rx="10"
            stroke="#00f3ff"
            strokeWidth="3"
            fill="none"
            animate={{ rotate: [0, 5, 0, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <motion.circle
            cx="75"
            cy="90"
            r="8"
            fill="#00f3ff"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.circle
            cx="125"
            cy="90"
            r="8"
            fill="#00f3ff"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          />
        </svg>
      </motion.div>

      {/* Bottom Accent */}
      <motion.div
        className="absolute bottom-20 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <p className="text-gray-500 text-sm">Press Next to begin the journey</p>
      </motion.div>
    </div>
  );
}
