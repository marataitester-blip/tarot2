
import React, { useState, useCallback } from 'react';
import { useLocalization } from '../hooks/useLocalization';
import { tarotDeck, SPREADS } from '../constants';
import type { TarotCardType, Spread } from '../types';
import TarotCard from '../components/TarotCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { getReadingInterpretation, generateSpeech } from '../services/geminiService';

// Audio decoding utility functions
function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
): Promise<AudioBuffer> {
  const sampleRate = 24000;
  const numChannels = 1;
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}


const ReadingsPage: React.FC = () => {
  const { t, language } = useLocalization();
  const [selectedSpread, setSelectedSpread] = useState<Spread | null>(SPREADS[0]);
  const [drawnCards, setDrawnCards] = useState<(TarotCardType | null)[]>([]);
  const [interpretation, setInterpretation] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [isAudioLoading, setIsAudioLoading] = useState(false);
  const [areCardsFlipped, setAreCardsFlipped] = useState(false);
  const [audioContext, setAudioContext] = useState<AudioContext | null>(null);

  const handleDrawCards = () => {
    if (!selectedSpread) return;
    setInterpretation('');
    setAreCardsFlipped(false);
    const deckCopy = [...tarotDeck];
    const newCards: TarotCardType[] = [];
    for (let i = 0; i < selectedSpread.cardCount; i++) {
      const randomIndex = Math.floor(Math.random() * deckCopy.length);
      newCards.push(deckCopy.splice(randomIndex, 1)[0]);
    }
    setDrawnCards(newCards);
    
    setTimeout(() => {
        setAreCardsFlipped(true);
    }, 500);
  };
  
  const handleGetInterpretation = useCallback(async () => {
    if (drawnCards.some(c => c === null) || !selectedSpread) return;
    setIsLoading(true);
    setInterpretation('');
    const cardsWithPositions = drawnCards.map((card, index) => ({
      card: card!,
      position: selectedSpread.positions(language)[index],
    }));
    const result = await getReadingInterpretation(cardsWithPositions, language);
    setInterpretation(result);
    setIsLoading(false);
  }, [drawnCards, selectedSpread, language]);

  const playAudio = useCallback(async () => {
    if (!interpretation || isAudioLoading) return;
    setIsAudioLoading(true);
    
    let ctx = audioContext;
    if (!ctx) {
        const newCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        setAudioContext(newCtx);
        ctx = newCtx;
    }
    
    const audioData = await generateSpeech(interpretation);
    if (audioData && ctx) {
      try {
        const decodedBytes = decode(audioData);
        const audioBuffer = await decodeAudioData(decodedBytes, ctx);
        const source = ctx.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(ctx.destination);
        source.start();
      } catch (error) {
          console.error("Failed to play audio:", error);
      }
    }
    setIsAudioLoading(false);
  }, [interpretation, isAudioLoading, audioContext]);

  return (
    <div className="text-center">
      <h1 className="text-4xl md:text-5xl font-bold text-amber-400 mb-4">{t.readingsTitle}</h1>
      <p className="max-w-2xl mx-auto text-slate-300 mb-8">{t.readingsSubtitle}</p>
      
      <div className="max-w-md mx-auto my-8">
        <div className="flex space-x-2 bg-slate-800 p-1 rounded-full">
            {SPREADS.map(spread => (
                <button 
                    key={spread.id}
                    onClick={() => {
                        setSelectedSpread(spread);
                        setDrawnCards([]);
                        setInterpretation('');
                    }}
                    className={`w-full py-2 px-4 rounded-full text-sm font-semibold transition-colors duration-300 ${selectedSpread?.id === spread.id ? 'bg-amber-500 text-slate-900' : 'text-slate-300 hover:bg-slate-700'}`}
                >
                    {spread.name(language)}
                </button>
            ))}
        </div>
      </div>

      <button
        onClick={handleDrawCards}
        disabled={!selectedSpread}
        className="bg-amber-500 text-slate-900 font-bold py-3 px-8 rounded-full text-lg hover:bg-amber-400 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-amber-500/30 disabled:bg-slate-600 disabled:cursor-not-allowed"
      >
        {t.drawCards}
      </button>

      {drawnCards.length > 0 && (
        <div className="mt-12 animate-fade-in">
          <h2 className="text-3xl font-semibold text-white mb-6">{t.readingResult}</h2>
          <div className={`grid gap-4 md:gap-6 items-start justify-center ${
              selectedSpread?.cardCount === 1 ? 'max-w-xs mx-auto' : `grid-cols-2 md:grid-cols-3 lg:grid-cols-${selectedSpread?.cardCount}`
            }`}>
            {drawnCards.map((card, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="w-full max-w-[150px]">
                    <TarotCard card={card} isFlipped={areCardsFlipped} />
                </div>
                <p className="mt-3 font-semibold text-amber-300 text-sm">{selectedSpread?.positions(language)[index]}</p>
                <p className="text-white text-xs">{card ? card.name[language] : ''}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 max-w-3xl mx-auto">
            {!interpretation && !isLoading && areCardsFlipped && (
              <button onClick={handleGetInterpretation} className="bg-indigo-600 text-white font-bold py-2 px-6 rounded-full hover:bg-indigo-500 transition-colors duration-300">
                {t.getInterpretation}
              </button>
            )}
            {isLoading && (
                <div>
                    <LoadingSpinner/>
                    <p className="mt-2 text-slate-400">{t.loadingInterpretation}</p>
                </div>
            )}
            {interpretation && (
              <div className="bg-slate-800/50 p-6 rounded-lg text-left animate-fade-in">
                <p className="text-slate-200 whitespace-pre-wrap">{interpretation}</p>
                <button
                    onClick={playAudio}
                    disabled={isAudioLoading}
                    className="mt-4 flex items-center space-x-2 bg-teal-600 text-white font-semibold py-2 px-4 rounded-full hover:bg-teal-500 transition-colors duration-300 disabled:bg-slate-500"
                >
                    {isAudioLoading ? (
                        <>
                            <div className="w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin"></div>
                            <span>{t.generatingAudio}</span>
                        </>
                    ) : (
                        <>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" /></svg>
                            <span>{t.audioPlayback}</span>
                        </>
                    )}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ReadingsPage;
