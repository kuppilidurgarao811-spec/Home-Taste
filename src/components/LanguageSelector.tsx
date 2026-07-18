import React, { useState } from 'react';
import { Globe, Check } from 'lucide-react';
import { Language } from '../types';

interface LanguageSelectorProps {
  currentLang: Language;
  onLangChange: (lang: Language) => void;
}

export default function LanguageSelector({ currentLang, onLangChange }: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    { code: 'en' as Language, label: 'English' },
    { code: 'hi' as Language, label: 'हिंदी (Hindi)' },
    { code: 'te' as Language, label: 'తెలుగు (Telugu)' },
    { code: 'ta' as Language, label: 'தமிழ் (Tamil)' },
  ];

  const currentLabel = languages.find((l) => l.code === currentLang)?.label || 'English';

  return (
    <div className="relative inline-block text-left" id="lang-selector-container">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 bg-white hover:bg-gray-50 text-sm text-gray-700 font-medium transition-all cursor-pointer shadow-sm"
        id="lang-selector-btn"
      >
        <Globe className="w-4 h-4 text-[#FF6B35]" />
        <span>{currentLabel.split(' ')[0]}</span>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div
            className="absolute right-0 mt-2 w-48 rounded-2xl bg-white border border-gray-100 shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200"
            id="lang-selector-dropdown"
          >
            <div className="px-4 py-1.5 text-xs font-semibold text-gray-400 border-b border-gray-50 mb-1">
              Select Language / भाषा चुनें
            </div>
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  onLangChange(lang.code);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between px-4 py-2 text-sm text-left hover:bg-orange-50 hover:text-[#FF6B35] transition-colors cursor-pointer ${
                  currentLang === lang.code
                    ? 'text-[#FF6B35] font-semibold bg-orange-50/50'
                    : 'text-gray-700'
                }`}
              >
                <span>{lang.label}</span>
                {currentLang === lang.code && <Check className="w-4 h-4" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
