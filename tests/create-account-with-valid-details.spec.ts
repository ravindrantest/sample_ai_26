import { expect } from '@playwright/test';
import { test } from '../customFixtures/leaftapsFixture';

test.describe('Creating New Accounts', () => {
  test('Create Account with Valid Details', async ({ page, LeaftapsLogin }) => {
    const accountName = `SA-1 Account ${Date.now()}`;
    const industry = 'Computer Software';
    const industryValue = 'IND_SOFTWARE';
    const employeeCount = '42';
    const description = 'Created by Playwright test for Jira story SA-1';

    test.info().annotations.push({ type: 'Jira', description: 'SA-1' });

    // 1. Log in to Leaftaps as SALESMANAGER.
    await LeaftapsLogin.leaftapsLogin('SALESMANAGER');
    await LeaftapsLogin.clickCRMSFA();

    // 2. Open CRM/SFA, navigate to Accounts, and select Create Account.
    await page.getByRole('link', { name: 'Accounts', exact: true }).click();
    await page.getByRole('link', { name: 'Create Account', exact: true }).click();

    // 3. Verify the Create Account form is displayed.
    const accountNameField = page.locator('#accountName');
    await expect(accountNameField).toBeVisible();

    // 4. Enter a unique Account Name and optional Industry, Description, and Number of Employees.
    await accountNameField.fill(accountName);
    await page.locator('select[name="industryEnumId"]').selectOption(industryValue);
    await page.locator('#numberEmployees').fill(employeeCount);
    await page.locator('textarea[name="description"]').fill(description);

    // 5. Click Create Account.
    await page.locator('input[type="submit"][value="Create Account"]').click();

    // 6. Verify the page title is View Account.
    await expect.soft(page.getByText('View Account', { exact: true })).toBeVisible();

    // 7. Verify the Account Name and entered optional details match the submitted values.
    await expect(page.getByText(accountName)).toBeVisible();
    await expect(page.getByText(industry, { exact: true })).toBeVisible();
    await expect(page.getByText(employeeCount, { exact: true })).toBeVisible();
    await expect(page.getByText(description, { exact: true })).toBeVisible();

    // 8. Capture and verify the generated Account ID is present for later tests.
    const accountId = new URL(page.url()).searchParams.get('partyId');
    expect(accountId, 'The created account URL should include a generated Account ID').toMatch(/^\d+$/);
    test.info().annotations.push({ type: 'Account ID', description: accountId });
    await expect(page.getByText(new RegExp(`${accountName} \\(${accountId}\\)`))).toBeVisible();
  });
});
