import type { TestSet } from '../../types/question';

export function downloadTest(test: TestSet): void {
  const blob = new Blob([JSON.stringify(test, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${test.title.replace(/[^\p{L}\p{N}_-]+/gu, '-')}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
}