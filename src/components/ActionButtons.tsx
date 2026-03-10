import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

interface ActionButtonsProps {
  isDark: boolean;
}

/**
 * ActionButtons Component
 * 
 * Displays a set of interactive buttons for:
 * - Email contact
 * - Phone contact
 * - Location visit
 * - Portfolio link
 * 
 * Features:
 * - Smooth hover animations with Framer Motion
 * - Theme-aware styling
 * - Icon-based UI for better UX
 * - Responsive grid layout
 */
export default function ActionButtons({ isDark }: ActionButtonsProps) {
  // Define action buttons with their respective icons, labels, URLs and colors
  const buttons = [
    {
      icon: Mail,
      label: 'Email',
      color: 'from-blue-400 to-cyan-500',
      action: () => window.open('mailto:hello@example.com'),
    },
    {
      icon: Phone,
      label: 'Call',
      color: 'from-green-400 to-emerald-500',
      action: () => window.open('tel:+234-800-000-0000'),
    },
    {
      icon: MapPin,
      label: 'Location',
      color: 'from-red-400 to-rose-500',
      action: () => window.open('https://maps.google.com'),
    },
    {
      icon: ExternalLink,
      label: 'Portfolio',
      color: 'from-purple-400 to-pink-500',
      action: () => window.open('https://portfolio.example.com'),
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full">
      {buttons.map((btn, idx) => {
        const Icon = btn.icon;
        return (
          <motion.button
            key={idx}
            onClick={btn.action}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`
              group relative px-4 py-3 rounded-lg font-semibold
              overflow-hidden transition-all duration-300
              ${isDark ? 'bg-slate-700/50 hover:bg-slate-600/50' : 'bg-white/20 hover:bg-white/30'}
              border border-white/20 hover:border-white/40
              flex flex-col items-center gap-2
            `}
          >
            {/* Gradient overlay that appears on hover */}
            <div
              className={`
                absolute inset-0 bg-gradient-to-r ${btn.color}
                opacity-0 group-hover:opacity-20 transition-opacity duration-300
                -z-10
              `}
            />
            
            <Icon size={20} className="group-hover:scale-110 transition-transform" />
            <span className="text-xs font-medium whitespace-nowrap">{btn.label}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
