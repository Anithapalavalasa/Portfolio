'use strict';
'use client';

import { useState, useEffect } from 'react';

interface TypingAnimationProps {
  words: string[];
}

export default function TypingAnimation({ words }: TypingAnimationProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    if (words.length === 0) return;

    const currentWord = words[currentWordIndex];
    
    const handleTyping = () => {
      if (!isDeleting) {
        // Typing
        setDisplayedText(currentWord.substring(0, displayedText.length + 1));
        setTypingSpeed(100);

        if (displayedText === currentWord) {
          // Pause before deleting
          setIsDeleting(true);
          setTypingSpeed(2000); // Wait 2s
        }
      } else {
        // Deleting
        setDisplayedText(currentWord.substring(0, displayedText.length - 1));
        setTypingSpeed(50);

        if (displayedText === '') {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
          setTypingSpeed(500); // Pause before next word
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, typingSpeed, words, currentWordIndex]);

  return (
    <span className="text-accent font-semibold typing-cursor">
      {displayedText}
    </span>
  );
}
