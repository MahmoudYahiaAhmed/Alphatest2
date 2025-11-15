'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Slide15QA() {
  const [floatingIcons, setFloatingIcons] = useState([]);

  useEffect(() => {
    const icons = ['💬', '❓', '💡', '🤔', '👋', '🎯'];
    const positions = icons.map((icon, i) => ({
      icon,
      x: Math.random() * 80 + 10,
      y: Math.random() * 80 + 10,
      delay: i * 0.3,
    }));
    setFloatingIcons(positions);
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-12 relative overflow-hidden">
      {/* Floating Background Icons */}
      {floatingIcons.map((item, i) => (
        <motion.div
          key={i}
          className="absolute text-6xl opacity-10"
          initial={{ x: `${item.x}%`, y: `${item.y}%` }}
          animate={{
            y: [`${item.y}%`, `${item.y - 20}%`, `${item.y}%`],
            rotate: [0, 360],
          }}
          transition={{
            delay: item.delay,
            duration: 10,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {item.icon}
        </motion.div>
      ))}

      <div className="relative z-10 max-w-5xl w-full">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
        >
          <motion.h2
            className="text-7xl font-bold mb-6"
            style={{
              background: 'linear-gradient(135deg, #00f3ff 0%, #b026ff 50%, #ff006e 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
          >
            Discussion & Q&A
          </motion.h2>

          <motion.p
            className="text-2xl text-gray-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Open floor for questions and reflections
          </motion.p>
        </motion.div>

        {/* Interactive Robot Pointer */}
        <motion.div
          className="flex justify-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, type: 'spring' }}
        >
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <svg width="200" height="200" viewBox="0 0 200 200">
              <motion.circle
                cx="100"
                cy="80"
                r="40"
                fill="#00f3ff"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <circle cx="85" cy="75" r="8" fill="#0a0a0a" />
              <circle cx="115" cy="75" r="8" fill="#0a0a0a" />
              <motion.path
                d="M 85 95 Q 100 105 115 95"
                stroke="#0a0a0a"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
                animate={{ d: ['M 85 95 Q 100 105 115 95', 'M 85 95 Q 100 100 115 95', 'M 85 95 Q 100 105 115 95'] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <motion.line
                x1="100"
                y1="120"
                x2="100"
                y2="160"
                stroke="#00f3ff"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <motion.line
                x1="100"
                y1="140"
                x2="70"
                y2="170"
                stroke="#00f3ff"
                strokeWidth="6"
                strokeLinecap="round"
                animate={{ rotate: [0, -10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                style={{ transformOrigin: '100px 140px' }}
              />
              <motion.line
                x1="100"
                y1="140"
                x2="130"
                y2="170"
                stroke="#00f3ff"
                strokeWidth="6"
                strokeLinecap="round"
                animate={{ rotate: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                style={{ transformOrigin: '100px 140px' }}
              />
            </svg>
          </motion.div>
        </motion.div>

        {/* Discussion Topics */}
        <motion.div
          className="grid grid-cols-2 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          {[
            { icon: '🤝', title: 'Your Thoughts', desc: 'Share your perspectives on MAS', color: '#00f3ff' },
            { icon: '🔮', title: 'Future Predictions', desc: 'Where do you see MAS heading?', color: '#b026ff' },
            { icon: '⚡', title: 'Challenges', desc: 'What concerns you most?', color: '#ff006e' },
            { icon: '💼', title: 'Applications', desc: 'How can MAS help your field?', color: '#39ff14' },
          ].map((topic, i) => (
            <motion.div
              key={i}
              className="bg-gray-800/60 p-6 rounded-xl border hover:scale-105 transition-transform"
              style={{ borderColor: topic.color + '40' }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 + i * 0.15 }}
              whileHover={{ borderColor: topic.color }}
            >
              <div className="flex items-center gap-4 mb-2">
                <motion.div
                  className="text-4xl"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ delay: 2 + i * 0.2, duration: 0.5 }}
                >
                  {topic.icon}
                </motion.div>
                <h3 className="text-xl font-bold" style={{ color: topic.color }}>
                  {topic.title}
                </h3>
              </div>
              <p className="text-gray-400 text-sm">{topic.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Thank You Message */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <motion.p
            className="text-3xl font-bold text-neon-blue mb-2"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Thank You!
          </motion.p>
          <p className="text-gray-400">Let's explore the future of Multi-Agent Systems together</p>
        </motion.div>
      </div>
    </div>
  );
}
