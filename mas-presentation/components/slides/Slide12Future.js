'use client';

import { motion } from 'framer-motion';

export default function Slide12Future() {
  const directions = [
    { title: 'Explainable AI Communication', icon: '💡', desc: 'Making agent interactions transparent and understandable', color: '#00f3ff' },
    { title: 'Cross-System Standards', icon: '🔗', desc: 'Universal protocols for inter-agent communication', color: '#b026ff' },
    { title: 'Human-Machine Collaboration', icon: '🤝', desc: 'Seamless integration of human and AI agents', color: '#39ff14' },
    { title: 'Ethical Governance', icon: '⚖️', desc: 'Frameworks for responsible MAS deployment', color: '#ff006e' },
  ];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-12">
      <motion.h2
        className="text-6xl font-bold mb-12 text-center"
        style={{
          background: 'linear-gradient(135deg, #00f3ff 0%, #b026ff 50%, #ff006e 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Future Directions
      </motion.h2>

      <div className="max-w-6xl w-full relative">
        {/* Roadmap Timeline */}
        <div className="relative">
          <motion.div
            className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-neon-blue via-neon-purple to-neon-pink"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            style={{ transformOrigin: 'top' }}
          />

          <div className="space-y-12">
            {directions.map((direction, i) => (
              <motion.div
                key={i}
                className={`flex items-center gap-8 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                initial={{ opacity: 0, x: i % 2 === 0 ? -100 : 100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + i * 0.3, type: 'spring' }}
              >
                <div className={`flex-1 ${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
                  <motion.div
                    className="bg-gray-800/80 p-6 rounded-xl border hover:scale-105 transition-transform"
                    style={{ borderColor: direction.color + '40' }}
                    whileHover={{ borderColor: direction.color }}
                  >
                    <div className="flex items-center gap-4" style={{ justifyContent: i % 2 === 0 ? 'flex-end' : 'flex-start' }}>
                      <motion.div
                        className="text-5xl"
                        animate={{ rotate: [0, 360] }}
                        transition={{ delay: 1.5 + i * 0.3, duration: 1 }}
                      >
                        {direction.icon}
                      </motion.div>
                      <h3 className="text-2xl font-bold" style={{ color: direction.color }}>
                        {direction.title}
                      </h3>
                    </div>
                    <p className="text-gray-300 mt-3">{direction.desc}</p>
                  </motion.div>
                </div>

                <motion.div
                  className="w-16 h-16 rounded-full flex items-center justify-center z-10 relative"
                  style={{ background: direction.color }}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1 + i * 0.3, type: 'spring' }}
                >
                  <motion.div
                    className="w-8 h-8 rounded-full bg-white"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ delay: 2 + i * 0.3, duration: 1, repeat: Infinity }}
                  />
                </motion.div>

                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Vision Statement */}
        <motion.div
          className="mt-16 bg-gradient-to-r from-gray-900/80 to-gray-800/80 p-8 rounded-2xl border border-neon-blue/40 text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5 }}
        >
          <motion.div
            className="text-5xl mb-4"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🚀
          </motion.div>
          <h3 className="text-3xl font-bold text-neon-blue mb-3">Vision for 2030</h3>
          <p className="text-xl text-gray-300">
            A world where Multi-Agent Systems seamlessly collaborate with humans, 
            operating transparently, ethically, and efficiently to solve complex global challenges.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
