import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AppStage, Language } from './types';
import { SplashView } from './components/SplashView';
import { LanguageSelectView } from './components/LanguageSelectView';
import { EnvelopeView } from './components/EnvelopeView';
import { InvitationCard } from './components/InvitationCard';

export default function App() {
  const [stage, setStage] = useState<AppStage>('splash');
  const [language, setLanguage] = useState<Language>('ku');
  const [guestName, setGuestName] = useState<string>('Honored Guest');

  return (
    <main className="fixed inset-0 w-full h-[100dvh] h-screen bg-[#EBDEBE] text-[#24180F] flex flex-col items-center justify-center overflow-hidden font-body select-none selection:bg-[#DE6D27]/30 selection:text-[#24180F]">
      <AnimatePresence mode="wait">
        {stage === 'splash' && (
          <motion.div
            key="stage-splash"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full flex flex-col items-center justify-center overflow-hidden gpu-layer"
          >
            <SplashView onComplete={() => setStage('language')} />
          </motion.div>
        )}

        {stage === 'language' && (
          <motion.div
            key="stage-language"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full flex flex-col items-center justify-center overflow-hidden gpu-layer"
          >
            <LanguageSelectView
              currentLanguage={language}
              onSelectLanguage={setLanguage}
              onContinue={() => setStage('envelope')}
            />
          </motion.div>
        )}

        {stage === 'envelope' && (
          <motion.div
            key="stage-envelope"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full flex flex-col items-center justify-center overflow-hidden gpu-layer"
          >
            <EnvelopeView
              language={language}
              onLanguageChange={setLanguage}
              guestName={guestName}
              onOpenComplete={() => setStage('card')}
            />
          </motion.div>
        )}

        {stage === 'card' && (
          <motion.div
            key="stage-card"
            initial={{ opacity: 0, y: 15, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full flex flex-col items-center justify-center overflow-hidden gpu-layer"
          >
            <InvitationCard
              language={language}
              onLanguageChange={setLanguage}
              guestName={guestName}
              onUpdateGuestName={setGuestName}
              onReplay={() => setStage('envelope')}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
