'use client';

import { motion } from 'framer-motion';

export default function Slide05InformationAgent() {
  const keywords = ['AI', 'Communication', 'Agents', 'Systems', 'Data', 'Intelligence'];

  return (
    <div className="w-full h-full flex items-center justify-center p-12">
      <div className="max-w-6xl w-full">
        <motion.h2
          className="text-5xl font-bold mb-8 text-center text-neon-green text-glow"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Information Agent
        </motion.h2>

        <div className="grid grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="bg-gray-800/60 p-8 rounded-xl border border-neon-green/30">
              <h3 className="text-3xl font-semibold text-neon-green mb-4">Role:</h3>
              <p className="text-xl text-gray-300 mb-6">
                Extracts and identifies <span className="text-neon-blue font-semibold">key information</span> and 
                <span className="text-neon-purple font-semibold"> keywords</span> from processed input.
              </p>

              <h3 className="text-2xl font-semibold text-neon-green mb-3">Functions:</h3>
              <ul className="space-y-3 text-lg text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-neon-blue">→</span>
                  <span>Natural Language Processing (NLP)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-neon-blue">→</span>
                  <span>Keyword extraction</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-neon-blue">→</span>
                  <span>Entity recognition</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-neon-blue">→</span>
                  <span>Context analysis</span>
                </li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            className="relative h-96 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            {/* Central Document */}
            <motion.div
              className="absolute w-40 h-52 bg-gray-800 border-2 border-neon-green rounded-lg flex items-center justify-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.7, type: 'spring' }}
            >
              <div className="text-center">
                <div className="text-4xl mb-2">📄</div>
                <div className="text-neon-green text-sm">Input Text</div>
              </div>
            </motion.div>

            {/* Extracted Keywords */}
            {keywords.map((keyword, i) => {
              const angle = (i * 60 * Math.PI) / 180;
              const radius = 140;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;

              return (
                <motion.div
                  key={i}
                  className="absolute bg-neon-blue/20 border border-neon-blue px-4 py-2 rounded-full text-neon-blue font-semibold"
                  style={{
                    left: '50%',
                    top: '50%',
                  }}
                  initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
                  animate={{
                    x: x,
                    y: y,
                    opacity: 1,
                    scale: 1,
                  }}
                  transition={{
                    delay: 1 + i * 0.15,
                    type: 'spring',
                    stiffness: 100,
                  }}
                >
                  {keyword}
                </motion.div>
              );
            })}

            {/* Connecting Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 400">
              {keywords.map((_, i) => {
                const angle = (i * 60 * Math.PI) / 180;
                const radius = 140;
                const x = 200 + Math.cos(angle) * radius;
                const y = 200 + Math.sin(angle) * radius;

                return (
                  <motion.line
                    key={i}
                    x1="200"
                    y1="200"
                    x2={x}
                    y2={y}
                    stroke="#00f3ff"
                    strokeWidth="1"
                    opacity="0.3"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 1 + i * 0.15, duration: 0.5 }}
                  />
                );
              })}
            </svg>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
