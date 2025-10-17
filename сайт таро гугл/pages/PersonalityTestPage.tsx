import React, { useState } from 'react';
import { useLocalization } from '../hooks/useLocalization';
import { findUserArcana, generateArcanaImage } from '../services/geminiService';
import type { TarotCardType } from '../types';
import LoadingSpinner from '../components/LoadingSpinner';
import { Link } from 'react-router-dom';

const PersonalityTestPage: React.FC = () => {
  const { t, getCardName, language } = useLocalization();
  const [text, setText] = useState('');
  const [resultCard, setResultCard] = useState<TarotCardType | null>(null);
  const [portrait, setPortrait] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isImageLoading, setIsImageLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    setIsLoading(true);
    setResultCard(null);
    setPortrait('');
    setGeneratedImage(null);
    setIsImageLoading(false);

    const { card, portrait: generatedPortrait } = await findUserArcana(text, language);
    
    setResultCard(card);
    setPortrait(generatedPortrait);
    setIsLoading(false);
    
    if (card) {
        setIsImageLoading(true);
        const image = await generateArcanaImage(card.name.en, text);
        setGeneratedImage(image);
        setIsImageLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto text-center">
      <h1 className="text-4xl md:text-5xl font-bold text-amber-400 mb-4">{t.testTitle}</h1>
      <p className="text-slate-300 mb-8 max-w-2xl mx-auto">{t.testSubtitle}</p>

      <form onSubmit={handleSubmit} className="mb-8 max-w-2xl mx-auto">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t.testPlaceholder}
          rows={6}
          className="w-full p-4 rounded-lg bg-slate-800 text-white border-2 border-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-colors"
        />
        <button
          type="submit"
          disabled={isLoading || !text.trim()}
          className="mt-4 bg-amber-500 text-slate-900 font-bold py-3 px-8 rounded-full text-lg hover:bg-amber-400 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-amber-500/30 disabled:bg-slate-600 disabled:cursor-not-allowed"
        >
          {isLoading ? t.generatingPortrait : t.testAction}
        </button>
      </form>

      {isLoading && <LoadingSpinner />}

      {resultCard && portrait && (
        <div className="bg-slate-800/50 p-6 md:p-8 rounded-lg animate-fade-in mt-8">
          <h2 className="text-3xl font-semibold text-white mb-6">{t.testResult}</h2>
          <div className="grid md:grid-cols-2 gap-8 items-start">
            
            <div className="text-left">
              <div className="max-w-xs mx-auto mb-6">
                <Link to={`/card/${resultCard.id}`} className="block transition-transform duration-300 hover:scale-105">
                  <img
                    src={resultCard.imageUrl}
                    alt={getCardName(resultCard)}
                    className="w-full h-auto object-contain rounded-2xl shadow-2xl shadow-black/50"
                  />
                </Link>
              </div>
              <h3 className="text-2xl text-center md:text-left font-bold text-amber-400">{getCardName(resultCard)}</h3>
              <p className="mt-4 text-slate-200 text-lg leading-relaxed">{portrait}</p>
            </div>

            <div className="text-left">
                {isImageLoading && (
                    <div className="aspect-[3/4] w-full max-w-xs mx-auto bg-slate-900 rounded-2xl flex flex-col justify-center items-center text-center p-4">
                        <LoadingSpinner />
                        <p className="mt-4 text-slate-300 text-sm">{t.generatingImage}</p>
                    </div>
                )}
                {generatedImage && (
                    <div className="max-w-xs mx-auto animate-fade-in">
                         <img
                            src={generatedImage}
                            alt="AI generated Arcana based on your input"
                            className="w-full h-auto object-contain rounded-2xl shadow-2xl shadow-black/50"
                        />
                        <h3 className="text-2xl text-center md:text-left font-bold text-amber-400 mt-6">{t.personalVision}</h3>
                        <p className="mt-2 text-slate-300 text-center md:text-left">{t.personalVisionDescription.replace('{cardName}', getCardName(resultCard))}</p>
                    </div>
                )}
            </div>
          </div>
        </div>
      )}

      {!resultCard && portrait && !isLoading && (
        <div className="bg-red-900/50 p-6 rounded-lg animate-fade-in">
            <p className="text-red-300">{portrait}</p>
        </div>
      )}
    </div>
  );
};

export default PersonalityTestPage;