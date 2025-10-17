import { GoogleGenAI, Type, Modality } from "@google/genai";
import type { TarotCardType } from '../types';
import { tarotDeck } from '../constants';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const getReadingInterpretation = async (cards: { card: TarotCardType; position: string }[], language: 'en' | 'ru'): Promise<string> => {
  const cardList = cards.map(c => `${c.position}: ${c.card.name[language]}`).join(', ');
  const langInstruction = language === 'ru' ? 'Ответь на русском языке.' : 'Respond in English.';
  
  const prompt = `
    You are a wise and insightful Tarot reader.
    A person has drawn the following cards in a spread: ${cardList}.
    Provide a cohesive and thoughtful interpretation of this reading.
    Weave the meanings of the cards together into a narrative that addresses their positions.
    Keep the tone mystical but clear.
    ${langInstruction}
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error getting interpretation from Gemini:", error);
    return language === 'ru' ? "Произошла ошибка при получении толкования." : "An error occurred while getting the interpretation.";
  }
};

export const findUserArcana = async (text: string, language: 'en' | 'ru'): Promise<{ card: TarotCardType | null, portrait: string }> => {
  const cardNames = tarotDeck.map(c => `"${c.name.en}"`).join(', ');
  const langInstruction = language === 'ru' ? 'Ответь на русском языке.' : 'Respond in English.';

  const prompt = `
    You are an AI with a deep understanding of psychology and Tarot archetypes.
    Your task is to analyze the user's text and match it to one of the 80 Tarot cards from the "Hero's Journey" deck.
    Then, you must write a short, insightful psychological portrait based on the user's text and the chosen card.

    User's text: "${text}"

    List of available Arcana: [${cardNames}]

    Instructions:
    1.  Read the user's text carefully.
    2.  Choose the ONE Tarot card from the list that best represents the user's personality, situation, or energy.
    3.  Write a unique psychological portrait (3-4 sentences) that connects the user's text to the archetype of the chosen card.
    4.  Format your response as a JSON object with two keys: "cardName" (the English name of the card you chose) and "portrait" (the psychological portrait text).

    ${langInstruction}
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    cardName: { type: Type.STRING },
                    portrait: { type: Type.STRING }
                },
                required: ['cardName', 'portrait']
            }
        }
    });
    
    const jsonString = response.text.trim();
    const result = JSON.parse(jsonString);

    const foundCard = tarotDeck.find(c => c.name.en === result.cardName) || null;
    return { card: foundCard, portrait: result.portrait };
  } catch (error) {
    console.error("Error finding user arcana:", error);
    const errorText = language === 'ru' ? "Не удалось определить ваш Аркан. Попробуйте переформулировать запрос." : "Could not determine your Arcana. Please try rephrasing your request.";
    return { card: null, portrait: errorText };
  }
};

export const generateArcanaImage = async (cardName: string, userText: string): Promise<string | null> => {
    const prompt = `
        Create a visually stunning, symbolic image representing the ${cardName} tarot card archetype.
        The image should be deeply inspired by the following user self-description: "${userText}".
        Style: A blend of digital painting, dark fantasy, magical realism, and cosmic nebulas.
        Key colors: Deep purples, midnight blues, and brilliant, warm gold accents.
        The mood must be mystical, powerful, and introspective.
        Do not include any text, letters, or numbers in the image.
        The composition should be vertical, like a tarot card.
    `;

    try {
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: prompt,
            config: {
              numberOfImages: 1,
              outputMimeType: 'image/png',
              aspectRatio: '3:4',
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
            return `data:image/png;base64,${base64ImageBytes}`;
        }
        return null;
    } catch (error) {
        console.error("Error generating image with Imagen:", error);
        return null;
    }
};


export const generateSpeech = async (text: string): Promise<string | null> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' },
            },
        },
      },
    });
    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    return base64Audio || null;
  } catch (error) {
    console.error("Error generating speech:", error);
    return null;
  }
};