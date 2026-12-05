import type { WalnutAndroidContext } from './walnut';

/** @walnut_method
 * name: Click New List
 * description: Click the New list control in Microsoft To Do
 * actionType: custom_click_new_list
 * context: android
 * needsLocator: false
 * category: Navigation
 */
export async function clickNewList(ctx: WalnutAndroidContext) {
  await ctx.clickByText('New list');
  ctx.log('Clicked the New list control');
}
