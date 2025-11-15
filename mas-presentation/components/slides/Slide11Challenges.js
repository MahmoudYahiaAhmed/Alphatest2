'use client';

import { motion } from 'framer-motion';

export default function Slide11Challenges() {
  const challenges = [
    {
      title: 'Interpretability',
      icon: '🔍',
      desc: 'Understanding agent decision-making processes',
      color: '#00f3ff',
      concerns: ['Black box problem', 'Complex interactions', 'Debugging difficulty'],
    },
    {
      title: 'Security',
      icon: '🔒',
      desc: 'Protecting against malicious agents and attacks',
      color: '#b026ff',
      concerns: ['Data breaches', 'Agent manipulation', 'Network vulnerabilities'],
    },
    {
      title: 'Bias & Control',
      icon: '⚖️',
      desc: 'Ensuring fairness and maintaining human oversight',
      color: '#ff006e',
      concerns: ['Algorithmic bias', 'Loss of control', 'Unintended behaviors'],
    },
    {
      title: 'Transparency',
      icon: '👁️',
      desc: 'Making agent actions visible and accountable',
      color: '#39ff14',
      concerns: ['Audit trails', 'Explainability', 'Regulatory compliance'],
    },
  ];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-12">
      <motion.h2
        className="text-6xl font-bold mb-12 text-center text-neon-pink text-glow"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Challenges & Ethical Issues
      </motion.h2>

      <div className="grid grid-cols-2 gap-8 max-w-6xl w-full">
        {challenges.map((challenge, i) => (
          <motion.div
            key={i}
            className="bg-gray-800/60 p-6 rounded-xl border border-gray-700 hover:border-opacity-100 transition-all relative overflow-hidden"
            style={{ borderColor: challenge.color + '40' }}
            initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ delay: 0.2 + i * 0.15, type: 'spring' }}
            whileHover={{ scale: 1.05, borderColor: challenge.color }}
          >
            <motion.div
              className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-20"
              style={{ background: challenge.color }}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            />

            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-4">
                <motion.div
                  className="text-5xl"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ delay: 1 + i * 0.2, duration: 0.5 }}
                >
                  {challenge.icon}
                </motion.div>
                <h3 className="text-2xl font-bold" style={{ color: challenge.color }}>
                  {challenge.title}
                </h3>
              </div>

              <p className="text-gray-300 mb-4">{challenge.desc}</p>

              <div className="space-y-2">
                <p className="text-sm font-semibold text-gray-400">Key Concerns:</p>
                {challenge.concerns.map((concern, j) => (
                  <motion.div
                    key={j}
                    className="flex items-center gap-2 text-sm text-gray-400"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + i * 0.15 + j * 0.1 }}
                  >
                    <motion.div
                      className="w-2 h-2 rounded-full"
                      style={{ background: challenge.color }}
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ delay: 1.5 + j * 0.2, duration: 0.5 }}
                    />
                    <span>{concern}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="mt-12 bg-gray-900/80 p-6 rounded-xl border border-yellow-500/40 max-w-4xl w-full"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <div className="flex items-center gap-4">
          <motion.div
            className="text-4xl"
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ⚠️
          </motion.div>
          <div>
            <h3 className="text-xl font-bold text-yellow-500 mb-2">Critical Consideration</h3>
            <p className="text-gray-300">
              As MAS becomes more prevalent, addressing these challenges through robust governance frameworks, 
              ethical guidelines, and technical safeguards is essential for responsible deployment.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
