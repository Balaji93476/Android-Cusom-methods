import type { WalnutBaseContext, WalnutWebContext } from './walnut';
import { randomInt } from 'node:crypto';

/** @walnut_method
 * name: Generate Random String
 * description: Generate an alphanumeric random string of length ${length} and store it in $[randomString]
 * actionType: custom_generate_random_string
 * context: shared
 * needsLocator: false
 * modules: node:crypto
 * category: Data Processing
 */
export async function generateRandomString(ctx: WalnutBaseContext) {
  const length = Number(ctx.args[0]);
  const outputVariable = ctx.args[1];

  if (!Number.isSafeInteger(length) || length < 1) {
    throw new Error('length must be a positive safe integer');
  }
  if (!outputVariable) {
    throw new Error('an output runtime variable is required');
  }

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let value = '';
  for (let i = 0; i < length; i++) {
    value += alphabet[randomInt(alphabet.length)];
  }

  ctx.setVariable(outputVariable, value);
  ctx.log('Generated a random string of length ' + length + ' and stored it in $[' + outputVariable + ']');
}

/** @walnut_method
 * name: Generate Random String and Fill Login Fields
 * description: Generate an alphanumeric random string of length ${length}, store it in $[randomString], and fill the Username and Password fields
 * actionType: custom_generate_random_string_and_fill_login
 * context: web
 * needsLocator: false
 * modules: node:crypto
 * category: Data Processing
 */
export async function generateRandomStringAndFillLogin(ctx: WalnutWebContext) {
  const length = Number(ctx.args[0]);

  if (!Number.isSafeInteger(length) || length < 1) {
    throw new Error('length must be a positive safe integer');
  }

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let value = '';
  for (let i = 0; i < length; i++) {
    value += alphabet[randomInt(alphabet.length)];
  }

  ctx.setVariable('randomString', value);
  await ctx.page.getByRole('textbox', { name: 'Username' }).fill(value);
  await ctx.page.getByRole('textbox', { name: 'Password' }).fill(value);
  ctx.log('Generated a random string of length ' + length + ', stored it in $[randomString], and filled both login fields');
}
