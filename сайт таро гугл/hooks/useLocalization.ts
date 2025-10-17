
import { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import { localization } from '../constants';
import type { Language } from '../types';

export const useLocalization = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLocalization must be used within a LanguageProvider');
  }

  const { language, toggleLanguage } = context;
  const t = localization[language];

  const getCardName = (card: { name: { [key in Language]: string } }) => card.name[language];
  const getCardDescription = (card: { description: { [key in Language]: string } }) => card.description[language];

  return { language, toggleLanguage, t, getCardName, getCardDescription };
};
