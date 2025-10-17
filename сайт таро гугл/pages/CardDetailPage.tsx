
import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { tarotDeck } from '../constants';
import { useLocalization } from '../hooks/useLocalization';
import type { TarotCardType } from '../types';

const CardDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t, getCardName, getCardDescription } = useLocalization();
  const cardId = parseInt(id || '', 10);
  const card: TarotCardType | undefined = tarotDeck.find(c => c.id === cardId);
  
  // Dummy logic for related cards
  const relatedCards = card ? tarotDeck.filter(c => c.id !== card.id).sort(() => 0.5 - Math.random()).slice(0, 3) : [];

  if (!card) {
    return <div className="text-center text-xl text-red-500">Card not found.</div>;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <button onClick={() => navigate(-1)} className="mb-6 text-amber-400 hover:text-amber-300 transition-colors">
        &larr; Back to Encyclopedia
      </button>
      <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
        <div className="w-full max-w-sm mx-auto">
            <img 
                src={card.imageUrl} 
                alt={getCardName(card)} 
                className="w-full h-auto object-contain rounded-2xl shadow-2xl shadow-black/50"
            />
        </div>
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-amber-400 mb-4">{getCardName(card)}</h1>
          <p className="text-slate-300 text-lg leading-relaxed">{getCardDescription(card)}</p>
          
          <div className="mt-10 pt-6 border-t border-slate-700">
            <h3 className="text-2xl font-semibold text-white mb-4">{t.cardDetailRelated}</h3>
            <div className="grid grid-cols-3 gap-4">
              {relatedCards.map(relatedCard => (
                <Link to={`/card/${relatedCard.id}`} key={relatedCard.id} className="group">
                  <img 
                    src={relatedCard.imageUrl} 
                    alt={getCardName(relatedCard)}
                    className="w-full h-auto object-cover rounded-md shadow-lg transition-transform duration-300 transform group-hover:scale-105"
                  />
                  <p className="text-center text-xs mt-2 text-slate-400 group-hover:text-amber-400 transition-colors">{getCardName(relatedCard)}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardDetailPage;
