/**
 * Computes normalized vertical reading progress in [0, 1].
 * Safe against non-scrollable pages, negative overscroll, and non-finite inputs.
 */
export function calculateScrollProgress(
  scrollY: number,
  scrollHeight: number,
  clientHeight: number,
): number {
  if (
    !Number.isFinite(scrollY) ||
    !Number.isFinite(scrollHeight) ||
    !Number.isFinite(clientHeight)
  ) {
    return 0;
  }

  const maxScroll = scrollHeight - clientHeight;
  if (maxScroll <= 0) {
    return 0;
  }

  const ratio = scrollY / maxScroll;
  if (ratio <= 0) {
    return 0;
  }
  if (ratio >= 1) {
    return 1;
  }
  return ratio;
}

/**
 * Converts a normalized [0, 1] progress value into an integer percentage [0, 100].
 */
export function formatScrollPercentage(progress: number): number {
  if (!Number.isFinite(progress)) {
    return 0;
  }
  const clamped = Math.min(1, Math.max(0, progress));
  return Math.round(clamped * 100);
}
