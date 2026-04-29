import { useState, useEffect } from 'react';

export function useTypewriter(
  words: string[],
  typingSpeed = 65,
  deletingSpeed = 35,
  pause = 1600,
) {
  const [displayed, setDisplayed] = useState('');
  const [idx, setIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[idx % words.length];
    const t = setTimeout(() => {
      if (!deleting) {
        setDisplayed(current.slice(0, displayed.length + 1));
        if (displayed.length + 1 === current.length) {
          setTimeout(() => setDeleting(true), pause);
        }
      } else {
        setDisplayed(current.slice(0, displayed.length - 1));
        if (displayed.length - 1 === 0) {
          setDeleting(false);
          setIdx(i => i + 1);
        }
      }
    }, deleting ? deletingSpeed : typingSpeed);
    return () => clearTimeout(t);
  }, [displayed, deleting, idx, words, typingSpeed, deletingSpeed, pause]);

  return displayed;
}
