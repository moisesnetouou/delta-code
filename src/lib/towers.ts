export interface TowerCell {
  color: string;
  twinkle: boolean;
  delay: string;
}

const LEVELS = ["#1E6B57", "#175443", "#113E34", "#0D2E28"];

/**
 * Pixel "commit towers" for the footer. Seeded LCG, so server and client
 * render the same columns. `peak` is the tallest column in cells.
 */
export function buildTowers(count: number, peak: number, seed: number) {
  let state = seed;
  const rnd = () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
  const step = peak / (count + 2);

  return Array.from({ length: count }, (_, i) => {
    const height = Math.max(
      2,
      Math.round((peak - i * step) * (0.55 + rnd() * 0.55)),
    );
    return Array.from({ length: height }, (_, j): TowerCell => {
      const top = j === height - 1;
      const glow = top && rnd() < 0.3;
      return {
        color: glow
          ? "#00D9FF"
          : LEVELS[Math.min(3, Math.floor((j / height) * 4))],
        twinkle: top || rnd() < 0.14,
        delay: `${(rnd() * 3.6).toFixed(2)}s`,
      };
    });
  });
}
