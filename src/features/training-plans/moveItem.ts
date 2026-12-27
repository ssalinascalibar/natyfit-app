export type MoveDirection = 'up' | 'down';

export const moveItem = <T extends { id: string }>(items: T[], id: string, direction: MoveDirection): T[] => {
  const index = items.findIndex(item => item.id === id);
  const targetIndex = index + (direction === 'up' ? -1 : 1);

  if (index === -1 || targetIndex < 0 || targetIndex >= items.length) return items;

  const reorderedItems = [...items];
  reorderedItems[index] = items[targetIndex];
  reorderedItems[targetIndex] = items[index];

  return reorderedItems;
};
