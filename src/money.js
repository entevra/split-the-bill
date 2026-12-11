// Amounts are whole cents everywhere in this project, so 12.50 is 1250.
// Adding and dividing whole numbers avoids surprises like 0.1 + 0.2.

/** Turns text such as "12.50", "12.5" or "12" into cents. */
export function parseAmount(text) {
  const match = /^(\d{1,7})(?:\.(\d{1,2}))?$/.exec(text);
  if (!match) throw new Error(`"${text}" is not an amount. Write it like 12.50.`);
  const [, whole, part = ''] = match;
  return Number(whole) * 100 + Number(part.padEnd(2, '0'));
}

/** Turns cents into text: 1250 becomes "12.50". */
export function formatAmount(cents) {
  const whole = Math.floor(cents / 100);
  const part = String(cents % 100).padStart(2, '0');
  return `${whole}.${part}`;
}
