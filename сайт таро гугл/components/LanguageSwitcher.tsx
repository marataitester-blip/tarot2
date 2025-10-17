
import React from 'react';
import { useLocalization } from '../hooks/useLocalization';

const LanguageSwitcher: React.FC = () => {
  const { language, toggleLanguage } = useLocalization();

  return (
    <button
      onClick={toggleLanguage}
      className="relative w-14 h-7 bg-slate-700 rounded-full flex items-center transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
    >
      <span
        className={`absolute left-1 transition-transform duration-300 transform ${
          language === 'ru' ? 'translate-x-0' : 'translate-x-7'
        } w-5 h-5 bg-slate-200 rounded-full`}
      />
      <span className="w-1/2 text-center text-xs font-bold text-slate-400">RU</span>
      <span className="w-1/2 text-center text-xs font-bold text-slate-400">EN</span>
    </button>
  );
};

export default LanguageSwitcher;
