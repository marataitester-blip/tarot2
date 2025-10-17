
import React from 'react';
import { useLocalization } from '../hooks/useLocalization';

const WorkshopPage: React.FC = () => {
  const { t } = useLocalization();

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-4xl md:text-5xl font-bold text-amber-400 mb-8 text-center">{t.workshopTitle}</h1>
      <div className="space-y-6 text-slate-300 leading-relaxed bg-slate-800/50 p-8 rounded-lg">
        <p>The "Hero's Journey" Tarot was born from a unique collaboration between human intuition and artificial intelligence. It began as a series of conversations, prompts, and artistic explorations, seeking to redefine the classic archetypes for a modern world.</p>
        <p>Each image was co-created with an AI, iterating through hundreds of versions to find the perfect visual language. The process was a dance between detailed human direction and the AI's unexpected interpretations, resulting in a deck that feels both timeless and entirely new.</p>
        <div className="grid grid-cols-2 gap-4 my-6">
            <img src="https://picsum.photos/seed/sketch1/400/300" alt="Sketch 1" className="rounded-lg shadow-md" />
            <img src="https://picsum.photos/seed/sketch2/400/300" alt="Sketch 2" className="rounded-lg shadow-md" />
        </div>
        <p>This "behind the scenes" look is a testament to the power of creative partnership in the digital age. It's not about replacing the artist, but augmenting their vision, opening doors to possibilities that were previously unimaginable.</p>
      </div>
    </div>
  );
};

export default WorkshopPage;
