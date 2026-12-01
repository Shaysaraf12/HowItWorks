import { useEffect, useState } from 'react';

const STORAGE_KEY = 'text-size';

// Percentages of the browser's own font size, so personal settings still apply.
export const TEXT_SIZES = [
  { id: 'normal', label: 'רגיל', value: '112.5%' },
  { id: 'large', label: 'גדול', value: '131.25%' },
  { id: 'largest', label: 'גדול מאוד', value: '150%' },
];

function readSavedSize() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return TEXT_SIZES.some(({ id }) => id === saved) ? saved : 'normal';
  } catch {
    return 'normal'; // Storage can be blocked by browser settings.
  }
}

export function useTextSize() {
  const [size, setSize] = useState(readSavedSize);

  useEffect(() => {
    document.documentElement.style.fontSize = TEXT_SIZES.find(({ id }) => id === size).value;
    try {
      localStorage.setItem(STORAGE_KEY, size);
    } catch {
      // The choice still applies for this visit.
    }
  }, [size]);

  return [size, setSize];
}
