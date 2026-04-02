import { useState } from 'react';

export function useQueue(initialQueue = []) {
  const [queue, setQueue] = useState(initialQueue);

  // Enqueue: Add an item to the rear (end) of the array
  const enqueue = (item) => {
    setQueue((prev) => [...prev, item]); 
  };

  // Dequeue: Remove an item from the front (start) of the array
  const dequeue = () => {
    if (queue.length === 0) return null;
    const item = queue[0];
    setQueue((prev) => prev.slice(1));
    return item;
  };

  const peek = () => {
    return queue.length > 0 ? queue[0] : null;
  };

  const clear = () => setQueue([]);

  const isEmpty = queue.length === 0;

  return { queue, enqueue, dequeue, peek, clear, isEmpty };
}
