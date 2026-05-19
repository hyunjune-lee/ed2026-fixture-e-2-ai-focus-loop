export function createFocusBlocks(items) {
  return items.map((item, index) => ({ title: item.title, start: `${9 + index}:00`, minutes: 50 }));
}
