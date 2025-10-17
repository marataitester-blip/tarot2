
import React from 'react';
import { useLocalization } from '../hooks/useLocalization';
import { tarotDeck } from '../constants';

const ShopPage: React.FC = () => {
  const { t, getCardName } = useLocalization();
  const displayCard = tarotDeck.find(c => c.id === 22) || tarotDeck[0]; // The Hero card

  return (
    <div className="max-w-2xl mx-auto text-center">
      <h1 className="text-4xl md:text-5xl font-bold text-amber-400 mb-8">{t.shopTitle}</h1>
      <div className="bg-slate-800/50 p-8 rounded-lg flex flex-col md:flex-row items-center gap-8">
        <div className="md:w-1/2">
          <img src={displayCard.imageUrl} alt={getCardName(displayCard)} className="rounded-xl shadow-2xl shadow-black/50" />
        </div>
        <div className="md:w-1/2 md:text-left">
          <h2 className="text-3xl font-bold text-white mb-4">The Hero's Journey Tarot Deck</h2>
          <p className="text-slate-300 mb-6">Embark on your own journey of self-discovery with this unique 80-card deck. Perfect for both beginners and experienced readers.</p>
          <a
            href="#"
            className="inline-block bg-amber-500 text-slate-900 font-bold py-3 px-8 rounded-full text-lg hover:bg-amber-400 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-amber-500/30"
          >
            {t.shopAction}
          </a>
        </div>
      </div>
    </div>
  );
};

export default ShopPage;
