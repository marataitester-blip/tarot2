
import React from 'react';
import { useLocalization } from '../hooks/useLocalization';

const BlogPage: React.FC = () => {
  const { t } = useLocalization();

  const chapters = [
    { title: "Chapter 1: The Fool's Commute", content: "The city hummed with a morning rhythm, a concrete beast waking from its slumber. Leo, clutching a worn messenger bag, felt like the Fool on the subway platform - one step away from the edge, not with fear, but with a dizzying sense of possibility..." },
    { title: "Chapter 2: The Magician of the Maker Space", content: "In a warehouse buzzing with 3D printers and laser cutters, he met Maya. She was a creator, a Magician who could turn digital dreams into tangible reality. She showed him how to manifest his ideas, not with wands, but with code and filament..." },
    { title: "Chapter 3: The Devil's Deal on the 34th Floor", content: "The job offer was tempting. A corner office, a six-figure salary, a golden cage. It felt like the Devil's handshake, a promise of security at the cost of his creative soul. He saw the chains of attachment glittering under the fluorescent lights..." },
  ];

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-4xl md:text-5xl font-bold text-amber-400 mb-8 text-center">{t.blogTitle}</h1>
      <div className="space-y-12">
        {chapters.map((chapter, index) => (
          <div key={index} className="bg-slate-800/50 p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold text-amber-300 mb-3">{chapter.title}</h2>
            <p className="text-slate-300 leading-relaxed">{chapter.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogPage;
