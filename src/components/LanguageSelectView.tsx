import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, ArrowRight, ArrowLeft, Sparkles, Globe } from 'lucide-react';
import { Language } from '../types';
import { LANGUAGE_OPTIONS, TRANSLATIONS } from '../utils/translations';
import { MoodLogo } from './MoodLogo';
import { playButtonChime } from '../utils/audio';

interface LanguageSelectViewProps {
  currentLanguage: Language;
  onSelectLanguage: (lang: Language) => void;
  onContinue: () => void;
}

export const LanguageSelectView: React.FC<LanguageSelectViewProps> = ({
  currentLanguage,
  onSelectLanguage,
  onContinue,
}) => {
  const [selected, setSelected] = useState<Language>(currentLanguage);
  const t = TRANSLATIONS[selected];

  const handlePick = (lang: Language) => {
    setSelected(lang);
    onSelectLanguage(lang);
    playButtonChime();
  };

  const handleProceed = () => {
    onSelectLanguage(selected);
    onContinue();
  };

  return (
    <div className="fixed inset-0 w-full h-[100dvh] h-screen flex flex-col items-center justify-center p-4 sm:p-6 bg-[#EBDEBE] text-[#24180F] overflow-y-auto select-none">
      {/* Background Lighting & Glows - Optimized zero-cost radial gradients */}
      <div
        className="fixed inset-0 pointer-events-none overflow-hidden z-0"
        style={{
          background:
            'radial-gradient(circle at 50% 15%, rgba(222, 109, 39, 0.12) 0%, rgba(250, 244, 230, 0.4) 40%, transparent 70%)',
        }}
      />

      {/* Decorative Outer Screen Inset Border */}
      <div className="fixed inset-3 sm:inset-5 border border-[#DE6D27]/30 rounded-2xl pointer-events-none shadow-[inset_0_0_20px_rgba(222,109,39,0.06)]">
        <div className="absolute inset-1.5 border border-[#24180F]/15 rounded-xl pointer-events-none" />
        <div className="absolute top-2 left-2 w-3.5 h-3.5 border-t-2 border-l-2 border-[#DE6D27]" />
        <div className="absolute top-2 right-2 w-3.5 h-3.5 border-t-2 border-r-2 border-[#DE6D27]" />
        <div className="absolute bottom-2 left-2 w-3.5 h-3.5 border-b-2 border-l-2 border-[#DE6D27]" />
        <div className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b-2 border-r-2 border-[#DE6D27]" />
      </div>

      {/* Central Modal Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: -15 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-[440px] my-auto py-2"
      >
        <div className="w-full rounded-2xl p-5 sm:p-7 shadow-[0_20px_50px_rgba(78,48,26,0.18)] border-2 paper-texture-ivory text-[#24180F] border-[#DE6D27]/50 bg-[#FAF7F0] relative overflow-hidden flex flex-col items-center">
          {/* Card Inset Foil Borders */}
          <div className="absolute inset-2.5 sm:inset-3 border border-[#DE6D27]/30 rounded-xl pointer-events-none" />
          <div className="absolute inset-3.5 sm:inset-4 border border-[#EBDEBE] rounded-lg pointer-events-none" />

          {/* Top Emblem Logo */}
          <div className="scale-90 sm:scale-100 origin-center mb-1">
            <MoodLogo variant="green" size="md" animatedSteam={true} />
          </div>

          {/* Title Header */}
          <div className="text-center mt-1 mb-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#FAF4E6] border border-[#DE6D27]/40 shadow-xs mb-2">
              <Globe className="w-3 h-3 text-[#DE6D27]" />
              <span className="font-cinzel text-[8.5px] sm:text-[9.5px] tracking-[0.25em] uppercase font-bold text-[#DE6D27]">
                LANGUAGE SELECTION
              </span>
            </div>

            <h2
              className={`text-lg sm:text-xl font-bold tracking-wide text-[#24180F] ${
                selected === 'ku' || selected === 'ar' ? 'font-arabic' : 'font-cinzel'
              }`}
            >
              {t.selectLanguageTitle}
            </h2>

            <p
              className={`text-xs text-[#7A5030] mt-1 italic ${
                selected === 'ku' || selected === 'ar' ? 'font-arabic' : 'font-garamond'
              }`}
            >
              {t.selectLanguageSubtitle}
            </p>
          </div>

          {/* 3 Language Options Grid */}
          <div className="w-full space-y-2.5 sm:space-y-3 my-1">
            {LANGUAGE_OPTIONS.map((lang) => {
              const isSelected = selected === lang.id;
              return (
                <motion.button
                  key={lang.id}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handlePick(lang.id)}
                  className={`w-full p-3.5 sm:p-4 rounded-xl border-2 transition-all flex items-center justify-between cursor-pointer relative overflow-hidden group text-left ${
                    lang.dir === 'rtl' ? 'flex-row-reverse text-right' : 'flex-row text-left'
                  } ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#FAF4E6] via-[#F6EBCE] to-[#FAF4E6] border-[#DE6D27] shadow-[0_4px_16px_rgba(222,109,39,0.22)] ring-2 ring-[#DE6D27]/20'
                      : 'bg-[#FAF7F0] border-[#EBDEBE] hover:border-[#DE6D27]/60 hover:bg-[#FAF4E6]/60 shadow-xs'
                  }`}
                >
                  {/* Left (or Right for RTL): Language Badge and Text */}
                  <div
                    className={`flex items-center gap-3 min-w-0 ${
                      lang.dir === 'rtl' ? 'flex-row-reverse' : 'flex-row'
                    }`}
                  >
                    {/* Circle Flag / Symbol Badge */}
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-base flex-shrink-0 transition-all ${
                        isSelected
                          ? 'bg-[#DE6D27] text-white shadow-md scale-105'
                          : 'bg-[#FAF4E6] border border-[#DE6D27]/30 text-[#DE6D27] group-hover:border-[#DE6D27]'
                      }`}
                    >
                      <span>{lang.flagSymbol}</span>
                    </div>

                    {/* Language Names */}
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-sm sm:text-base font-bold text-[#24180F] block ${
                            lang.id === 'ku' || lang.id === 'ar' ? 'font-arabic' : 'font-cinzel'
                          }`}
                        >
                          {lang.nativeName}
                        </span>
                        {lang.id === 'ku' && (
                          <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#DE6D27]/15 text-[#DE6D27] font-semibold">
                            بادینی
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-[#7A5030] font-montserrat tracking-wide block truncate">
                        {lang.subName}
                      </span>
                    </div>
                  </div>

                  {/* Radio / Check indicator */}
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center border-2 transition-all flex-shrink-0 ${
                      isSelected
                        ? 'border-[#DE6D27] bg-[#DE6D27] text-white'
                        : 'border-[#DECFA9] bg-transparent group-hover:border-[#DE6D27]/60'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Continue / Proceed Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleProceed}
            className="w-full mt-5 py-3.5 px-6 rounded-xl secondary-gradient-btn text-white font-bold text-xs sm:text-sm tracking-[0.2em] uppercase shadow-[0_6px_20px_rgba(222,109,39,0.35)] flex items-center justify-center gap-2 cursor-pointer border border-[#F6EBCE]/30 hover:brightness-105 transition-all"
          >
            <Sparkles className="w-4 h-4 text-[#FAF4E6]" />
            <span
              className={
                selected === 'ku' || selected === 'ar'
                  ? 'font-arabic text-sm tracking-normal'
                  : 'font-cinzel'
              }
            >
              {t.continueButton}
            </span>
            {t.dir === 'rtl' ? (
              <ArrowLeft className="w-4 h-4 text-[#FAF4E6]" />
            ) : (
              <ArrowRight className="w-4 h-4 text-[#FAF4E6]" />
            )}
          </motion.button>

          {/* Bottom Security Note */}
          <div className="mt-3 text-center">
            <span className="font-montserrat text-[8px] sm:text-[9px] tracking-[0.2em] text-[#7A5030] uppercase font-medium">
              MOOD LOUNGE • DUHOK VIP
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
