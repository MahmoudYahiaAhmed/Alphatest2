'use client';

import { motion } from 'framer-motion';

export default function Slide07RetrievalAgent() {
  return (
    <div className="w-full h-full flex items-center justify-center p-12">
      <div className="max-w-6xl w-full grid grid-cols-2 gap-12 items-center">
        <motion.div
          className="relative h-96"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <svg width="100%" height="100%" viewBox="0 0 400 400">
            <motion.circle
              cx="200"
              cy="200"
              r="60"
              fill="#00f3ff"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring' }}
            />
            <text x="200" y="195" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">Retrieval</text>
            <text x="200" y="210" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">Agent</text>

            {[0, 60, 120, 180, 240, 300].map((angle, i) => {
              const rad = (angle * Math.PI) / 180;
              const x = 200 + Math.cos(rad) * 120;
              const y = 200 + Math.sin(rad) * 120;
              return (
                <g key={i}>
                  <motion.line
                    x1="200"
                    y1="200"
                    x2={x}
                    y2={y}
                    stroke="#00f3ff"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  />
                  <motion.circle
                    cx={x}
                    cy={y}
                    r="25"
                    fill="#1a1a2e"
                    stroke="#39ff14"
                    strokeWidth="2"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.8 + i * 0.1, type: 'spring' }}
                  />
                  <text x={x} y={y + 5} textAnchor="middle" fill="#39ff14" fontSize="20">📊</text>
                  <motion.circle
                    cx="200"
                    cy="200"
                    r="10"
                    fill="#39ff14"
                    initial={{ opacity: 0 }}
                    animate={{
                      cx: [200, x],
                      cy: [200, y],
                      opacity: [1, 0],
                    }}
                    transition={{
                      delay: 1.5 + i * 0.5,
                      duration: 1,
                      repeat: Infinity,
                      repeatDelay: 2,
                    }}
                  />
                </g>
              );
            })}
          </svg>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-5xl font-bold mb-6 text-neon-blue text-glow">Information Retrieval Agent</h2>
          <p className="text-2xl text-gray-300 mb-8">
            Fetches required information from various <span className="text-neon-green font-semibold">data sources</span> and 
            <span className="text-neon-purple font-semibold"> knowledge bases</span>.
          </p>

          <div className="space-y-4">
            {[
              { icon: '🗄️', title: 'Database Access', desc: 'Query structured data' },
              { icon: '🌐', title: 'API Integration', desc: 'External service calls' },
              { icon: '📚', title: 'Knowledge Base', desc: 'Retrieve stored knowledge' },
              { icon: '🔍', title: 'Search & Filter', desc: 'Find relevant information' },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="flex items-start gap-4 bg-gray-800/60 p-4 rounded-lg border border-neon-blue/20"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                whileHover={{ scale: 1.02, borderColor: '#00f3ff' }}
              >
                <div className="text-3xl">{item.icon}</div>
                <div>
                  <div className="text-neon-blue font-semibold text-lg">{item.title}</div>
                  <div className="text-gray-400 text-sm">{item.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
