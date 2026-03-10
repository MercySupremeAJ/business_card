import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';

interface ThemeSwitchProps {
  isDark: boolean;
  onToggle: () => void;
}

/**
 * ThemeSwitch Component
 * 
 * Toggles between dark and light themes:
 * - Sun icon for light theme
 * - Moon icon for dark theme
 * - Smooth transition animations
 * - Fixed position for easy access
 * 
 * Features:
 * - Icon animation on toggle
 * - Glassmorphism style
 * - Accessible button design
 * - Theme persistence (handled by parent)
 */
export default function ThemeSwitch({ isDark, onToggle }: ThemeSwitchProps) {
  return (
    <motion.button
      onClick={onToggle}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`
        fixed bottom-6 right-6 z-50
        p-3 rounded-full
        glass-effect border border-white/20
        hover:border-white/40
        transition-all duration-300
        shadow-lg
      `}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <motion.div
        initial={{ rotate: -180, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        exit={{ rotate: 180, opacity: 0 }}
        transition={{ duration: 0.3 }}
        key={isDark ? 'moon' : 'sun'}
      >
        {isDark ? (
          <Moon size={24} className="text-yellow-300" />
        ) : (
          <Sun size={24} className="text-yellow-400" />
        )}
      </motion.div>
    </motion.button>
  );
}
