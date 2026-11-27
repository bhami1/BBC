import React, { useEffect, useState } from 'react';
import bbcLogo from '../assets/bbclogo2.png';

interface SplashScreenProps {
  onFinish?: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  // Check sessionStorage synchronously so it renders on the very first frame without delay or flash
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return !sessionStorage.getItem('bbc_splash_shown');
    } catch {
      return false;
    }
  });

  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    if (!isVisible) {
      if (onFinish) onFinish();
      return;
    }

    // Lock body scroll during splash screen
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Auto-transition to homepage after 2.3 seconds
    const timerFade = setTimeout(() => {
      setIsFadingOut(true);
    }, 2300);

    const timerDismiss = setTimeout(() => {
      try {
        sessionStorage.setItem('bbc_splash_shown', 'true');
      } catch (e) {
        console.error(e);
      }
      setIsVisible(false);
      document.body.style.overflow = originalOverflow;
      if (onFinish) onFinish();
    }, 2900); // 600ms fade-out duration

    return () => {
      clearTimeout(timerFade);
      clearTimeout(timerDismiss);
      document.body.style.overflow = originalOverflow;
    };
  }, [isVisible, onFinish]);

  const handleSkip = () => {
    try {
      sessionStorage.setItem('bbc_splash_shown', 'true');
    } catch (e) {
      console.error(e);
    }
    setIsFadingOut(true);
    setTimeout(() => {
      setIsVisible(false);
      document.body.style.overflow = '';
      if (onFinish) onFinish();
    }, 350);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050b1f] text-white transition-opacity duration-600 ease-in-out select-none ${
        isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{ minHeight: '100vh', minWidth: '100vw' }}
    >
      {/* Deep gradient layer */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#070d24] via-[#051147] to-[#010414] pointer-events-none"></div>

      {/* Ambient background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 translate-y-1/2 w-80 h-80 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none"></div>

      {/* Skip button for quick access */}
      <button
        onClick={handleSkip}
        className="absolute top-6 right-6 sm:top-8 sm:right-8 text-xs font-jakarta tracking-wider text-blue-200/70 hover:text-white px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/10 transition-all duration-200 cursor-pointer z-20"
      >
        Skip &rarr;
      </button>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-md">
        {/* Logo Container with subtle glow and zoom */}
        <div className="relative mb-6">
          <div className="absolute inset-0 rounded-full bg-blue-500/30 blur-xl animate-pulse"></div>
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-white/10 backdrop-blur-md p-4 border border-white/20 shadow-2xl shadow-blue-500/20 flex items-center justify-center transform transition-all duration-700 hover:scale-105">
            <img
              src={bbcLogo}
              alt="BBC Club Logo"
              className="w-full h-full object-contain filter drop-shadow-md"
            />
          </div>
        </div>

        {/* Club Name */}
        <div className="space-y-1">
          <span className="text-[11px] sm:text-xs font-jakarta font-bold tracking-[0.25em] uppercase text-blue-300">
            College of Engineering Trivandrum
          </span>
          <h1 className="font-outfit text-3xl sm:text-4xl font-black tracking-tight text-white">
            BBC CLUB
          </h1>
          <p className="text-xs sm:text-sm font-jakarta font-medium text-blue-200/80 tracking-widest uppercase">
            Better By Choice
          </p>
        </div>

        {/* Elegant Tagline */}
        <div className="mt-6 pt-5 border-t border-white/15 w-full flex flex-col items-center">
          <blockquote className="font-outfit text-lg sm:text-xl font-medium italic text-transparent bg-clip-text bg-gradient-to-r from-blue-100 via-white to-blue-200 tracking-wide">
            "Be the voice, not an echo."
          </blockquote>
        </div>

        {/* Subtle Minimalist Loading Bar */}
        <div className="mt-8 w-44 h-1 bg-white/15 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full w-full origin-left animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
