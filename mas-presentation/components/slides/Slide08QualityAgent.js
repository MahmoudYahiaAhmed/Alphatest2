'use client';

import { motion } from 'framer-motion';

export default function Slide08QualityAgent() {
  return (
    <div className="w-full h-full flex items-center justify-center p-12">
      <div className="max-w-6xl w-full">
        <motion.h2
          className="text-5xl font-bold mb-8 text-center text-neon-green text-glow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Quality Check Agent
        </motion.h2>

        <div className="grid grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="bg-gray-800/60 p-8 rounded-xl border border-neon-green/30">
              <p className="text-2xl text-gray-300 mb-6">
                Validates and verifies the <span className="text-neon-green font-bold">correctness</span>, 
                <span className="text-neon-blue font-bold"> accuracy</span>, and 
                <span className="text-neon-purple font-bold"> completeness</span> of retrieved information.
              </p>

              <div className="space-y-4 mt-8">
                {[
                  { label: 'Accuracy Check', color: 'neon-green', icon: '✓' },
                  { label: 'Consistency Validation', color: 'neon-blue', icon: '✓' },
                  { label: 'Completeness Review', color: 'neon-purple', icon: '✓' },
                  { label: 'Error Detection', color: 'neon-pink', icon: '✓' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    className={`flex items-center gap-4 bg-gray-900/50 p-4 rounded-lg border border-${item.color}/20`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + i * 0.15 }}
                  >
                    <motion.div
                      className={`w-10 h-10 rounded-full bg-${item.color}/20 flex items-center justify-center text-${item.color} text-2xl font-bold`}
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ delay: 1 + i * 0.2, duration: 0.5 }}
                    >
                      {item.icon}
                    </motion.div>
                    <span className="text-lg text-gray-300">{item.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="relative h-96 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <svg width="100%" height="100%" viewBox="0 0 400 400">
              <motion.rect
                x="100"
                y="80"
                width="200"
                height="80"
                rx="10"
                fill="#1a1a2e"
                stroke="#00f3ff"
                strokeWidth="3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              />
              <text x="200" y="125" textAnchor="middle" fill="#00f3ff" fontSize="16">Input Data</text>

              <motion.line
                x1="200"
                y1="160"
                x2="200"
                y2="200"
                stroke="#00f3ff"
                strokeWidth="3"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 1 }}
              />

              <motion.circle
                cx="200"
                cy="240"
                r="50"
                fill="#39ff14"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.2, type: 'spring' }}
              />
              <text x="200" y="235" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">Quality</text>
              <text x="200" y="250" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">Check</text>

              {[
                { x: 80, y: 320, result: '✓', color: '#39ff14', label: 'Valid' },
                { x: 320, y: 320, result: '✗', color: '#ff006e', label: 'Invalid' },
              ].map((output, i) => (
                <g key={i}>
                  <motion.line
                    x1="200"
                    y1="290"
                    x2={output.x}
                    y2={output.y - 30}
                    stroke={output.color}
                    strokeWidth="3"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 1.5 + i * 0.3 }}
                  />
                  <motion.circle
                    cx={output.x}
                    cy={output.y}
                    r="35"
                    fill={output.color}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1.8 + i * 0.3, type: 'spring' }}
                  />
                  <text
                    x={output.x}
                    y={output.y + 10}
                    textAnchor="middle"
                    fill="white"
                    fontSize="24"
                    fontWeight="bold"
                  >
                    {output.result}
                  </text>
                  <motion.text
                    x={output.x}
                    y={output.y + 55}
                    textAnchor="middle"
                    fill={output.color}
                    fontSize="14"
                    fontWeight="bold"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.1 + i * 0.3 }}
                  >
                    {output.label}
                  </motion.text>
                </g>
              ))}
            </svg>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
