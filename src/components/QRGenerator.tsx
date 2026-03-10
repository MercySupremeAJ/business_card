import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import QRCodeStyling from 'qr-code-styling';
import { Download, Share2 } from 'lucide-react';

interface QRGeneratorProps {
  isDark: boolean;
}

/**
 * QRGenerator Component
 * 
 * Generates and displays a QR code:
 * - QR code pointing to portfolio/contact
 * - Download functionality
 * - Share functionality
 * - Beautiful presentation
 * 
 * Features:
 * - Dynamic QR code generation
 * - Download as image
 * - Social sharing
 * - Responsive design
 * - Animations on interaction
 */
export default function QRGenerator({ isDark }: QRGeneratorProps) {
  // URL encoded in QR code - can be portfolio, vCard, or social profile
  const qrValue = 'https://sarahdesigns.com?ref=businesscard';
  const qrRef = useRef<HTMLDivElement>(null);

  /**
   * Initialize QR code on component mount
   */
  useEffect(() => {
    if (!qrRef.current) return;

    const qrCode = new QRCodeStyling({
      width: 200,
      height: 200,
      data: qrValue,
      image: '',
      dotsOptions: {
        color: '#000000',
        type: 'rounded',
      },
      backgroundOptions: {
        color: '#ffffff',
      },
      cornersSquareOptions: {
        type: 'extra-rounded',
      },
      cornersDotOptions: {
        type: 'dot',
      },
    });

    // Clear previous QR code
    qrRef.current.innerHTML = '';
    qrCode.append(qrRef.current);
  }, [qrValue]);

  /**
   * Handle downloading QR code as image
   */
  const handleDownload = () => {
    const qrCode = new QRCodeStyling({
      width: 200,
      height: 200,
      data: qrValue,
      dotsOptions: {
        color: '#000000',
        type: 'rounded',
      },
      backgroundOptions: {
        color: '#ffffff',
      },
    });

    qrCode.download({ name: 'business-card-qr', extension: 'png' });
  };

  /**
   * Handle sharing the QR code
   * Uses Web Share API if available
   */
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Sarah Johnson - Business Card',
          text: 'Check out my digital business card!',
          url: qrValue,
        });
      } catch (error) {
        console.log('Share cancelled or not available');
      }
    } else {
      // Fallback: copy link to clipboard
      navigator.clipboard.writeText(qrValue);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
      className={`
        glass-effect rounded-2xl p-6 md:p-8
        mb-6 border border-white/20
        ${!isDark && 'bg-white/5'}
      `}
    >
      {/* Section Title */}
      <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-rose-300 to-pink-300 bg-clip-text text-transparent">
        Get in Touch
      </h2>

      {/* QR Code Container */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        className={`
          flex items-center justify-center p-4 rounded-lg mb-6
          ${isDark ? 'bg-white/10' : 'bg-white/20'}
          border border-white/20
          backdrop-blur-md
        `}
      >
        <div
          ref={qrRef}
          className="bg-white p-4 rounded-lg"
          style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
        />
      </motion.div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        {/* Download Button */}
        <motion.button
          onClick={handleDownload}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`
            flex-1 flex items-center justify-center gap-2
            px-4 py-3 rounded-lg font-semibold
            bg-gradient-to-r from-rose-400 to-pink-500
            hover:from-rose-500 hover:to-pink-600
            text-white transition-all duration-300
            shadow-lg hover:shadow-rose-500/50
          `}
        >
          <Download size={18} />
          <span>Download</span>
        </motion.button>

        {/* Share Button */}
        <motion.button
          onClick={handleShare}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`
            flex-1 flex items-center justify-center gap-2
            px-4 py-3 rounded-lg font-semibold
            ${isDark ? 'bg-slate-700/50 hover:bg-slate-600/50' : 'bg-white/20 hover:bg-white/30'}
            border border-white/20 hover:border-white/40
            transition-all duration-300
          `}
        >
          <Share2 size={18} />
          <span>Share</span>
        </motion.button>
      </div>
    </motion.div>
  );
}
