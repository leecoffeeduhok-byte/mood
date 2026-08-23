import React, { useState, useEffect } from 'react';
import {
  MoodLogo,
  MoodVerticalMotif,
} from './MoodLogo';
import { EventInfo } from '../types';
import {
  Calendar,
  Clock,
  MapPin,
  ExternalLink,
  Sparkles,
} from 'lucide-react';

interface InvitationCardProps {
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

const DEFAULT_EVENT: EventInfo = {
  brandName: 'MOOD LOUNGE',
  tagline: 'An Elevated Sanctuary of Taste & Atmosphere',
  occasion: 'PRIVATE VIP GRAND OPENING',
  date: 'Saturday, August 29, 2026',
  dayOfWeek: 'SATURDAY',
  time: '6:00 PM',
  venueName: 'Mood Lounge',
  hallOrArea: 'VIP Pavilion & Terrace',
  address: 'Mood Lounge',
  city: 'VIP Destination',
  locationUrl: GOOGLE_MAPS_URL,
  googleMapsUrl: GOOGLE_MAPS_URL,
  dressCode: 'Sophisticated Noir & Champagne Gold',
  dressCodeDesc: 'Elegantly tailored evening attire. Formal or high-fashion cocktail.',
  highlights: [
    'Artisan Mixology & Welcome Vintage Champagne',
    'Curated Deep Lounge Melodies & Live Instrumental Sessions',
    'Bespoke Tasting Tapas by Executive Culinary Chefs',
    'Exclusive Terrace Panorama & Private Shisha Booths',
  ],
};

export const InvitationCard: React.FC<InvitationCardProps> = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft());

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

  const formatNumber = (num: number) => String(num).padStart(2, '0');

  return (
    <div className="fixed inset-0 w-full h-[100dvh] h-screen flex flex-col items-center justify-center p-3 sm:p-6 bg-[#EBDEBE] text-[#24180F] overflow-y-auto overflow-x-hidden select-none">
      {/* Background Ambient Glows & Vertical Watermark Motifs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[680px] h-[680px] bg-gradient-to-b from-[#DE6D27]/15 via-[#FAF4E6]/40 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-20 w-72 h-72 bg-[#FFFFFF]/30 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-20 w-72 h-72 bg-[#DE6D27]/10 rounded-full blur-3xl" />

        {/* Brand Vertical Pattern Watermark in Background */}
        <div className="absolute top-0 right-4 sm:right-8 h-full opacity-10 flex flex-col items-center pointer-events-none">
          <MoodVerticalMotif variant="noir" className="h-full" />
        </div>
        <div className="absolute top-0 left-4 sm:left-8 h-full opacity-10 flex flex-col items-center pointer-events-none hidden md:flex">
          <MoodVerticalMotif variant="noir" className="h-full" />
        </div>
      </div>

      {/* Main Luxury Invitation Card */}
      <div className="relative z-10 w-full max-w-[460px] flex items-center justify-center my-auto py-2">
        <div className="w-full rounded-2xl p-5 sm:p-7 shadow-[0_20px_50px_rgba(78,48,26,0.18)] border-2 paper-texture-ivory text-[#24180F] border-[#DE6D27]/50 bg-[#FAF7F0] relative overflow-hidden flex flex-col justify-between">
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
              <span className="font-cinzel-decorative text-[8px] sm:text-[9px] tracking-[0.25em] sm:tracking-[0.3em] uppercase font-bold text-[#DE6D27]">
                VIP INVITATION PASS
              </span>
              <div className="h-[1px] w-4 bg-[#DE6D27]" />
            </div>

            {/* Central Official Brand Logo */}
            <div className="py-0.5 scale-90 sm:scale-100 origin-center">
              <MoodLogo variant="noir" size="md" animatedSteam={true} />
            </div>

            {/* Occasion / Invitation Title */}
            <div className="mt-1 flex flex-col items-center">
              <h1 className="font-cinzel text-sm sm:text-base font-bold tracking-[0.2em] uppercase text-center text-[#24180F]">
                {DEFAULT_EVENT.occasion}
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
            <p className="font-garamond text-xs sm:text-[13px] text-[#3E291B] leading-snug italic font-normal">
              You are cordially invited to experience an exclusive evening celebrating the grand opening of Mood Lounge. Join us for bespoke mixology, curated culinary craft, and an elevated atmosphere.
            </p>
          </div>

          {/* --- LIVE COUNTDOWN SECTION --- */}
          <div className="my-2.5 px-2 py-2 rounded-xl bg-gradient-to-b from-[#FAF4E6] to-[#F5ECE0] border border-[#DE6D27]/30 shadow-xs">
            <div className="flex items-center justify-center gap-1.5 mb-1.5 text-[#DE6D27]">
              <Sparkles className="w-3 h-3 animate-pulse" />
              <span className="font-cinzel text-[8.5px] sm:text-[9.5px] font-bold tracking-[0.22em] uppercase">
                {timeLeft.isExpired ? 'EVENT IN PROGRESS' : 'COUNTDOWN TO GALA'}
              </span>
              <Sparkles className="w-3 h-3 animate-pulse" />
            </div>

            <div className="grid grid-cols-4 gap-1.5 text-center">
              {/* Days */}
              <div className="bg-[#FAF7F0] border border-[#DE6D27]/25 rounded-lg py-1.5 px-1 shadow-[0_2px_4px_rgba(0,0,0,0.03)]">
                <span className="font-cinzel text-base sm:text-lg font-bold text-[#DE6D27] block leading-tight">
                  {formatNumber(timeLeft.days)}
                </span>
                <span className="font-montserrat text-[7.5px] sm:text-[8px] tracking-[0.15em] text-[#7A5030] uppercase font-semibold block mt-0.5">
                  DAYS
                </span>
              </div>

              {/* Hours */}
              <div className="bg-[#FAF7F0] border border-[#DE6D27]/25 rounded-lg py-1.5 px-1 shadow-[0_2px_4px_rgba(0,0,0,0.03)]">
                <span className="font-cinzel text-base sm:text-lg font-bold text-[#DE6D27] block leading-tight">
                  {formatNumber(timeLeft.hours)}
                </span>
                <span className="font-montserrat text-[7.5px] sm:text-[8px] tracking-[0.15em] text-[#7A5030] uppercase font-semibold block mt-0.5">
                  HOURS
                </span>
              </div>

              {/* Minutes */}
              <div className="bg-[#FAF7F0] border border-[#DE6D27]/25 rounded-lg py-1.5 px-1 shadow-[0_2px_4px_rgba(0,0,0,0.03)]">
                <span className="font-cinzel text-base sm:text-lg font-bold text-[#DE6D27] block leading-tight">
                  {formatNumber(timeLeft.minutes)}
                </span>
                <span className="font-montserrat text-[7.5px] sm:text-[8px] tracking-[0.15em] text-[#7A5030] uppercase font-semibold block mt-0.5">
                  MINS
                </span>
              </div>

              {/* Seconds */}
              <div className="bg-[#FAF7F0] border border-[#DE6D27]/25 rounded-lg py-1.5 px-1 shadow-[0_2px_4px_rgba(0,0,0,0.03)]">
                <span className="font-cinzel text-base sm:text-lg font-bold text-[#DE6D27] block leading-tight">
                  {formatNumber(timeLeft.seconds)}
                </span>
                <span className="font-montserrat text-[7.5px] sm:text-[8px] tracking-[0.15em] text-[#7A5030] uppercase font-semibold block mt-0.5">
                  SECS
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

          {/* --- EVENT SPECIFICATION DETAILS GRID --- */}
          <div className="grid grid-cols-2 gap-2.5 text-left my-1">
            {/* Date & Time */}
            <div className="p-2.5 rounded-xl border-2 flex items-start gap-2 bg-[#FAF4E6] border-[#EBDEBE] shadow-xs">
              <div className="p-1.5 rounded-lg bg-[#DE6D27]/15 text-[#DE6D27] flex-shrink-0 mt-0.5">
                <Calendar className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <span className="block font-montserrat text-[7.5px] tracking-[0.2em] uppercase text-[#7A5030] font-semibold">
                  Date & Timing
                </span>
                <span className="block font-cinzel text-[11px] sm:text-xs font-bold truncate text-[#24180F] mt-0.5">
                  Sat, Aug 29, 2026
                </span>
                <span className="block font-montserrat text-[9px] sm:text-[10px] text-[#7A5030] flex items-center gap-1 font-medium mt-0.5">
                  <Clock className="w-2.5 h-2.5 inline flex-shrink-0 text-[#DE6D27]" />{' '}
                  {DEFAULT_EVENT.time}
                </span>
              </div>
            </div>

            {/* Venue & Location (Direct link to Google Maps) */}
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl border-2 flex items-start gap-2 bg-[#FAF4E6] border-[#EBDEBE] hover:border-[#DE6D27] transition-all group shadow-xs cursor-pointer"
              title="Open location in Google Maps"
            >
              <div className="p-1.5 rounded-lg bg-[#DE6D27]/15 text-[#DE6D27] flex-shrink-0 mt-0.5 group-hover:bg-[#DE6D27] group-hover:text-white transition-colors">
                <MapPin className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <span className="block font-montserrat text-[7.5px] tracking-[0.2em] uppercase text-[#7A5030] font-semibold">
                  Venue & Location
                </span>
                <span className="block font-cinzel text-[11px] sm:text-xs font-bold truncate text-[#24180F] mt-0.5">
                  {DEFAULT_EVENT.venueName}
                </span>
                <span className="block font-montserrat text-[9px] sm:text-[10px] text-[#DE6D27] font-semibold truncate flex items-center gap-1 mt-0.5 group-hover:underline">
                  Google Maps <ExternalLink className="w-2.5 h-2.5 inline flex-shrink-0" />
                </span>
              </div>
            </a>
          </div>

          {/* Bottom Luxury Seal Accent */}
          <div className="mt-3 pt-2 border-t border-[#DE6D27]/25 flex items-center justify-between text-[#7A5030] font-montserrat text-[8px] tracking-[0.25em] uppercase">
            <span>VIP Access Guaranteed</span>
            <span className="text-[#DE6D27] font-bold">•</span>
            <span>Mood Lounge</span>
          </div>
        </div>
      </div>
    </div>
  );
};
