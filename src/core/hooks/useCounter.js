import { useState } from 'react';

export function useCounter(initial = 0, { min = 0, max = 365, step = 1 } = {}) {
  const [value, setValue] = useState(initial);

  function increment() {
    setValue((current) => Math.min(max, current + step));
  }

  function decrement() {
    setValue((current) => Math.max(min, current - step));
  }

  function reset() {
    setValue(initial);
  }

  return { value, increment, decrement, reset };
}
