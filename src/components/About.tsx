import { motion } from 'framer-motion';

interface AboutProps {
  isDark: boolean;
}

/**
 * About Component
 * 
 * Displays professional bio and achievements:
 * - Professional summary
 * - Key achievements/stats
 * - Professional highlights
 * 
 * Features:
 * - Glassmorphism card design
 * - Staggered animation for text sections
 * - Responsive grid layout
 * - Semi-transparent backdrop blur effect
 */
export default function About({ isDark }: AboutProps) {
  // Define achievements as key statistics
  const achievements = [
    { number: '50+', label: 'Projects Completed', delay: 0 },
    { number: '5+', label: 'Years Experience', delay: 0.1 },
    { number: '100+', label: 'Happy Clients', delay: 0.2 },
  ];

  /**
   * Container animation variants
   * Controls staggered appearance of content
   */
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  /**
   * Individual item animation variants
   */
  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className={`
        glass-effect rounded-2xl p-6 md:p-8
        mb-6 border border-white/20
        ${!isDark && 'bg-white/5'}
      `}
    >
      {/* Section Title */}
      <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-rose-300 to-pink-300 bg-clip-text text-transparent">
        About Me
      </h2>

      {/* Bio Text */}
      <motion.p
        variants={itemVariants}
        className={`
          text-sm md:text-base mb-6 leading-relaxed
          ${isDark ? 'text-slate-300' : 'text-slate-100'}
        `}
      >
        I'm a passionate designer with a keen eye for aesthetic excellence and user experience.
        With over 5 years in the industry, I've helped numerous brands transform their digital presence
        through innovative design and strategic thinking.
      </motion.p>

      {/* Achievements Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-3 gap-4"
      >
        {achievements.map((item, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            className={`
              text-center p-3 rounded-lg
              ${isDark ? 'bg-slate-700/30' : 'bg-white/10'}
              border border-white/10 hover:border-rose-400/30
              transition-all duration-300
            `}
          >
            <p className="text-xl md:text-2xl font-bold text-rose-300 mb-1">
              {item.number}
            </p>
            <p className="text-xs md:text-sm text-slate-300">
              {item.label}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
