'use client';

import { motion } from 'framer-motion';

export default function Slide04InterfaceAgent() {
  return (
    <div className="w-full h-full flex items-center justify-center p-12">
      <div className="max-w-6xl w-full grid grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl font-bold mb-6 text-neon-blue text-glow">Interface Agent</h2>
          <p className="text-2xl text-gray-300 mb-6">
            The <span className="text-neon-purple font-semibold">first point of contact</span> that receives 
            user input and categorizes it for processing.
          </p>
          
          <div className="space-y-4 text-lg text-gray-400">
            <div className="flex items-start gap-3">
              <span className="text-neon-green text-2xl">✓</span>
              <span>Accepts natural language input</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-neon-green text-2xl">✓</span>
              <span>Categorizes request type</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-neon-green text-2xl">✓</span>
              <span>Routes to appropriate agents</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="relative h-96"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
        >
          <svg width="100%" height="100%" viewBox="0 0 400 400">
            {/* User Input */}
            <motion.g
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <rect x="20" y="150" width="100" height="60" rx="10" fill="#1a1a2e" stroke="#00f3ff" strokeWidth="2" />
              <text x="70" y="185" textAnchor="middle" fill="#00f3ff" fontSize="14">User Input</text>
            </motion.g>

            {/* Arrow to Interface Agent */}
            <motion.line
              x1="120"
              y1="180"
              x2="170"
              y2="180"
              stroke="#39ff14"
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
            />
            <motion.polygon
              points="170,175 180,180 170,185"
              fill="#39ff14"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            />

            {/* Interface Agent */}
            <motion.g
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.8, type: 'spring' }}
            >
              <circle cx="220" cy="180" r="40" fill="#b026ff" />
              <text x="220" y="185" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">Interface</text>
              <text x="220" y="200" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">Agent</text>
            </motion.g>

            {/* Output Arrows */}
            {[
              { x: 320, y: 100, label: 'Category A' },
              { x: 320, y: 180, label: 'Category B' },
              { x: 320, y: 260, label: 'Category C' },
            ].map((output, i) => (
              <g key={i}>
                <motion.line
                  x1="260"
                  y1="180"
                  x2={output.x - 60}
                  y2={output.y}
                  stroke="#00f3ff"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 1.5 + i * 0.2, duration: 0.5 }}
                />
                <motion.rect
                  x={output.x - 60}
                  y={output.y - 20}
                  width="80"
                  height="40"
                  rx="8"
                  fill="#1a1a2e"
                  stroke="#00f3ff"
                  strokeWidth="2"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 2 + i * 0.2, type: 'spring' }}
                />
                <motion.text
                  x={output.x}
                  y={output.y + 5}
                  textAnchor="middle"
                  fill="#00f3ff"
                  fontSize="11"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2.3 + i * 0.2 }}
                >
                  {output.label}
                </motion.text>
              </g>
            ))}
          </svg>
        </motion.div>
      </div>
    </div>
  );
}
