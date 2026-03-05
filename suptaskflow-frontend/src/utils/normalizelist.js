/**
 * Ensures a list object always has a `cards` array,
 * and that each card always has a `labels` array.
 */
export function normalizeList(list) {
  return {
    ...list,
    cards: (list.cards || []).map(card => ({
      ...card,
      labels: card.labels || [],
    })),
  };
}

export function normalizeLists(lists) {
  return (lists || []).map(normalizeList);
}
