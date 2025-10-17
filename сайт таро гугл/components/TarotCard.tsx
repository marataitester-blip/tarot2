
import React from 'react';
import type { TarotCardType } from '../types';

interface TarotCardProps {
  card: TarotCardType | null;
  isFlipped?: boolean;
}

const TarotCard: React.FC<TarotCardProps> = ({ card, isFlipped = true }) => {
  const cardBackUrl = "https://cdn.jsdelivr.net/gh/marataitester-blip/tarot/card_back.png";

  return (
    <div className="perspective-1000 w-full aspect-[2/3]">
      <div 
        className={`relative w-full h-full transform-style-3d transition-transform duration-700 ${isFlipped ? 'rotate-y-180' : ''}`}
      >
        {/* Card Back */}
        <div className="absolute w-full h-full backface-hidden">
          <img 
            src={cardBackUrl} 
            alt="Card Back" 
            className="w-full h-full object-cover rounded-xl shadow-lg shadow-black/50"
          />
        </div>
        {/* Card Front */}
        <div className="absolute w-full h-full backface-hidden rotate-y-180">
          {card ? (
            <img
              src={card.imageUrl}
              alt={card.name.en}
              className="w-full h-full object-cover rounded-xl shadow-lg shadow-black/50"
            />
          ) : (
             <div className="w-full h-full bg-slate-800 rounded-xl flex items-center justify-center">
                <span className="text-slate-500">?</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TarotCard;
