import { useState } from 'react';

export function useLocalStorage(key, initialValue) {
  // 7.2.2. Initialize state with value from localStorage or initialValue [cite: 154, 155]
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue; 
    } catch (error) {
      return initialValue; }
  });

  // 7.2.3. Setter function that syncs with localStorage 
  const setValue = (newValue) => {
    setStoredValue(newValue);
    window.localStorage.setItem(key, JSON.stringify(newValue)); 
  };

  return [storedValue, setValue]; 
}

