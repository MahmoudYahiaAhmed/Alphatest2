'use client';

import { motion } from 'framer-motion';

export default function Slide10Applications() {
  const applications = [
    { title: 'Smart Factories', icon: '🏭', desc: 'Automated manufacturing with robot coordination', color: 'neon-blue' },
    { title: 'Autonomous Vehicles', icon: '🚗', desc: 'Self-driving cars communicating in real-time', color: 'neon-green' },
    { title: 'Smart Cities', icon: '🏙️', desc: 'Traffic management and resource optimization', color: 'neon-purple' },
    { title: 'Healthcare Systems', icon: '🏥', desc: 'Coordinated patient care and diagnostics', color: 'neon-pink' },
  ];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-12">
      <motion.h2
        className="text-6xl font-bold mb-12 text-center text-neon-blue text-glow"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Applications & Case Studies
      </motion.h2>

      <div className="grid grid-cols-2 gap-8 max-w-6xl w-full mb-12">
        {applications.map((app, i) => (
          <motion.div
            key={i}
            className={`bg-gray-800/60 p-8 rounded-xl border border-${app.color}/30 hover:border-${app.color} transition-all`}
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.15, type: 'spring' }}
            whileHover={{ scale: 1.05, y: -10 }}
          >
            <motion.div
              className="text-6xl mb-4 text-center"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ delay: 1 + i * 0.2, duration: 0.5 }}
            >
              {app.icon}
            </motion.div>
            <h3 className={`text-2xl font-bold text-${app.color} mb-3 text-center`}>{app.title}</h3>
            <p className="text-gray-300 text-center">{app.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="bg-gray-900/80 p-8 rounded-xl border border-neon-blue/40 max-w-4xl w-full"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <h3 className="text-2xl font-semibold text-neon-green mb-4 text-center">Featured Case Study</h3>
        <div className="grid grid-cols-2 gap-6 items-center">
          <div>
            <h4 className="text-xl font-bold text-neon-blue mb-2">Hyundai Smart Factory</h4>
            <p className="text-gray-300 mb-4">
              Robots work autonomously, communicating in real-time to optimize assembly line efficiency, 
              reduce errors, and adapt to production changes dynamically.
            </p>
            <div className="flex gap-2 flex-wrap">
              {['Coordination', 'Efficiency', 'Adaptability'].map((tag, i) => (
                <span key={i} className="px-3 py-1 bg-neon-blue/20 text-neon-blue rounded-full text-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <motion.div
            className="bg-gray-800 rounded-lg p-6 flex items-center justify-center h-48"
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="text-center">
              <div className="text-6xl mb-2">🤖</div>
              <p className="text-neon-blue text-sm">Autonomous Robot Network</p>
              <p className="text-gray-500 text-xs mt-2">Real-time Communication</p>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.p
        className="text-gray-500 text-sm mt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        Resources: Hyundai Motor Group, Tesla Autopilot, Singapore Smart Nation Initiative
      </motion.p>
    </div>
  );
}
