import { useState, useEffect } from 'react';
import './App.css';
import BusinessCard from './components/BusinessCard';
import ThemeSwitch from './components/ThemeSwitch';

/**
 * Main App Component
 * 
 * Features:
 * 1. Flip card state management
 * 2. Theme management (dark/light mode)
 * 3. Business card composition
 */
function App() {
  // State for flip card animation
  const [isFlipped, setIsFlipped] = useState(false);
  
  // State for theme management
  const [isDark, setIsDark] = useState(true);

  /**
   * Initialize theme from localStorage on component mount
   */
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setIsDark(JSON.parse(savedTheme));
    }
  }, []);

  /**
   * Handle theme toggle
   * Updates state and saves to localStorage for persistence
   */
  const handleThemeToggle = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    localStorage.setItem('theme', JSON.stringify(newTheme));
  };

  /**
   * Handle card flip
   * Toggles between front and back side
   */
  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div className={`
      min-h-screen transition-colors duration-500
      ${isDark 
        ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900' 
        : 'bg-gradient-to-br from-slate-100 via-slate-50 to-slate-100'
      }
      flex items-center justify-center p-4 md:p-8
      perspective
    `}>
      {/* Main Business Card - Compact Flip Card */}
      <BusinessCard isDark={isDark} isFlipped={isFlipped} onFlip={handleFlip} />

      {/* Theme switcher button (fixed position) */}
      <ThemeSwitch isDark={isDark} onToggle={handleThemeToggle} />
    </div>
  );
}

export default App;
