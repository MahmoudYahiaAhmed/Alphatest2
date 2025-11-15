'use client';

import { motion } from 'framer-motion';

export default function Slide14Recap() {
  const applications = [
    { icon: '🏭', title: 'Smart Factories', color: '#00f3ff' },
    { icon: '🚗', title: 'Autonomous Vehicles', color: '#39ff14' },
    { icon: '🏙️', title: 'Smart Cities', color: '#b026ff' },
    { icon: '🏥', title: 'Healthcare', color: '#ff006e' },
    { icon: '💰', title: 'Finance', color: '#ffd700' },
    { icon: '🌾', title: 'Agriculture', color: '#7fff00' },
    { icon: '🎓', title: 'Education', color: '#ff69b4' },
    { icon: '🛡️', title: 'Security', color: '#ff4500' },
  ];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-12">
      <motion.h2
        className="text-6xl font-bold mb-12 text-center text-neon-purple text-glow"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Applications Recap
      </motion.h2>

      <motion.p
        className="text-2xl text-gray-300 text-center mb-12 max-w-4xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Multi-Agent Systems are transforming industries worldwide through 
        <span className="text-neon-blue font-semibold"> intelligent coordination</span> and 
        <span className="text-neon-green font-semibold"> autonomous decision-making</span>
      </motion.p>

      <div className="grid grid-cols-4 gap-6 max-w-6xl w-full">
        {applications.map((app, i) => (
          <motion.div
            key={i}
            className="bg-gray-800/60 p-6 rounded-xl border border-gray-700 hover:border-opacity-100 transition-all text-center relative overflow-hidden group"
            style={{ borderColor: app.color + '30' }}
            initial={{ opacity: 0, scale: 0, rotate: -180 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{
              delay: 0.5 + i * 0.1,
              type: 'spring',
              stiffness: 200,
            }}
            whileHover={{
              scale: 1.15,
              borderColor: app.color,
              zIndex: 10,
            }}
          >
            <motion.div
              className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity"
              style={{ background: app.color }}
            />

            <motion.div
              className="text-6xl mb-3 relative z-10"
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                delay: 1 + i * 0.1,
                duration: 2,
                repeat: Infinity,
                repeatType: 'reverse',
              }}
            >
              {app.icon}
            </motion.div>

            <h3
              className="text-lg font-bold relative z-10"
              style={{ color: app.color }}
            >
              {app.title}
            </h3>

            <motion.div
              className="absolute bottom-0 left-0 right-0 h-1"
              style={{ background: app.color }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.8 + i * 0.1, duration: 0.5 }}
            />
          </motion.div>
        ))}
      </div>

      <motion.div
        className="mt-12 grid grid-cols-3 gap-6 max-w-5xl w-full"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
      >
        {[
          { value: '10B+', label: 'Connected Devices', color: '#00f3ff' },
          { value: '85%', label: 'Efficiency Gain', color: '#39ff14' },
          { value: '2030', label: 'Market Maturity', color: '#b026ff' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            className="bg-gray-900/80 p-6 rounded-xl border text-center"
            style={{ borderColor: stat.color + '40' }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.8 + i * 0.2, type: 'spring' }}
          >
            <motion.div
              className="text-5xl font-bold mb-2"
              style={{ color: stat.color }}
              animate={{ scale: [1, 1.1, 1] }}
              transition={{
                delay: 2.2 + i * 0.2,
                duration: 1,
                repeat: Infinity,
                repeatType: 'reverse',
              }}
            >
              {stat.value}
            </motion.div>
            <div className="text-gray-400">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
