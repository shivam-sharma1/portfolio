export const initialSlots = (photoCount, cardCount) => ({
  slots: Array.from({ length: cardCount }, (_, i) => i),
  prev: Array(cardCount).fill(null),
  steps: Array(cardCount).fill(0),
  shows: Array(photoCount).fill(0),
});

// A card only moves to a photo nobody is showing; with none free, two cards swap photos.
export const advanceSlots = (state, card, photoCount) => {
  const slots = [...state.slots];
  const prev = [...state.prev];
  const steps = [...state.steps];
  const shows = [...state.shows];
  const cardCount = slots.length;
  const current = slots[card];

  let free = null;
  for (let k = 1; k < photoCount; k += 1) {
    const candidate = (current + k) % photoCount;
    if (!slots.includes(candidate)) {
      free = candidate;
      break;
    }
  }

  if (free !== null) {
    slots[card] = free;
    prev[card] = current;
    steps[card] += 1;
    shows[free] += 1;
  } else if (cardCount > 1) {
    const other = (card + 1) % cardCount;
    const a = slots[card];
    const b = slots[other];
    slots[card] = b;
    slots[other] = a;
    prev[card] = a;
    prev[other] = b;
    steps[card] += 1;
    steps[other] += 1;
    shows[a] += 1;
    shows[b] += 1;
  } else {
    steps[card] += 1;
    shows[current] += 1;
  }

  return { slots, prev, steps, shows };
};
