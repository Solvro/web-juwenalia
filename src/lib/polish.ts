/**
 * Conjugates a quantitative noun based on its count.
 * (1, 'jabł', 'ko', 'ka', 'ek) => '1 jabłko'
 * (2, 'jabł', 'ko', 'ka', 'ek) => '2 jabłka'
 * (5, 'jabł', 'ko', 'ka', 'ek) => '5 jabłek'
 */
export function conjugateNumeric(
  count: number,
  base: string,
  suffixSingular: string,
  suffixA: string,
  suffixB: string,
) {
  if (count === 1) {
    return `1 ${base}${suffixSingular}`;
  }
  const countString = count.toString();
  if (count >= 12 && count <= 14) {
    // Exception for numbers 12, 13 and 14, which are conjugated differently
    return `${countString} ${base}${suffixB}`;
  }
  const remainder = count % 10;
  const isGenitivePlural = remainder <= 1 || remainder >= 5;
  return `${countString} ${base}${isGenitivePlural ? suffixB : suffixA}`;
}
