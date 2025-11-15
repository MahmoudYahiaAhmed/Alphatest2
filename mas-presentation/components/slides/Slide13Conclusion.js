'use client';

import { motion } from 'framer-motion';

export default function Slide13Conclusion() {
  return (
    <div className="w-full h-full flex items-center justify-center p-12">
      <div className="max-w-5xl w-full">
        <motion.h2
          className="text-6xl font-bold mb-12 text-center text-neon-blue text-glow"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring' }}
        >
          Key Insights
        </motion.h2>

        <div className="grid grid-cols-3 gap-8 mb-12">
          {[
            { icon: '🔄', title: 'Coordination', desc: 'Enables seamless agent collaboration', color: '#00f3ff' },
            { icon: '🧩', title: 'Problem-Solving', desc: 'Distributed intelligence tackles complexity', color: '#b026ff' },
            { icon: '🧠', title: 'Collective Intelligence', desc: 'Emergent capabilities beyond individual agents', color: '#39ff14' },
          ].map((insight, i) => (
            <motion.div
              key={i}
              className="bg-gray-800/60 p-6 rounded-xl border text-center"
              style={{ borderColor: insight.color + '40' }}
              initial={{ opacity: 0, y: 50, rotateX: -90 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: 0.3 + i * 0.2, type: 'spring' }}
              whileHover={{ scale: 1.1, borderColor: insight.color }}
            >
              <motion.div
                className="text-6xl mb-4"
                animate={{ rotate: [0, 360] }}
                transition={{ delay: 1 + i * 0.3, duration: 1 }}
              >
                {insight.icon}
              </motion.div>
              <h3 className="text-2xl font-bold mb-2" style={{ color: insight.color }}>
                {insight.title}
              </h3>
              <p className="text-gray-400 text-sm">{insight.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="relative h-64 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <svg width="100%" height="100%" viewBox="0 0 800 250">
            {/* Central Network Visualization */}
            <motion.circle
              cx="400"
              cy="125"
              r="50"
              fill="none"
              stroke="#00f3ff"
              strokeWidth="3"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.2, type: 'spring' }}
            />
            <motion.text
              x="400"
              y="135"
              textAnchor="middle"
              fill="#00f3ff"
              fontSize="20"
              fontWeight="bold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              MAS
            </motion.text>

            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
              const rad = (angle * Math.PI) / 180;
              const x = 400 + Math.cos(rad) * 150;
              const y = 125 + Math.sin(rad) * 80;
              return (
                <g key={i}>
                  <motion.line
                    x1="400"
                    y1="125"
                    x2={x}
                    y2={y}
                    stroke="#00f3ff"
                    strokeWidth="2"
                    opacity="0.4"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 1.3 + i * 0.05 }}
                  />
                  <motion.circle
                    cx={x}
                    cy={y}
                    r="15"
                    fill="#b026ff"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1.5 + i * 0.05, type: 'spring' }}
                  />
                  <motion.circle
                    cx={x}
                    cy={y}
                    r="15"
                    fill="none"
                    stroke="#39ff14"
                    strokeWidth="2"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{
                      scale: [1, 2, 1],
                      opacity: [0.8, 0, 0.8],
                    }}
                    transition={{
                      delay: 2 + i * 0.1,
                      duration: 2,
                      repeat: Infinity,
                    }}
                  />
                </g>
              );
            })}
          </svg>
        </motion.div>

        <motion.div
          className="bg-gradient-to-r from-gray-900/90 to-gray-800/90 p-8 rounded-2xl border border-neon-purple/40 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2 }}
        >
          <p className="text-2xl text-gray-200 leading-relaxed">
            <span className="text-neon-blue font-bold">Communication</span> is the cornerstone of 
            Multi-Agent Systems, enabling <span className="text-neon-green font-bold">coordination</span>, 
            <span className="text-neon-purple font-bold"> distributed problem-solving</span>, and the emergence of 
            <span className="text-neon-pink font-bold"> collective intelligence</span> that surpasses individual capabilities.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
