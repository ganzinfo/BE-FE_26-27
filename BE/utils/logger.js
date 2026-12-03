/**
 * Központi naplózó segédmodul a részletes (verbose) logok kezeléséhez.
 * A verbose mód `--verbose` parancssori kapcsolóval vagy `VERBOSE=true` környezeti változóval kapcsolható be.
 */
export const isVerbose =
  process.argv.includes('--verbose') || process.env.VERBOSE === 'true';

/**
 * Részletes naplóüzenet kiírása kizárólag verbose módban.
 */
export function verboseLog(...args) {
  if (isVerbose) {
    console.log(...args);
  }
}

export default {
  isVerbose,
  verboseLog,
};
