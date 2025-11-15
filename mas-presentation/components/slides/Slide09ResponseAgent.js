'use client';

import { motion } from 'framer-motion';

export default function Slide09ResponseAgent() {
  return (
    <div className="w-full h-full flex items-center justify-center p-12">
      <div className="max-w-6xl w-full grid grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h2 className="text-5xl font-bold mb-6 text-neon-purple text-glow">Response Generation Agent</h2>
          <p className="text-2xl text-gray-300 mb-8">
            Synthesizes all processed information to generate a 
            <span className="text-neon-blue font-bold"> coherent</span>, 
            <span className="text-neon-green font-bold"> accurate</span>, and 
            <span className="text-neon-pink font-bold"> user-friendly</span> response.
          </p>

          <div className="bg-gray-800/60 p-6 rounded-xl border border-neon-purple/30">
            <h3 className="text-xl font-semibold text-neon-purple mb-4">Capabilities:</h3>
            <ul className="space-y-3">
              {[
                'Natural language generation',
                'Context-aware formatting',
                'Multi-modal output support',
                'Personalization & adaptation',
              ].map((item, i) => (
                <motion.li
                  key={i}
                  className="flex items-center gap-3 text-gray-300"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  <span className="text-neon-purple text-xl">▸</span>
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>

        <motion.div
          className="relative h-96"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <svg width="100%" height="100%" viewBox="0 0 400 400">
            {[
              { x: 80, y: 80, label: 'Data', color: '#00f3ff' },
              { x: 320, y: 80, label: 'Context', color: '#39ff14' },
              { x: 80, y: 200, label: 'Rules', color: '#b026ff' },
              { x: 320, y: 200, label: 'Format', color: '#ff006e' },
            ].map((input, i) => (
              <g key={i}>
                <motion.circle
                  cx={input.x}
                  cy={input.y}
                  r="30"
                  fill="#1a1a2e"
                  stroke={input.color}
                  strokeWidth="3"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.1, type: 'spring' }}
                />
                <text x={input.x} y={input.y + 5} textAnchor="middle" fill={input.color} fontSize="12" fontWeight="bold">
                  {input.label}
                </text>
                <motion.line
                  x1={input.x}
                  y1={input.y + 30}
                  x2="200"
                  y2="180"
                  stroke={input.color}
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                />
              </g>
            ))}

            <motion.circle
              cx="200"
              cy="200"
              r="50"
              fill="#b026ff"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.2, type: 'spring' }}
            />
            <text x="200" y="195" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">Response</text>
            <text x="200" y="210" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">Generator</text>

            <motion.line
              x1="200"
              y1="250"
              x2="200"
              y2="300"
              stroke="#00f3ff"
              strokeWidth="4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 1.5 }}
            />
            <motion.polygon
              points="195,300 205,300 200,310"
              fill="#00f3ff"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8 }}
            />

            <motion.rect
              x="100"
              y="320"
              width="200"
              height="60"
              rx="10"
              fill="#1a1a2e"
              stroke="#00f3ff"
              strokeWidth="3"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 2, type: 'spring' }}
            />
            <motion.text
              x="200"
              y="345"
              textAnchor="middle"
              fill="#00f3ff"
              fontSize="14"
              fontWeight="bold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.3 }}
            >
              Final Response
            </motion.text>
            <motion.text
              x="200"
              y="365"
              textAnchor="middle"
              fill="#39ff14"
              fontSize="12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.5 }}
            >
              to User
            </motion.text>
          </svg>
        </motion.div>
      </div>
    </div>
  );
}
