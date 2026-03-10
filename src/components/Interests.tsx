import { motion } from 'framer-motion';
import { Sparkles, Code, Palette, PenTool } from 'lucide-react';

interface InterestsProps {
  isDark: boolean;
}

/**
 * Interests Component
 * 
 * Displays skills and interests:
 * - Design skills
 * - Development expertise
 * - Creative interests
 * - Tools and technologies
 * 
 * Features:
 * - Icon-based skill representation
 * - Hover animations
 * - Color-coded interests
 * - Responsive grid layout
 */
export default function Interests({ isDark }: InterestsProps) {
  // Define interests with icons and colors
  const interests = [
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Creating beautiful interfaces',
      color: 'from-rose-400 to-pink-500',
    },
    {
      icon: Code,
      title: 'Web Development',
      description: 'Building responsive websites',
      color: 'from-blue-400 to-cyan-500',
    },
    {
      icon: PenTool,
      title: 'Branding',
      description: 'Strategic brand development',
      color: 'from-purple-400 to-pink-500',
    },
    {
      icon: Sparkles,
      title: 'Animation',
      description: 'Smooth interactive experiences',
      color: 'from-yellow-400 to-orange-500',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.6 }}
      className={`
        glass-effect rounded-2xl p-6 md:p-8
        mb-6 border border-white/20
        ${!isDark && 'bg-white/5'}
      `}
    >
      {/* Section Title */}
      <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-rose-300 to-pink-300 bg-clip-text text-transparent">
        Interests & Skills
      </h2>

      {/* Interests Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {interests.map((interest, idx) => {
          const Icon = interest.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * idx }}
              whileHover={{ scale: 1.02, x: 5 }}
              className={`
                p-4 rounded-lg cursor-pointer
                ${isDark ? 'bg-slate-700/30 hover:bg-slate-600/40' : 'bg-white/10 hover:bg-white/20'}
                border border-white/10 hover:border-white/30
                transition-all duration-300
                group
              `}
            >
              {/* Icon with gradient background */}
              <div className={`
                inline-flex p-2 rounded-lg mb-3
                bg-gradient-to-br ${interest.color}
                opacity-80 group-hover:opacity-100
                transition-opacity
              `}>
                <Icon size={20} className="text-white" />
              </div>

              {/* Interest Title */}
              <h3 className="font-bold text-white mb-1">{interest.title}</h3>

              {/* Description */}
              <p className={`
                text-xs
                ${isDark ? 'text-slate-400' : 'text-slate-300'}
              `}>
                {interest.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
