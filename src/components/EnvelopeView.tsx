import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { MoodWaxSeal, MoodLogo, MoodSteam } from './MoodLogo';
import { playSealBreakSound, playOpenWhooshSound, playButtonChime } from '../utils/audio';
import { Language } from '../types';
import { TRANSLATIONS, LANGUAGE_OPTIONS } from '../utils/translations';

interface EnvelopeViewProps {
  onOpenComplete: () => void;
  language: Language;
  onLanguageChange?: (lang: Language) => void;
  guestName?: string;
}

export const EnvelopeView: React.FC<EnvelopeViewProps> = ({
  onOpenComplete,
  language,
  onLanguageChange,
}) => {
  const [openingPhase, setOpeningPhase] = useState<'sealed' | 'unsealing' | 'opened'>('sealed');
  const [showLangMenu, setShowLangMenu] = useState(false);

  const t = TRANSLATIONS[language];
  const isRTL = t.dir === 'rtl';

  const triggerGoldConfetti = () => {
    requestAnimationFrame(() => {
      try {
        // Luxury warm amber #DE6D27 & champagne #EBDEBE dust explosion - optimized count
        confetti({
          particleCount: 35,
          spread: 70,
          origin: { y: 0.55 },
          colors: ['#EBDEBE', '#DE6D27', '#FAF4E6', '#C35615', '#FFEADB'],
          disableForReducedMotion: true,
          scalar: 0.9,
          ticks: 150,
          shapes: ['circle'],
        });
      } catch {
        // Ignore if canvas not supported
      }
    });
  };

  const handleOpenEnvelope = () => {
    if (openingPhase !== 'sealed') return;

    setOpeningPhase('unsealing');
    playSealBreakSound();
    triggerGoldConfetti();

    // After seal breaks, flap unfolds and card slides out
    setTimeout(() => {
      playOpenWhooshSound();
    }, 400);

    setTimeout(() => {
      setOpeningPhase('opened');
    }, 1200);

    setTimeout(() => {
      onOpenComplete();
    }, 1900);
  };

  return (
    <div
      dir={t.dir}
      className={`fixed inset-0 w-full h-[100dvh] h-screen flex flex-col items-center justify-center py-5 sm:py-8 px-4 bg-[#EBDEBE] text-[#24180F] overflow-hidden select-none ${
        isRTL ? 'font-arabic' : 'font-body'
      }`}
    >
      {/* Background Lighting and Theme Accents */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
        <MoodLogo variant="green" size="xl" showSteam={false} />
      </div>

      {/* Radiant Theme Ambient Glow - Zero-cost optimized radial gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 30%, rgba(222, 109, 39, 0.12) 0%, rgba(250, 244, 230, 0.4) 45%, transparent 70%)',
        }}
      />

      {/* Decorative Outer Screen Inset Border */}
      <div className="absolute inset-3 sm:inset-5 border border-[#DE6D27]/30 rounded-2xl pointer-events-none shadow-[inset_0_0_20px_rgba(222,109,39,0.06)]">
        <div className="absolute inset-1.5 border border-[#24180F]/15 rounded-xl pointer-events-none" />
        <div className="absolute top-2 left-2 w-3.5 h-3.5 border-t-2 border-l-2 border-[#DE6D27]" />
        <div className="absolute top-2 right-2 w-3.5 h-3.5 border-t-2 border-r-2 border-[#DE6D27]" />
        <div className="absolute bottom-2 left-2 w-3.5 h-3.5 border-b-2 border-l-2 border-[#DE6D27]" />
        <div className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b-2 border-r-2 border-[#DE6D27]" />
      </div>

      {/* Top Bar with Language Selector */}
      {onLanguageChange && (
        <div className="absolute top-5 right-5 sm:top-7 sm:right-7 z-50">
          <div className="relative">
            <button
              onClick={() => setShowLangMenu(!showLangMenu)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF4E6] border border-[#DE6D27]/40 shadow-xs text-xs font-semibold text-[#24180F] hover:border-[#DE6D27] transition-all cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-[#DE6D27]" />
              <span className={language === 'ku' || language === 'ar' ? 'font-arabic' : 'font-montserrat text-[11px]'}>
                {t.languageName}
              </span>
            </button>

            <AnimatePresence>
              {showLangMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-2 w-44 rounded-xl bg-[#FAF7F0] border-2 border-[#DE6D27]/50 shadow-xl p-1.5 z-50 overflow-hidden gpu-layer"
                >
                  {LANGUAGE_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => {
                        onLanguageChange(opt.id);
                        setShowLangMenu(false);
                        playButtonChime();
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-colors cursor-pointer text-left ${
                        opt.id === language
                          ? 'bg-[#DE6D27] text-white font-bold'
                          : 'text-[#24180F] hover:bg-[#FAF4E6]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span>{opt.flagSymbol}</span>
                        <span className={opt.id === 'ku' || opt.id === 'ar' ? 'font-arabic font-bold' : 'font-cinzel'}>
                          {opt.nativeName}
                        </span>
                      </div>
                      {opt.id === language && <Check className="w-3.5 h-3.5" />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* Top Brand Logo & VIP Title */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center justify-center z-20 mb-2 sm:mb-4 text-center gpu-layer"
      >
        <div className="scale-95 origin-center">
          <MoodLogo variant="green" size="md" />
        </div>
        <div className="flex items-center gap-2 sm:gap-3 mt-2 sm:mt-3 px-2">
          <div className="h-[1px] w-6 sm:w-8 bg-gradient-to-r from-transparent to-[#DE6D27]/70" />
          <div className="w-1 h-1 rotate-45 bg-[#DE6D27]/70" />
          <h2
            className={`text-xs sm:text-sm uppercase font-bold text-[#24180F] drop-shadow-[0_1px_2px_rgba(222,109,39,0.15)] ${
              language === 'ku' || language === 'ar'
                ? 'font-arabic tracking-normal'
                : 'font-cinzel-decorative tracking-[0.25em] sm:tracking-[0.3em]'
            }`}
          >
            {t.envelopeVipPass}
          </h2>
          <div className="w-1 h-1 rotate-45 bg-[#DE6D27]/70" />
          <div className="h-[1px] w-6 sm:w-8 bg-gradient-to-l from-transparent to-[#DE6D27]/70" />
        </div>
      </motion.div>

      {/* 3D Envelope Container */}
      <div className="relative w-full max-w-[320px] xs:max-w-[360px] sm:max-w-[440px] h-[230px] sm:h-[280px] perspective-1000 my-auto flex items-center justify-center">
        {/* --- MAIN ENVELOPE BODY --- */}
        <div className="relative w-full h-full rounded-xl overflow-visible bg-[#E4D4AE] border-2 border-[#DE6D27]/60 shadow-[0_16px_36px_rgba(78,48,26,0.18)] gpu-layer">
          {/* Primary Inlay Edge Border around Envelope */}
          <div className="absolute inset-2 border border-[#DE6D27]/30 rounded-lg pointer-events-none" />
          <div className="absolute inset-3 border border-dashed border-[#24180F]/15 rounded-md pointer-events-none" />

          {/* Envelope Inner Lining Pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(#DE6D27_1px,transparent_1px)] [background-size:16px_16px] opacity-20 rounded-xl pointer-events-none" />

          {/* --- INVITATION CARD (SLIDING OUT) --- */}
          <motion.div
            initial={{ y: 0, scale: 0.95, opacity: 0.95 }}
            animate={
              openingPhase === 'unsealing' || openingPhase === 'opened'
                ? {
                    y: -115,
                    scale: 1,
                    opacity: 1,
                    transition: { delay: 0.45, duration: 1.0, ease: [0.22, 1, 0.36, 1] },
                  }
                : {}
            }
            className="absolute left-3 right-3 top-3 h-[210px] sm:h-[250px] bg-[#FAF7F0] rounded-lg shadow-xl p-3.5 sm:p-5 flex flex-col items-center justify-between text-[#24180F] border-2 border-[#DE6D27]/50 z-10 paper-texture-ivory gpu-layer"
          >
            {/* Card Gold & Amber Inset Borders */}
            <div className="absolute inset-1.5 border border-[#DE6D27]/40 rounded pointer-events-none" />
            <div className="absolute inset-2.5 border border-[#EBDEBE] rounded pointer-events-none" />

            <div className="w-full flex items-center justify-between border-b border-[#DE6D27]/30 pb-1.5">
              <span
                className={`text-[8px] sm:text-[9px] text-[#DE6D27] uppercase font-bold ${
                  language === 'ku' || language === 'ar' ? 'font-arabic tracking-normal' : 'font-cinzel tracking-[0.25em]'
                }`}
              >
                {t.envelopeTeaserOccasion}
              </span>
              <div className="w-3.5 h-3.5 text-[#DE6D27]">
                <MoodSteam color="#DE6D27" animated={false} />
              </div>
            </div>

            {/* Teaser Logo inside Card */}
            <div className="my-auto flex flex-col items-center">
              <span
                className={`font-bold tracking-[0.15em] text-[#24180F] ${
                  language === 'ku' || language === 'ar'
                    ? 'font-arabic text-lg sm:text-xl'
                    : 'font-cinzel text-xl sm:text-2xl'
                }`}
              >
                {t.brandName}
              </span>
              <span className="font-montserrat text-[8px] sm:text-[10px] tracking-[0.35em] uppercase text-[#DE6D27] -mt-0.5 font-semibold">
                {t.brandSubtitle}
              </span>
              <div className="h-[1px] w-12 bg-[#DE6D27]/40 my-1" />
              <p
                className={`text-xs sm:text-sm text-[#7A5030] italic ${
                  language === 'ku' || language === 'ar' ? 'font-arabic' : 'font-garamond'
                }`}
              >
                {t.envelopeGuestAccess}
              </p>
            </div>

            <div className="w-full flex items-center justify-between text-[8px] sm:text-[9px] tracking-widest text-[#7D5333] uppercase border-t border-[#DE6D27]/30 pt-1 font-semibold">
              <span className={`text-[#24180F] ${language === 'ku' || language === 'ar' ? 'font-arabic' : 'font-montserrat'}`}>
                {t.dateValue}
              </span>
              <span className={`text-[#DE6D27] ${language === 'ku' || language === 'ar' ? 'font-arabic' : 'font-montserrat'}`}>
                {t.timeValue}
              </span>
            </div>
          </motion.div>

          {/* Envelope Pocket Front Left & Right Triangles (#EBDEBE Shapes) */}
          <div
            className="absolute inset-0 pointer-events-none z-20"
            style={{
              clipPath: 'polygon(0% 0%, 50% 50%, 0% 100%)',
              background: 'linear-gradient(135deg, #F3E7CA 0%, #EBDEBE 60%, #DECFA5 100%)',
              borderRight: '1.5px solid rgba(222, 109, 39, 0.45)',
            }}
          />
          <div
            className="absolute inset-0 pointer-events-none z-20"
            style={{
              clipPath: 'polygon(100% 0%, 50% 50%, 100% 100%)',
              background: 'linear-gradient(225deg, #F3E7CA 0%, #EBDEBE 60%, #DECFA5 100%)',
              borderLeft: '1.5px solid rgba(222, 109, 39, 0.45)',
            }}
          />

          {/* Envelope Pocket Bottom Triangle (#EBDEBE Shape) */}
          <div
            className="absolute inset-0 pointer-events-none z-20"
            style={{
              clipPath: 'polygon(0% 100%, 50% 50%, 100% 100%)',
              background: 'linear-gradient(0deg, #DCCAA0 0%, #EBDEBE 65%, #F4E8CE 100%)',
              borderTop: '2px solid rgba(222, 109, 39, 0.65)',
            }}
          >
            {/* Terracotta/Espresso foil stamp on bottom flap */}
            <div className="absolute bottom-2.5 left-0 right-0 w-full flex items-center justify-center gap-2.5 px-4 text-center pointer-events-none">
              <div className="h-[1px] w-6 sm:w-8 bg-gradient-to-r from-transparent to-[#DE6D27]" />
              <span
                className={`text-[8px] sm:text-[9.5px] uppercase text-[#24180F] font-bold whitespace-nowrap select-none ${
                  language === 'ku' || language === 'ar' ? 'font-arabic tracking-normal' : 'font-cinzel tracking-[0.25em]'
                }`}
              >
                {t.envelopeBottomMood}
              </span>
              <div className="h-[1px] w-6 sm:w-8 bg-gradient-to-l from-transparent to-[#DE6D27]" />
            </div>
          </div>

          {/* --- TOP FOLDING FLAP (3D ROTATING #EBDEBE Shape) --- */}
          <motion.div
            initial={{ rotateX: 0 }}
            animate={
              openingPhase === 'unsealing' || openingPhase === 'opened'
                ? {
                    rotateX: -180,
                    zIndex: 5,
                    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
                  }
                : { rotateX: 0, zIndex: 30 }
            }
            style={{
              transformOrigin: 'top center',
              clipPath: 'polygon(0% 0%, 100% 0%, 50% 100%)',
              background: 'linear-gradient(180deg, #F6ECD2 0%, #EBDEBE 60%, #DECFA7 100%)',
              borderBottom: '2.5px solid rgba(222, 109, 39, 0.75)',
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transformStyle: 'preserve-3d',
              willChange: 'transform',
            }}
            className="absolute inset-0 h-full w-full cursor-pointer gpu-layer"
            onClick={handleOpenEnvelope}
          >
            {/* Terracotta Foil Line accents on flap */}
            <div className="absolute top-2.5 left-6 right-6 h-[1.5px] bg-gradient-to-r from-transparent via-[#DE6D27]/60 to-transparent pointer-events-none" />
            <div className="absolute top-4 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-[#24180F]/20 to-transparent pointer-events-none" />
          </motion.div>

          {/* --- WAX SEAL (Centered at the apex of the flap) --- */}
          <AnimatePresence>
            {openingPhase === 'sealed' && (
              <motion.div
                key="wax-seal"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 1.3, opacity: 0, transition: { duration: 0.3 } }}
                className="absolute top-[40%] sm:top-[43%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 gpu-layer"
              >
                <MoodWaxSeal
                  onClick={handleOpenEnvelope}
                  isOpening={openingPhase !== 'sealed'}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Gentle Tap to Open instruction hint */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="z-20 mt-4 sm:mt-6 text-center gpu-layer"
      >
        <span
          className={`text-[9px] sm:text-[10.5px] font-bold text-[#DE6D27] uppercase tracking-wider px-3 py-1 rounded-full bg-[#FAF4E6] border border-[#DE6D27]/30 shadow-xs ${
            language === 'ku' || language === 'ar' ? 'font-arabic tracking-normal' : 'font-cinzel tracking-[0.2em]'
          }`}
        >
          {t.tapToOpenSeal}
        </span>
      </motion.div>
    </div>
  );
};
