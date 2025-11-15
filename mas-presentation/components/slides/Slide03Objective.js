'use client';

import { motion } from 'framer-motion';

export default function Slide03Objective() {
  return (
    <div className="w-full h-full flex items-center justify-center p-12">
      <div className="max-w-5xl w-full">
        <motion.h2
          className="text-6xl font-bold mb-12 text-center text-neon-purple text-glow"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Main Objective
        </motion.h2>

        <motion.div
          className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 p-10 rounded-2xl border border-neon-purple/40 backdrop-blur-sm"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <p className="text-3xl text-center text-gray-200 mb-12 leading-relaxed">
            Enable <span className="text-neon-blue font-bold">effective communication</span> between 
            multiple agents to achieve <span className="text-neon-green font-bold">coordinated problem-solving</span> and 
            <span className="text-neon-pink font-bold"> collective intelligence</span>
          </p>

          {/* Animated Network Diagram */}
          <div className="relative h-64 mt-8">
            <svg width="100%" height="100%" viewBox="0 0 800 250">
              {/* Central Hub */}
              <motion.circle
                cx="400"
                cy="125"
                r="40"
                fill="#b026ff"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.6, type: 'spring' }}
              />
              <motion.text
                x="400"
                y="135"
                textAnchor="middle"
                fill="white"
                fontSize="16"
                fontWeight="bold"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                MAS
              </motion.text>

              {/* Surrounding Agents */}
              {[
                { x: 200, y: 50, label: 'Agent 1', angle: 0 },
                { x: 600, y: 50, label: 'Agent 2', angle: 72 },
                { x: 650, y: 200, label: 'Agent 3', angle: 144 },
                { x: 400, y: 240, label: 'Agent 4', angle: 216 },
                { x: 150, y: 200, label: 'Agent 5', angle: 288 },
              ].map((agent, i) => (
                <g key={i}>
                  {/* Connection Line */}
                  <motion.line
                    x1="400"
                    y1="125"
                    x2={agent.x}
                    y2={agent.y}
                    stroke="#00f3ff"
                    strokeWidth="3"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.6 }}
                    transition={{ delay: 0.8 + i * 0.1, duration: 0.8 }}
                  />

                  {/* Animated Arrow */}
                  <motion.circle
                    cx="400"
                    cy="125"
                    r="5"
                    fill="#39ff14"
                    initial={{ opacity: 0 }}
                    animate={{
                      cx: [400, agent.x],
                      cy: [125, agent.y],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      delay: 1.5 + i * 0.2,
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 1,
                    }}
                  />

                  {/* Agent Node */}
                  <motion.circle
                    cx={agent.x}
                    cy={agent.y}
                    r="30"
                    fill="#1a1a2e"
                    stroke="#00f3ff"
                    strokeWidth="3"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.8 + i * 0.1, type: 'spring' }}
                  />
                  <motion.text
                    x={agent.x}
                    y={agent.y + 5}
                    textAnchor="middle"
                    fill="#00f3ff"
                    fontSize="12"
                    fontWeight="bold"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 + i * 0.1 }}
                  >
                    {agent.label}
                  </motion.text>
                </g>
              ))}
            </svg>
          </div>
        </motion.div>

        {/* Key Points */}
        <motion.div
          className="grid grid-cols-3 gap-6 mt-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
        >
          {[
            { icon: '🔄', title: 'Coordination', color: 'neon-blue' },
            { icon: '🧠', title: 'Intelligence', color: 'neon-purple' },
            { icon: '⚡', title: 'Efficiency', color: 'neon-green' },
          ].map((item, i) => (
            <motion.div
              key={i}
              className={`bg-gray-800/60 p-6 rounded-xl border border-${item.color}/30 text-center`}
              whileHover={{ scale: 1.05, borderColor: `var(--${item.color})` }}
              transition={{ delay: 1.7 + i * 0.1 }}
            >
              <div className="text-4xl mb-2">{item.icon}</div>
              <div className={`text-${item.color} font-semibold text-lg`}>{item.title}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
