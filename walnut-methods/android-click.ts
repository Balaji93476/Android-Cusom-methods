import type { WalnutContext } from './walnut';

/** @walnut_method
 * name: Click Element on Android
 * description: Click on element ${selector} on Android
 * actionType: custom_android_click
 * context: web
 * needsLocator: true
 * category: Android
 */
export async function androidClick(ctx: WalnutContext) {
  if (ctx.platform !== 'web') return;

  // ctx.args[0] = selector value from ${selector} placeholder
  const selector = ctx.args[0];

  ctx.log('Android click on: ' + selector);

  await ctx.waitForVisible(selector);
  await ctx.click(selector);
}
