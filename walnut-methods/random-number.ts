import type { WalnutBaseContext } from './walnut';
import { randomInt } from 'node:crypto';

/** @walnut_method
 * name: Generate Random Number
 * description: Generate a random integer between 1 and 100 and store it in $[randomNumber]
 * actionType: custom_generate_random_number
 * context: shared
 * needsLocator: false
 * category: Data Processing
 * modules: node:crypto
 */
export async function generateRandomNumber(ctx: WalnutBaseContext) {
  const value = randomInt(1, 101);
  ctx.setVariable('randomNumber', value);
  ctx.log('Generated a random integer between 1 and 100 and stored it in $[randomNumber]');
}
