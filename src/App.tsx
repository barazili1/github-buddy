import React, { useState, useEffect } from 'react';
import SplashScreen from './components/SplashScreen';
import { AppleGame } from './components/AppleGame';
import SettingsView from './components/SettingsView';
import CrashGame from './components/CrashGame';
import ParticleBackground from './components/ParticleBackground';
import { ViewState, Platform, AccessKey, SelectedGame } from './types';
import { translations, Language } from './utils/translations';
import { audioManager } from './utils/audioManager';
import { getPlatform, getGameView } from './utils/platforms';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('splash');
  const [lang, setLang] = useState<Language>('ar');
  const [userId, setUserId] = useState<string>('');
  const selectedPlatform: Platform = 'melbet';
  const [selectedGame, setSelectedGame] = useState<SelectedGame>('apple');
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [accessKeyData, setAccessKeyData] = useState<AccessKey | null>(null);

  const rawT = translations[lang];
  
  const processTranslations = (obj: any): any => {
    const platformName = getPlatform(selectedPlatform).name;
    const newT: any = {};
    for (const key in obj) {
      if (typeof obj[key] === 'string') {
        newT[key] = obj[key].replace(/1xBet|Linebet|WINWIN|GOOBET|DBBET|MELBET/gi, platformName);
      } else {
        newT[key] = obj[key];
      }
    }
    return newT;
  };

  const t = processTranslations(rawT);
  const isArabic = lang === 'ar';

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--primary-color', '#FACC15');
    root.style.setProperty('--primary-color-rgb', '250,204,21');
    root.style.setProperty('--primary-glow', 'rgba(250,204,21, 0.55)');
  }, [selectedPlatform]);

  useEffect(() => {
    const initAudio = () => {
        audioManager.resume();
        document.removeEventListener('click', initAudio);
    };
    document.addEventListener('click', initAudio);
    return () => document.removeEventListener('click', initAudio);
  }, []);

  const handleSplashComplete = () => {
    setView('settings');
  };

  const handleConditionsSubmit = (id: string) => {
    setUserId(id);
    setAccessKeyData({ key: id, expiresAt: Date.now() + 86400000 });
    setView(getGameView(selectedGame));
  };

  const handleBack = () => {
    audioManager.playClick();
    setView('settings');
  };
  
  const toggleLanguage = (l: Language) => {
      audioManager.playClick();
      setLang(l);
      setIsLangMenuOpen(false);
  };

  const renderContent = () => {
    switch (view) {
      case 'settings':
        return (
          <SettingsView 
            onComplete={handleConditionsSubmit} 
            selectedGame={selectedGame}
            onSelectGame={setSelectedGame}
            lang={lang} 
            t={t} 
            platform={selectedPlatform} 
          />
        );

      case 'crash_game':
        return (
          <CrashGame 
            onBack={handleBack}
            userId={userId}
            platform={selectedPlatform}
            t={t}
          />
        );

      case 'apple_game':
      case 'info':
      default:
        return (
          <AppleGame 
            onBack={handleBack} 
            accessKeyData={accessKeyData} 
            language={lang} 
            onLanguageChange={toggleLanguage} 
            platform={selectedPlatform} 
            userId={userId}
          />

        );
    }
  };

  return (
    <div dir={isArabic ? 'rtl' : 'ltr'} className={isArabic ? 'font-arabic' : 'font-sans'}>
      <ParticleBackground />
      {view === 'splash' && <SplashScreen onComplete={handleSplashComplete} language={lang} />}
      
      <div 
        className={`fixed inset-0 bg-transparent text-white flex flex-col transition-opacity duration-1000 ${view === 'splash' ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      >
        <main className="flex-1 overflow-y-auto custom-scrollbar relative z-10">
            <div 
              className="absolute inset-0 opacity-[0.07] pointer-events-none" 
              style={{ 
                  backgroundImage: 'linear-gradient(var(--primary-color) 1px, transparent 1px), linear-gradient(90deg, var(--primary-color) 1px, transparent 1px)', 
                  backgroundSize: '40px 40px'
              }} 
            />
            <div className="min-h-full w-full max-w-lg mx-auto relative z-10">
                {renderContent()}
            </div>
        </main>
      </div>
    </div>
  );
};

export default App;