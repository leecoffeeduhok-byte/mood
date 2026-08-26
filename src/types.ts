export type Language = 'ku' | 'ar' | 'en';

export type AppStage = 'splash' | 'language' | 'envelope' | 'card';

export type CardTheme = 'champagne' | 'obsidian';

export interface LanguageOption {
  id: Language;
  nativeName: string;
  subName: string;
  region: string;
  flagSymbol?: string;
  dir: 'rtl' | 'ltr';
}

export interface TranslationStrings {
  languageName: string;
  subName: string;
  dir: 'rtl' | 'ltr';
  brandName: string;
  brandSubtitle: string;
  vipPass: string;
  occasion: string;
  invitationBody: string;
  countdownTitle: string;
  countdownExpired: string;
  days: string;
  hours: string;
  mins: string;
  secs: string;
  dateTimeLabel: string;
  dateValue: string;
  timeValue: string;
  venueLabel: string;
  venueName: string;
  mapsButton: string;
  vipBadge: string;
  envelopeVipPass: string;
  envelopeTeaserOccasion: string;
  envelopeGuestAccess: string;
  envelopeBottomMood: string;
  tapToOpenSeal: string;
  guestDefaultName: string;
  selectLanguageTitle: string;
  selectLanguageSubtitle: string;
  continueButton: string;
  replayInvitation: string;
}

export interface GuestRSVP {
  guestName: string;
  email?: string;
  status: 'confirmed' | 'declined' | 'pending';
  plusOnes: number;
  dietaryOrNotes: string;
  confirmationCode: string;
  confirmedAt?: string;
}

export interface EventInfo {
  brandName: string;
  tagline: string;
  occasion: string;
  date: string;
  dayOfWeek: string;
  time: string;
  venueName: string;
  hallOrArea: string;
  address: string;
  city: string;
  locationUrl?: string;
  googleMapsUrl?: string;
  wazeUrl?: string;
  dressCode: string;
  dressCodeDesc: string;
  highlights: string[];
}
