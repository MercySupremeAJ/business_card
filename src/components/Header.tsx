import { motion } from 'framer-motion';

interface HeaderProps {
  isDark: boolean;
}

/**
 * Header Component
 * 
 * Displays the main profile information:
 * - Profile avatar with 3D effect
 * - Name and job title
 * - Brief tagline
 * - Animated intro
 * 
 * Features:
 * - Floating animation on the avatar
 * - Glassmorphism background
 * - Gradient text for emphasis
 * - Responsive design
 */
export default function Header({ isDark }: HeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-center mb-8"
    >
      {/* Profile Avatar with floating animation */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="mb-6 inline-block"
      >
        <div
          className={`
            w-32 h-32 rounded-full
            bg-gradient-to-br from-rose-400 to-pink-600
            p-1 shadow-lg
            ${isDark ? 'shadow-rose-500/50' : 'shadow-rose-400/30'}
          `}
        >
          {/* Inner avatar circle */}
          <div className="w-full h-full rounded-full bg-gradient-to-br from-rose-300 to-pink-500 flex items-center justify-center">
            <span className="text-5xl font-bold text-white">✨</span>
          </div>
        </div>
      </motion.div>

      {/* Name with gradient effect */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        <h1
          className={`
            text-4xl md:text-5xl font-bold mb-2
            bg-gradient-to-r from-rose-300 via-pink-300 to-rose-400
            bg-clip-text text-transparent
          `}
        >
          Sarah Johnson
        </h1>
      </motion.div>

      {/* Job Title */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        <p className="text-xl text-rose-200 font-semibold mb-3">
          Creative Designer & Brand Strategist
        </p>
      </motion.div>

      {/* Tagline */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
      >
        <p className={`
          text-sm md:text-base
          ${isDark ? 'text-slate-300' : 'text-slate-200'}
        `}>
          Crafting beautiful digital experiences with passion and precision
        </p>
      </motion.div>
    </motion.div>
  );
}
