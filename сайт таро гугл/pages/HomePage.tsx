
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { tarotDeck } from '../constants';
import { useLocalization } from '../hooks/useLocalization';
import type { TarotCardType } from '../types';

const HomePage: React.FC = () => {
  const [dailyCard, setDailyCard] = useState<TarotCardType | null>(null);
  const { t, language, getCardName, getCardDescription } = useLocalization();

  useEffect(() => {
    const getDailyCard = () => {
      const storedData = localStorage.getItem('dailyTarotCard');
      const oneDay = 24 * 60 * 60 * 1000;

      if (storedData) {
        const { cardId, timestamp } = JSON.parse(storedData);
        if (Date.now() - timestamp < oneDay) {
          const card = tarotDeck.find(c => c.id === cardId);
          setDailyCard(card || null);
          return;
        }
      }

      const randomIndex = Math.floor(Math.random() * tarotDeck.length);
      const newCard = tarotDeck[randomIndex];
      setDailyCard(newCard);
      localStorage.setItem('dailyTarotCard', JSON.stringify({ cardId: newCard.id, timestamp: Date.now() }));
    };

    getDailyCard();
  }, []);

  return (
    <div className="text-center">
      <h1 className="text-4xl md:text-5xl font-bold text-amber-400 mb-4">{t.homeTitle}</h1>
      <p className="max-w-2xl mx-auto text-slate-300 mb-8">{t.homeSubtitle}</p>
      
      {dailyCard && (
        <div className="max-w-xs mx-auto my-8 transition-opacity duration-1000 animate-fade-in">
           <div className="group perspective-1000">
                <div className="relative w-full aspect-[2/3] transform-style-3d transition-transform duration-500 group-hover:scale-105">
                     <img
                        src={dailyCard.imageUrl}
                        alt={getCardName(dailyCard)}
                        className="w-full h-full object-cover rounded-2xl shadow-2xl shadow-amber-900/50"
                    />
                </div>
           </div>
          <h3 className="text-2xl font-semibold mt-6 text-white">{getCardName(dailyCard)}</h3>
          <p className="text-slate-400 mt-2">{getCardDescription(dailyCard)}</p>
        </div>
      )}

      <Link
        to="/readings"
        className="inline-block bg-amber-500 text-slate-900 font-bold py-3 px-8 rounded-full text-lg hover:bg-amber-400 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-amber-500/30"
      >
        {t.homeCTA}
      </Link>
    </div>
  );
};

export default HomePage;
