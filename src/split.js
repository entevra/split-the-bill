/**
 * Splits a bill evenly. `total` is in cents.
 * Returns one share in cents for each person.
 */
export function splitEvenly(total, people) {
  if (!Number.isInteger(people) || people < 1) {
    throw new Error('The number of people must be a whole number, 1 or more.');
  }
  const share = Math.floor(total / people);
  return Array(people).fill(share);
}
