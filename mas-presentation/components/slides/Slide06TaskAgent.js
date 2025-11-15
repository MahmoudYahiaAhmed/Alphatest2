'use client';

import { motion } from 'framer-motion';

export default function Slide06TaskAgent() {
  return (
    <div className="w-full h-full flex items-center justify-center p-12">
      <div className="max-w-6xl w-full">
        <motion.h2
          className="text-5xl font-bold mb-8 text-center text-neon-pink text-glow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Task Agent (Orchestrator)
        </motion.h2>

        <div className="grid grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="bg-gray-800/60 p-8 rounded-xl border border-neon-pink/30">
              <p className="text-2xl text-gray-300 mb-6">
                The <span className="text-neon-pink font-bold">orchestrator</span> that divides complex tasks 
                into subtasks and assigns them to specialized agents.
              </p>
              <div className="space-y-4">
                {['Task Decomposition', 'Agent Assignment', 'Load Balancing', 'Priority Management'].map((item, i) => (
                  <motion.div
                    key={i}
                    className="flex items-center gap-3 bg-gray-900/50 p-4 rounded-lg"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                  >
                    <div className="w-8 h-8 rounded-full bg-neon-pink/20 flex items-center justify-center text-neon-pink font-bold">
                      {i + 1}
                    </div>
                    <span className="text-lg text-gray-300">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="relative h-96"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <svg width="100%" height="100%" viewBox="0 0 400 400">
              <motion.circle
                cx="200"
                cy="100"
                r="50"
                fill="#ff006e"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.7, type: 'spring' }}
              />
              <text x="200" y="105" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">Task Agent</text>

              {[
                { x: 80, y: 280, label: 'Agent A', task: 'Task 1' },
                { x: 200, y: 280, label: 'Agent B', task: 'Task 2' },
                { x: 320, y: 280, label: 'Agent C', task: 'Task 3' },
              ].map((agent, i) => (
                <g key={i}>
                  <motion.line
                    x1="200"
                    y1="150"
                    x2={agent.x}
                    y2="230"
                    stroke="#00f3ff"
                    strokeWidth="3"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 1 + i * 0.2 }}
                  />
                  <motion.circle
                    cx="200"
                    cy="150"
                    r="8"
                    fill="#39ff14"
                    initial={{ opacity: 0 }}
                    animate={{
                      cx: [200, agent.x],
                      cy: [150, 230],
                      opacity: [1, 0],
                    }}
                    transition={{
                      delay: 1.5 + i * 0.3,
                      duration: 1.5,
                      repeat: Infinity,
                      repeatDelay: 2,
                    }}
                  />
                  <motion.circle
                    cx={agent.x}
                    cy="280"
                    r="40"
                    fill="#1a1a2e"
                    stroke="#00f3ff"
                    strokeWidth="3"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1.2 + i * 0.2, type: 'spring' }}
                  />
                  <text x={agent.x} y="285" textAnchor="middle" fill="#00f3ff" fontSize="12">{agent.label}</text>
                  <motion.text
                    x={agent.x}
                    y="320"
                    textAnchor="middle"
                    fill="#39ff14"
                    fontSize="10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.8 + i * 0.2 }}
                  >
                    {agent.task}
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
