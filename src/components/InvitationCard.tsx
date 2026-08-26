import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MoodLogo,
  MoodVerticalMotif,
} from './MoodLogo';
import { Language } from '../types';
import { TRANSLATIONS, LANGUAGE_OPTIONS } from '../utils/translations';
import { playButtonChime } from '../utils/audio';
import {
  Calendar,
  Clock,
  MapPin,
  ExternalLink,
  Sparkles,
  Globe,
  Check,
  RotateCcw,
} from 'lucide-react';

interface InvitationCardProps {
  language: Language;
  onLanguageChange?: (lang: Language) => void;
  guestName?: string;
  onUpdateGuestName?: (name: string) => void;
  onReplay?: () => void;
}

const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/CgnKvdy8URiMrcd66';
const TARGET_DATE = new Date('2026-08-29T18:00:00');

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
}

export const InvitationCard: React.FC<InvitationCardProps> = ({
  language,
  onLanguageChange,
  onReplay,
}) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft());
  const [showLangMenu, setShowLangMenu] = useState(false);

  const t = TRANSLATIONS[language];
  const isRTL = t.dir === 'rtl';

  function calculateTimeLeft(): TimeLeft {
    const now = new Date().getTime();
    const difference = TARGET_DATE.getTime() - now;

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true };
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    return { days, hours, minutes, seconds, isExpired: false };
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number) => {
    const formatted = String(num).padStart(2, '0');
    // If Kurdish or Arabic, we can show numerals nicely or standard
    return formatted;
  };

  return (
    <div
      dir={t.dir}
      className={`fixed inset-0 w-full h-[100dvh] h-screen flex flex-col items-center justify-center p-3 sm:p-6 bg-[#EBDEBE] text-[#24180F] overflow-y-auto overflow-x-hidden select-none ${
        isRTL ? 'font-arabic' : 'font-body'
      }`}
    >
      {/* Background Ambient Glows - Optimized zero-cost radial gradients */}
      <div
        className="fixed inset-0 pointer-events-none overflow-hidden z-0"
        style={{
          background:
            'radial-gradient(circle at 50% 20%, rgba(222, 109, 39, 0.12) 0%, rgba(250, 244, 230, 0.4) 45%, transparent 70%)',
        }}
      >
        {/* Brand Vertical Pattern Watermark in Background */}
        <div className="absolute top-0 right-4 sm:right-8 h-full opacity-10 flex flex-col items-center pointer-events-none">
          <MoodVerticalMotif variant="noir" className="h-full" />
        </div>
        <div className="absolute top-0 left-4 sm:left-8 h-full opacity-10 flex flex-col items-center pointer-events-none hidden md:flex">
          <MoodVerticalMotif variant="noir" className="h-full" />
        </div>
      </div>

      {/* Top Floating Utility Bar (Language Selector & Replay) */}
      <div className="fixed top-3 sm:top-5 left-3 right-3 sm:left-6 sm:right-6 flex items-center justify-between z-50 pointer-events-none">
        {/* Left: Replay Button */}
        {onReplay ? (
          <button
            onClick={onReplay}
            title={t.replayInvitation}
            className="pointer-events-auto flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF4E6] border border-[#DE6D27]/30 shadow-xs text-xs font-semibold text-[#24180F] hover:border-[#DE6D27] hover:bg-[#FAF4E6] transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#DE6D27]" />
            <span className="hidden xs:inline text-[11px]">
              {language === 'ku' || language === 'ar' ? t.replayInvitation : 'Replay'}
            </span>
          </button>
        ) : <div />}

        {/* Right: Language Dropdown */}
        {onLanguageChange && (
          <div className="relative pointer-events-auto">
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
                  className={`absolute ${isRTL ? 'left-0' : 'right-0'} mt-2 w-44 rounded-xl bg-[#FAF7F0] border-2 border-[#DE6D27]/50 shadow-xl p-1.5 z-50 overflow-hidden gpu-layer`}
                >
                  {LANGUAGE_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => {
                        onLanguageChange(opt.id);
                        setShowLangMenu(false);
                        playButtonChime();
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                        isRTL ? 'text-right flex-row-reverse' : 'text-left flex-row'
                      } ${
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
        )}
      </div>

      {/* Main Luxury Invitation Card */}
      <div className="relative z-10 w-full max-w-[460px] flex items-center justify-center my-auto py-2 gpu-layer">
        <div className="w-full rounded-2xl p-5 sm:p-7 shadow-[0_16px_40px_rgba(78,48,26,0.15)] border-2 paper-texture-ivory text-[#24180F] border-[#DE6D27]/50 bg-[#FAF7F0] relative overflow-hidden flex flex-col justify-between">
          {/* Outer Secondary Terracotta Foil Inset Frame */}
          <div className="absolute inset-2.5 sm:inset-3 border border-[#DE6D27]/35 rounded-xl pointer-events-none" />

          {/* Inner Fine Main Inset Frame */}
          <div className="absolute inset-3.5 sm:inset-4 border border-[#EBDEBE] rounded-lg pointer-events-none" />

          {/* Corner Decorative Flourishes in Terracotta */}
          <div className="absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-[#DE6D27] pointer-events-none" />
          <div className="absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 border-[#DE6D27] pointer-events-none" />
          <div className="absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 border-[#DE6D27] pointer-events-none" />
          <div className="absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-[#DE6D27] pointer-events-none" />

          {/* --- CARD HEADER --- */}
          <div className="relative flex flex-col items-center text-center">
            {/* Header Badge */}
            <div className="flex items-center gap-2 mb-1.5 px-3.5 py-0.5 rounded-full bg-[#FAF4E6] border border-[#DE6D27]/40 shadow-xs">
              <div className="h-[1px] w-4 bg-[#DE6D27]" />
              <span
                className={`text-[8px] sm:text-[9px] uppercase font-bold text-[#DE6D27] ${
                  language === 'ku' || language === 'ar'
                    ? 'font-arabic tracking-normal'
                    : 'font-cinzel-decorative tracking-[0.25em] sm:tracking-[0.3em]'
                }`}
              >
                {t.vipPass}
              </span>
              <div className="h-[1px] w-4 bg-[#DE6D27]" />
            </div>

            {/* Central Official Brand Logo */}
            <div className="py-0.5 scale-90 sm:scale-100 origin-center">
              <MoodLogo variant="noir" size="md" animatedSteam={true} />
            </div>

            {/* Occasion / Invitation Title */}
            <div className="mt-1 flex flex-col items-center">
              <h1
                className={`text-sm sm:text-base font-bold uppercase text-center text-[#24180F] ${
                  language === 'ku' || language === 'ar'
                    ? 'font-arabic tracking-normal text-base sm:text-lg'
                    : 'font-cinzel tracking-[0.2em]'
                }`}
              >
                {t.occasion}
              </h1>
            </div>
          </div>

          {/* Fine Ornamental Divider */}
          <div className="flex items-center justify-center gap-2.5 my-2">
            <div className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#DE6D27]/50" />
            <div className="w-1.5 h-1.5 rotate-45 border border-[#DE6D27] bg-[#DE6D27]/20" />
            <div className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#DE6D27]/50" />
          </div>

          {/* Short Invitation Text */}
          <div className="my-1.5 text-center px-2 sm:px-4">
            <p
              className={`text-xs sm:text-[13px] text-[#3E291B] leading-snug font-normal ${
                language === 'ku' || language === 'ar'
                  ? 'font-arabic leading-relaxed'
                  : 'font-garamond italic'
              }`}
            >
              {t.invitationBody}
            </p>
          </div>

          {/* --- LIVE COUNTDOWN SECTION --- */}
          <div className="my-2.5 px-2 py-2 rounded-xl bg-gradient-to-b from-[#FAF4E6] to-[#F5ECE0] border border-[#DE6D27]/30 shadow-xs">
            <div className="flex items-center justify-center gap-1.5 mb-1.5 text-[#DE6D27]">
              <Sparkles className="w-3 h-3 animate-pulse" />
              <span
                className={`text-[8.5px] sm:text-[9.5px] font-bold uppercase ${
                  language === 'ku' || language === 'ar'
                    ? 'font-arabic tracking-normal'
                    : 'font-cinzel tracking-[0.22em]'
                }`}
              >
                {timeLeft.isExpired ? t.countdownExpired : t.countdownTitle}
              </span>
              <Sparkles className="w-3 h-3 animate-pulse" />
            </div>

            <div className="grid grid-cols-4 gap-1.5 text-center">
              {/* Days */}
              <div className="bg-[#FAF7F0] border border-[#DE6D27]/25 rounded-lg py-1.5 px-1 shadow-[0_2px_4px_rgba(0,0,0,0.03)]">
                <span className="font-cinzel text-base sm:text-lg font-bold text-[#DE6D27] block leading-tight">
                  {formatNumber(timeLeft.days)}
                </span>
                <span
                  className={`text-[7.5px] sm:text-[8px] text-[#7A5030] uppercase font-semibold block mt-0.5 ${
                    language === 'ku' || language === 'ar' ? 'font-arabic' : 'font-montserrat tracking-[0.15em]'
                  }`}
                >
                  {t.days}
                </span>
              </div>

              {/* Hours */}
              <div className="bg-[#FAF7F0] border border-[#DE6D27]/25 rounded-lg py-1.5 px-1 shadow-[0_2px_4px_rgba(0,0,0,0.03)]">
                <span className="font-cinzel text-base sm:text-lg font-bold text-[#DE6D27] block leading-tight">
                  {formatNumber(timeLeft.hours)}
                </span>
                <span
                  className={`text-[7.5px] sm:text-[8px] text-[#7A5030] uppercase font-semibold block mt-0.5 ${
                    language === 'ku' || language === 'ar' ? 'font-arabic' : 'font-montserrat tracking-[0.15em]'
                  }`}
                >
                  {t.hours}
                </span>
              </div>

              {/* Minutes */}
              <div className="bg-[#FAF7F0] border border-[#DE6D27]/25 rounded-lg py-1.5 px-1 shadow-[0_2px_4px_rgba(0,0,0,0.03)]">
                <span className="font-cinzel text-base sm:text-lg font-bold text-[#DE6D27] block leading-tight">
                  {formatNumber(timeLeft.minutes)}
                </span>
                <span
                  className={`text-[7.5px] sm:text-[8px] text-[#7A5030] uppercase font-semibold block mt-0.5 ${
                    language === 'ku' || language === 'ar' ? 'font-arabic' : 'font-montserrat tracking-[0.15em]'
                  }`}
                >
                  {t.mins}
                </span>
              </div>

              {/* Seconds */}
              <div className="bg-[#FAF7F0] border border-[#DE6D27]/25 rounded-lg py-1.5 px-1 shadow-[0_2px_4px_rgba(0,0,0,0.03)]">
                <span className="font-cinzel text-base sm:text-lg font-bold text-[#DE6D27] block leading-tight">
                  {formatNumber(timeLeft.seconds)}
                </span>
                <span
                  className={`text-[7.5px] sm:text-[8px] text-[#7A5030] uppercase font-semibold block mt-0.5 ${
                    language === 'ku' || language === 'ar' ? 'font-arabic' : 'font-montserrat tracking-[0.15em]'
                  }`}
                >
                  {t.secs}
                </span>
              </div>
            </div>
          </div>

          {/* Fine Ornamental Divider */}
          <div className="flex items-center justify-center gap-2.5 my-1.5">
            <div className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#DE6D27]/50" />
            <div className="w-1.5 h-1.5 rotate-45 border border-[#DE6D27] bg-[#DE6D27]/20" />
            <div className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#DE6D27]/50" />
          </div>

          {/* --- EVENT SPECIFICATION DETAILS (STACKED VERTICALLY) --- */}
          <div className="flex flex-col gap-2 my-1">
            {/* Date & Time */}
            <div className="p-2 sm:p-2.5 rounded-xl border-2 flex items-center justify-between bg-[#FAF4E6] border-[#EBDEBE] shadow-xs">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="p-1.5 rounded-lg bg-[#DE6D27]/15 text-[#DE6D27] flex-shrink-0">
                  <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
                <div className="min-w-0">
                  <span
                    className={`block text-[7.5px] sm:text-[8px] uppercase text-[#7A5030] font-semibold ${
                      language === 'ku' || language === 'ar' ? 'font-arabic' : 'font-montserrat tracking-[0.2em]'
                    }`}
                  >
                    {t.dateTimeLabel}
                  </span>
                  <span
                    className={`block text-[11px] sm:text-xs font-bold truncate text-[#24180F] mt-0.5 ${
                      language === 'ku' || language === 'ar' ? 'font-arabic' : 'font-cinzel'
                    }`}
                  >
                    {t.dateValue}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1 text-[#7A5030] bg-[#FAF7F0] px-2 py-0.5 sm:py-1 rounded-lg border border-[#DE6D27]/20 flex-shrink-0">
                <Clock className="w-3 h-3 text-[#DE6D27] inline" />
                <span
                  className={`text-[9.5px] sm:text-[10.5px] font-semibold ${
                    language === 'ku' || language === 'ar' ? 'font-arabic' : 'font-montserrat'
                  }`}
                >
                  {t.timeValue}
                </span>
              </div>
            </div>

            {/* Venue & Location (Direct link to Google Maps) */}
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 sm:p-2.5 rounded-xl border-2 flex items-center justify-between bg-[#FAF4E6] border-[#EBDEBE] hover:border-[#DE6D27] transition-all group shadow-xs cursor-pointer"
              title="Open location in Google Maps"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="p-1.5 rounded-lg bg-[#DE6D27]/15 text-[#DE6D27] flex-shrink-0 group-hover:bg-[#DE6D27] group-hover:text-white transition-colors">
                  <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
                <div className="min-w-0">
                  <span
                    className={`block text-[7.5px] sm:text-[8px] uppercase text-[#7A5030] font-semibold ${
                      language === 'ku' || language === 'ar' ? 'font-arabic' : 'font-montserrat tracking-[0.2em]'
                    }`}
                  >
                    {t.venueLabel}
                  </span>
                  <span
                    className={`block text-[11px] sm:text-xs font-bold truncate text-[#24180F] mt-0.5 ${
                      language === 'ku' || language === 'ar' ? 'font-arabic' : 'font-cinzel'
                    }`}
                  >
                    {t.venueName}
                  </span>
                </div>
              </div>

              <span
                className={`text-[9.5px] sm:text-[10.5px] text-[#DE6D27] font-semibold flex items-center gap-1 bg-[#FAF7F0] px-2 py-0.5 sm:py-1 rounded-lg border border-[#DE6D27]/20 group-hover:border-[#DE6D27] flex-shrink-0 ${
                  language === 'ku' || language === 'ar' ? 'font-arabic' : 'font-montserrat'
                }`}
              >
                {t.mapsButton} <ExternalLink className="w-2.5 h-2.5 inline flex-shrink-0" />
              </span>
            </a>
          </div>

          {/* Bottom Luxury Seal Accent */}
          <div
            className={`mt-3 pt-2 border-t border-[#DE6D27]/25 flex items-center justify-between text-[#7A5030] text-[8px] uppercase ${
              language === 'ku' || language === 'ar' ? 'font-arabic tracking-normal' : 'font-montserrat tracking-[0.25em]'
            }`}
          >
            <span>{t.vipBadge}</span>
            <span className="text-[#DE6D27] font-bold">•</span>
            <span>Mood Lounge</span>
          </div>
        </div>
      </div>
    </div>
  );
};
