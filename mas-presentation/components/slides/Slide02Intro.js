'use client';

import { motion } from 'framer-motion';

export default function Slide02Intro() {
  const agents = [
    { id: 1, x: 50, y: 50, delay: 0 },
    { id: 2, x: 150, y: 50, delay: 0.2 },
    { id: 3, x: 250, y: 50, delay: 0.4 },
    { id: 4, x: 100, y: 150, delay: 0.6 },
    { id: 5, x: 200, y: 150, delay: 0.8 },
  ];

  return (
    <div className="w-full h-full flex items-center justify-center p-12">
      <div className="max-w-6xl w-full grid grid-cols-2 gap-12 items-center">
        {/* Left: Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-6xl font-bold mb-6 text-neon-blue text-glow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            What is MAS?
          </motion.h2>
          
          <motion.div
            className="space-y-4 text-xl text-gray-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <p className="leading-relaxed">
              <span className="text-neon-purple font-semibold">Multi-Agent Systems (MAS)</span> are 
              computational systems where multiple intelligent agents interact and collaborate to 
              achieve individual or collective goals.
            </p>
            
            <motion.div
              className="bg-gray-800/50 p-6 rounded-lg border border-neon-blue/30 mt-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              <h3 className="text-2xl font-semibold text-neon-green mb-3">Key Characteristics:</h3>
              <ul className="space-y-2 text-lg">
                <li className="flex items-start">
                  <span className="text-neon-blue mr-2">•</span>
                  <span>Autonomous decision-making capabilities</span>
                </li>
                <li className="flex items-start">
                  <span className="text-neon-blue mr-2">•</span>
                  <span>Distributed problem-solving</span>
                </li>
                <li className="flex items-start">
                  <span className="text-neon-blue mr-2">•</span>
                  <span>Communication and coordination</span>
                </li>
                <li className="flex items-start">
                  <span className="text-neon-blue mr-2">•</span>
                  <span>Collective intelligence emergence</span>
                </li>
              </ul>
            </motion.div>

            <motion.p
              className="text-neon-pink font-semibold mt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              Relevance: Social AI, Robotics, Distributed Computing, Smart Cities
            </motion.p>
          </motion.div>
        </motion.div>

        {/* Right: Animated Agent Network */}
        <motion.div
          className="relative h-96"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <svg width="100%" height="100%" viewBox="0 0 300 200">
            {/* Connection Lines */}
            {agents.map((agent, i) =>
              agents.slice(i + 1).map((otherAgent, j) => (
                <motion.line
                  key={`${i}-${j}`}
                  x1={agent.x}
                  y1={agent.y}
                  x2={otherAgent.x}
                  y2={otherAgent.y}
                  stroke="#00f3ff"
                  strokeWidth="2"
                  opacity="0.3"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{
                    duration: 1.5,
                    delay: agent.delay + 0.5,
                  }}
                />
              ))
            )}

            {/* Agent Nodes */}
            {agents.map((agent) => (
              <g key={agent.id}>
                <motion.circle
                  cx={agent.x}
                  cy={agent.y}
                  r="20"
                  fill="#1a1a2e"
                  stroke="#00f3ff"
                  strokeWidth="3"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    delay: agent.delay,
                    type: 'spring',
                    stiffness: 200,
                  }}
                />
                <motion.circle
                  cx={agent.x}
                  cy={agent.y}
                  r="20"
                  fill="none"
                  stroke="#00f3ff"
                  strokeWidth="2"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 0, 0.5],
                  }}
                  transition={{
                    delay: agent.delay + 1,
                    duration: 2,
                    repeat: Infinity,
                  }}
                />
                <motion.text
                  x={agent.x}
                  y={agent.y + 5}
                  textAnchor="middle"
                  fill="#00f3ff"
                  fontSize="14"
                  fontWeight="bold"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: agent.delay + 0.5 }}
                >
                  A{agent.id}
                </motion.text>
              </g>
            ))}
          </svg>

          {/* Floating Data Packets */}
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 bg-neon-purple rounded-full"
              initial={{ x: 50, y: 50 }}
              animate={{
                x: [50, 150, 250, 200, 100, 50],
                y: [50, 50, 50, 150, 150, 50],
              }}
              transition={{
                duration: 6,
                delay: i * 2,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
