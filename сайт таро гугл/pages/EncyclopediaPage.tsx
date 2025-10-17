
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { tarotDeck } from '../constants';
import { useLocalization } from '../hooks/useLocalization';
import { TarotCardType } from '../types';

const EncyclopediaPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const { t, language, getCardName } = useLocalization();

  const filteredDeck = useMemo(() => {
    if (!searchTerm) {
      return tarotDeck;
    }
    return tarotDeck.filter((card: TarotCardType) =>
      getCardName(card).toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, getCardName]);

  return (
    <div>
      <h1 className="text-4xl md:text-5xl font-bold text-amber-400 mb-4 text-center">{t.encyclopediaTitle}</h1>
      <div className="mb-8 max-w-lg mx-auto">
        <input
          type="text"
          placeholder={t.encyclopediaSearch}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 rounded-full bg-slate-800 text-white border-2 border-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
        {filteredDeck.map((card) => (
          <Link to={`/card/${card.id}`} key={card.id} className="group">
            <div className="aspect-[2/3] w-full transition-transform duration-300 transform group-hover:scale-105 group-hover:-translate-y-2">
              <img
                src={card.imageUrl}
                alt={getCardName(card)}
                className="w-full h-full object-cover rounded-lg shadow-lg shadow-black/40"
              />
            </div>
            <p className="mt-2 text-center text-sm font-semibold text-slate-300 group-hover:text-amber-400 transition-colors">
              {getCardName(card)}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default EncyclopediaPage;
