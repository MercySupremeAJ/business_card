import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Mail, Globe } from 'lucide-react';

interface FooterProps {
  isDark: boolean;
}

/**
 * Footer Component
 * 
 * Displays social links and contact information:
 * - Social media icons
 * - Quick contact links
 * - Copyright information
 * - Beautiful hover effects
 * 
 * Features:
 * - Icon-based social links
 * - Animated hover states
 * - Responsive layout
 * - Color-coded social platforms
 */
export default function Footer({ isDark }: FooterProps) {
  // Define social links with icons and colors
  const socialLinks = [
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://linkedin.com',
      color: 'hover:text-blue-400',
    },
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com',
      color: 'hover:text-slate-300',
    },
    {
      icon: Twitter,
      label: 'Twitter',
      href: 'https://twitter.com',
      color: 'hover:text-cyan-400',
    },
    {
      icon: Globe,
      label: 'Portfolio',
      href: 'https://portfolio.example.com',
      color: 'hover:text-rose-400',
    },
    {
      icon: Mail,
      label: 'Email',
      href: 'mailto:hello@example.com',
      color: 'hover:text-pink-400',
    },
  ];

  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.9 }}
      className={`
        glass-effect rounded-2xl p-6 md:p-8
        border border-white/20
        ${!isDark && 'bg-white/5'}
        text-center
      `}
    >
      {/* Social Links */}
      <div className="flex justify-center gap-4 mb-6">
        {socialLinks.map((link, idx) => {
          const Icon = link.icon;
          return (
            <motion.a
              key={idx}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -5 }}
              whileTap={{ scale: 0.9 }}
              aria-label={link.label}
              className={`
                p-2 rounded-lg
                ${isDark ? 'bg-slate-700/30 hover:bg-slate-600/50' : 'bg-white/10 hover:bg-white/20'}
                border border-white/10 hover:border-white/30
                text-slate-300 ${link.color}
                transition-all duration-300
              `}
            >
              <Icon size={20} />
            </motion.a>
          );
        })}
      </div>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-6" />

      {/* Copyright Text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0 }}
        className="text-sm text-slate-400"
      >
        <p className="mb-2">
          © 2024 Sarah Johnson. All rights reserved.
        </p>
        <p className="text-xs text-slate-500">
          Designed with <span className="text-rose-400">♥</span> using React & Tailwind CSS
        </p>
      </motion.div>
    </motion.footer>
  );
}
