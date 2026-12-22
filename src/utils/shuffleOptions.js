const FIXED_ORDER_SETS = [
  ['TRUE', 'FALSE', 'NOT GIVEN'],
  ['a', 'an', 'the', '- (no article)'],
  ['a', 'an', 'The', '- (no article)'],
];

function isFixedOrder(options) {
  return FIXED_ORDER_SETS.some(
    (fixed) =>
      fixed.length === options.length &&
      fixed.every((val, idx) => val === options[idx])
  );
}

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Deterministically shuffles multiple-choice options using the question id as seed,
 * so the correct answer is evenly distributed across positions without jumping on re-render.
 * Keeps standard logical orders (e.g. TRUE / FALSE / NOT GIVEN, articles a/an/the/-) intact.
 */
export function shuffleOptions(options, seed = '') {
  if (!Array.isArray(options) || options.length < 2 || isFixedOrder(options)) {
    return options;
  }
  const result = [...options];
  let state = hashString(String(seed));
  for (let i = result.length - 1; i > 0; i -= 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = state % (i + 1);
    const tmp = result[i];
    result[i] = result[j];
    result[j] = tmp;
  }
  return result;
}
