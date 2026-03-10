import { motion } from 'framer-motion';
import { useRef, useEffect } from 'react';
import QRCodeStyling from 'qr-code-styling';
import { Mail, Phone, MapPin, Globe, Download } from 'lucide-react';

interface BusinessCardProps {
  isDark: boolean;
  isFlipped: boolean;
  onFlip: () => void;
}

/**
 * BusinessCard Component - Compact 3D Flip Card
 * 
 * Features:
 * - Compact card size (perfect for digital business card)
 * - 3D flip animation on click
 * - Front: Profile with avatar and about
 * - Back: QR code, contact icons, save button
 * - True 3D perspective effects
 * - Glassmorphism design
 */
export default function BusinessCard({ isDark, isFlipped, onFlip }: BusinessCardProps) {
  const qrRef = useRef<HTMLDivElement>(null);

  // Generate QR code on component mount
  useEffect(() => {
    if (!qrRef.current || !isFlipped) return;

    const qrCode = new QRCodeStyling({
      width: 120,
      height: 120,
      data: 'https://mercydesigns.com?ref=businesscard',
      dotsOptions: {
        color: '#ec4899',
        type: 'rounded',
      },
      backgroundOptions: {
        color: 'transparent',
      },
      cornersSquareOptions: {
        type: 'extra-rounded',
      },
    });

    qrRef.current.innerHTML = '';
    qrCode.append(qrRef.current);
  }, [isFlipped]);

  /**
   * Handle saving contact details as vCard
   */
  const handleSaveContact = () => {
    const vcard = `BEGIN:VCARD
VERSION:3.0
FN:Mercy Supreme
TITLE:Creative Designer & Brand Strategist
TEL:+234-800-000-0000
EMAIL:mercy@example.com
URL:https://mercydesigns.com
END:VCARD`;

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(vcard));
    element.setAttribute('download', 'Mercy-Supreme.vcf');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  /**
   * Contact action button component
   */
  const ContactIcon = ({ icon: Icon, label, href }: any) => (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      whileHover={{ scale: 1.2 }}
      whileTap={{ scale: 0.9 }}
      className="p-2 rounded-lg bg-rose-400/20 hover:bg-rose-400/40 transition-colors"
      title={label}
    >
      <Icon size={20} className="text-rose-300" />
    </motion.a>
  );

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="w-full max-w-sm h-96 cursor-pointer"
      onClick={onFlip}
      style={{ perspective: '1200px' }}
    >
      {/* 3D Flip Container */}
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        style={{
          transformStyle: 'preserve-3d',
          width: '100%',
          height: '100%',
        }}
      >
        {/* ===== FRONT SIDE ===== */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
          className="w-full h-full"
        >
          <div
            className={`
              w-full h-full rounded-3xl p-6
              glass-effect backdrop-blur-xl
              border border-white/20
              shadow-2xl
              ${isDark ? 'shadow-rose-500/30 hover:shadow-rose-500/50' : 'shadow-rose-400/30'}
              transition-all duration-300
              card-gradient
              relative overflow-hidden
              flex flex-col items-center justify-between
              transform-gpu
              border-2 border-white/10
            `}
            style={{
              boxShadow: isDark 
                ? '0 25px 50px -12px rgba(236, 72, 153, 0.3), inset 0 1px 0 0 rgba(255, 255, 255, 0.1)'
                : '0 25px 50px -12px rgba(236, 72, 153, 0.2), inset 0 1px 0 0 rgba(255, 255, 255, 0.15)',
              background: isDark
                ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.4) 0%, rgba(15, 23, 42, 0.4) 100%)'
                : 'linear-gradient(135deg, rgba(241, 245, 249, 0.4) 0%, rgba(226, 232, 240, 0.4) 100%)',
            }}
          >
            {/* Animated decorative elements */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-rose-500/20 rounded-full blur-3xl opacity-40 animate-pulse" />
            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-pink-500/15 rounded-full blur-3xl opacity-30 animate-pulse" />

            {/* Content */}
            <div className="relative z-10 text-center w-full flex flex-col items-center h-full justify-between">
              {/* Top Section */}
              <div className="w-full">
                {/* Avatar with 3D effect */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="mb-4 inline-block"
                >
                  <div
                    className={`
                      w-24 h-24 rounded-full
                      bg-gradient-to-br from-rose-400 to-pink-600
                      p-1 shadow-xl
                      ${isDark ? 'shadow-rose-500/60' : 'shadow-rose-400/40'}
                    `}
                    style={{
                      boxShadow: isDark
                        ? '0 20px 40px rgba(236, 72, 153, 0.5), inset -2px -2px 8px rgba(0, 0, 0, 0.3), inset 2px 2px 8px rgba(255, 255, 255, 0.1)'
                        : '0 20px 40px rgba(236, 72, 153, 0.4), inset -2px -2px 8px rgba(0, 0, 0, 0.1), inset 2px 2px 8px rgba(255, 255, 255, 0.3)',
                    }}
                  >
                    <img 
                      src="/profile.jpg" 
                      alt="Mercy Supreme" 
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                </motion.div>

                {/* Name */}
                <h1 
                  className="text-2xl font-bold mb-1 bg-clip-text text-transparent"
                  style={{
                    backgroundImage: isDark 
                      ? 'linear-gradient(to right, rgb(225, 180, 191), rgb(219, 165, 184))'
                      : 'linear-gradient(to right, rgb(159, 18, 57), rgb(157, 23, 77))'
                  }}
                >
                  Mercy Supreme
                </h1>

                {/* Job Title */}
                <p className={`text-xs font-semibold mb-3 px-2 ${
                  isDark ? 'text-rose-300' : 'text-rose-700'
                }`}>
                  AI/ ML Engineer
                </p>

                {/* Decorative Divider */}
                <motion.div 
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="h-0.5 w-16 mx-auto mb-3 bg-gradient-to-r from-transparent via-rose-400 to-transparent"
                />
              </div>

              {/* Middle Section */}
              <div className="w-full px-2">
                {/* About Me Section */}
                <p className={`text-xs leading-relaxed px-2 mb-4 font-medium ${
                  isDark ? 'text-rose-100' : 'text-rose-900'
                }`}>
                  Building intelligent systems with AI/ML. Solving complex problems through data-driven innovation.
                </p>

                {/* Skills/Tech Stack */}
                <div className="flex flex-wrap gap-1 justify-center mb-3">
                  <motion.span 
                    whileHover={{ scale: 1.05 }}
                    className={`px-2 py-1 text-xs rounded-full border font-medium transition-colors ${
                      isDark 
                        ? 'bg-rose-500/20 border-rose-400/30 text-rose-200 hover:bg-rose-500/30' 
                        : 'bg-rose-500/10 border-rose-600/50 text-rose-800 hover:bg-rose-500/20'
                    }`}
                  >
                    Python
                  </motion.span>
                  <motion.span 
                    whileHover={{ scale: 1.05 }}
                    className={`px-2 py-1 text-xs rounded-full border font-medium transition-colors ${
                      isDark 
                        ? 'bg-pink-500/20 border-pink-400/30 text-pink-200 hover:bg-pink-500/30' 
                        : 'bg-pink-500/10 border-pink-600/50 text-pink-800 hover:bg-pink-500/20'
                    }`}
                  >
                    TensorFlow
                  </motion.span>
                  <motion.span 
                    whileHover={{ scale: 1.05 }}
                    className={`px-2 py-1 text-xs rounded-full border font-medium transition-colors ${
                      isDark 
                        ? 'bg-rose-500/20 border-rose-400/30 text-rose-200 hover:bg-rose-500/30' 
                        : 'bg-rose-500/10 border-rose-600/50 text-rose-800 hover:bg-rose-500/20'
                    }`}
                  >
                    Deep Learning
                  </motion.span>
                </div>
              </div>

              {/* Bottom Section */}
              <motion.p 
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2, repeat: Infinity }}
                className={`text-xs font-semibold ${
                  isDark ? 'text-rose-300' : 'text-rose-700'
                }`}
              >
                ↻ Click to flip
              </motion.p>
            </div>
          </div>
        </div>

        {/* ===== BACK SIDE ===== */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
          className="w-full h-full absolute inset-0"
        >
          <div
            className={`
              w-full h-full rounded-3xl p-6
              glass-effect backdrop-blur-xl
              border border-white/20
              shadow-2xl
              ${isDark ? 'shadow-rose-500/30 hover:shadow-rose-500/50' : 'shadow-rose-400/30'}
              card-gradient
              relative overflow-hidden
              flex flex-col items-center justify-between
              transform-gpu
              border-2 border-white/10
            `}
            style={{
              boxShadow: isDark 
                ? '0 25px 50px -12px rgba(236, 72, 153, 0.3), inset 0 1px 0 0 rgba(255, 255, 255, 0.1)'
                : '0 25px 50px -12px rgba(236, 72, 153, 0.2), inset 0 1px 0 0 rgba(255, 255, 255, 0.15)',
              background: isDark
                ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.4) 0%, rgba(15, 23, 42, 0.4) 100%)'
                : 'linear-gradient(135deg, rgba(241, 245, 249, 0.4) 0%, rgba(226, 232, 240, 0.4) 100%)',
            }}
          >
            {/* Animated decorative elements */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-rose-500/20 rounded-full blur-3xl opacity-40 animate-pulse" />
            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-pink-500/15 rounded-full blur-3xl opacity-30 animate-pulse" />

            {/* Contact Content */}
            <div className="relative z-10 w-full flex flex-col items-center gap-3">
              {/* QR Code */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: isFlipped ? 1 : 0 }}
                transition={{ delay: 0.2, duration: 0.3 }}
                ref={qrRef}
                className="bg-white/10 p-3 rounded-lg backdrop-blur-sm"
              />

              {/* Contact Icons */}
              <div className="flex gap-3 justify-center">
                <ContactIcon
                  icon={Mail}
                  label="Email"
                  href="mercy.oghenewoakpo@gmail.com"
                />
                <ContactIcon
                  icon={Phone}
                  label="Call"
                  href="tel:+234-9135367457"
                />
                <ContactIcon
                  icon={Globe}
                  label="Website"
                  href="https://mercysupremeaj.github.io/"
                />
                <ContactIcon
                  icon={MapPin}
                  label="Location"
                  href="https://maps.google.com"
                />
              </div>

              {/* Save Contact Button */}
              <motion.button
                onClick={(e) => {
                  e.stopPropagation();
                  handleSaveContact();
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full mt-2 px-4 py-2 rounded-lg font-semibold text-sm
                  bg-gradient-to-r from-rose-400 to-pink-500
                  hover:from-rose-500 hover:to-pink-600
                  text-white transition-all duration-300
                  shadow-lg hover:shadow-rose-500/50
                  flex items-center justify-center gap-2"
              >
                <Download size={16} />
                <span>Save Contact</span>
              </motion.button>

              {/* Flip Back Hint */}
              <motion.p 
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-xs text-slate-400 mt-2"
              >
                ↻ Click to flip back
              </motion.p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
