import { useState, useEffect, useCallback } from 'react';

// Funzione di fallback senza API (usa solo le traduzioni esistenti)
const useAutoTranslate = (text, sourceLang = 'it', targetLang = 'it') => {
  const [translatedText, setTranslatedText] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);
  
  const translateText = useCallback(async (textToTranslate) => {
    if (!textToTranslate || textToTranslate.trim() === '') {
      setTranslatedText('');
      return;
    }
    
    // Se la lingua di destinazione è la stessa della sorgente, non tradurre
    if (targetLang === sourceLang) {
      setTranslatedText(textToTranslate);
      return;
    }
    
    setIsTranslating(true);
    
    try {
      // Usa Google Translate API (versione gratuita con limitazioni)
      const response = await fetch(
        `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sourceLang}&tl=${targetLang}&dt=t&q=${encodeURIComponent(textToTranslate)}`
      );
      
      if (response.ok) {
        const data = await response.json();
        const translated = data[0]?.map(item => item[0]).join('') || textToTranslate;
        setTranslatedText(translated);
      } else {
        // Fallback: mostra testo originale
        setTranslatedText(textToTranslate);
      }
    } catch (error) {
      console.error('Errore traduzione:', error);
      // Fallback: mostra testo originale
      setTranslatedText(textToTranslate);
    } finally {
      setIsTranslating(false);
    }
  }, [sourceLang, targetLang]);
  
  useEffect(() => {
    translateText(text);
  }, [text, translateText]);
  
  return { translatedText, isTranslating };
};

export default useAutoTranslate;