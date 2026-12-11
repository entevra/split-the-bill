import { formatAmount, parseAmount } from './money.js';
import { splitEvenly } from './split.js';

const [amount, people] = process.argv.slice(2);

if (amount === undefined || people === undefined) {
  console.error('Usage: node src/cli.js <amount> <people>');
  console.error('Example: node src/cli.js 30.00 3');
  process.exit(1);
}

try {
  const shares = splitEvenly(parseAmount(amount), Number(people));
  shares.forEach((share, index) => {
    console.log(`Person ${index + 1}: ${formatAmount(share)}`);
  });
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
