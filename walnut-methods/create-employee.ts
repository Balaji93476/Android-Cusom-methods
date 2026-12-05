/** @walnut_method
 * name: Create Employee
 * description: Create an employee in OrangeHRM with a generated unique last name
 * actionType: custom_create_employee
 * context: web
 * needsLocator: false
 * modules: node:crypto
 * category: HR Management
 */
import type { WalnutWebContext } from './walnut';
import { randomBytes } from 'node:crypto';

export async function createEmployee(ctx: WalnutWebContext) {
  const firstName = 'Walnut';
  const lastName = 'Employee' + randomBytes(4).toString('hex');
  const page = ctx.page;

  await page.getByRole('link', { name: 'PIM', exact: true }).click();
  await page.getByRole('heading', { name: 'Employee Information', exact: true }).waitFor({ state: 'visible' });
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  await page.getByRole('heading', { name: 'Add Employee', exact: true }).waitFor({ state: 'visible' });

  await page.getByPlaceholder('First Name').fill(firstName);
  await page.getByPlaceholder('Last Name').fill(lastName);
  await page.getByRole('button', { name: 'Save', exact: true }).click();

  await page.getByRole('heading', { name: 'Personal Details', exact: true }).waitFor({ state: 'visible' });
  await ctx.verifyValue('input[placeholder="First Name"]', firstName);
  await ctx.verifyValue('input[placeholder="Last Name"]', lastName);

  ctx.setVariable('employeeFirstName', firstName);
  ctx.setVariable('employeeLastName', lastName);
  ctx.log('Created employee ' + firstName + ' ' + lastName + ' and verified the Personal Details form');
}
