import { expect, test } from '@playwright/test';
import { TransferFundsPage } from '../pages/TranferFundsPage';
import { OpenNewAccountPage } from '../OpenNewAccountPage';

let newAccountId;
let fromAccountId;

test.beforeEach(async ({page}) => {
  await page.goto('/parabank');
});

test('Open a new bank account', async ({ page }) => {
  const accountPage = new OpenNewAccountPage(page);

  await accountPage.goto();

  await accountPage.selectAccountType('1');
  await expect(accountPage.fromAccountSelect).not.toBeEmpty();

  await accountPage.submitAccountForm();

  newAccountId = await accountPage.getNewAccountId();
  await accountPage.verifyAccountCreation(newAccountId);
});

test('Transfer funds between own banking accounts', async ({ page }) => {
  test.skip(newAccountId === null || newAccountId === undefined, 'Skipping test because newAccountIs is not set');
  
  const transferFundsPage = new TransferFundsPage(page);

  await transferFundsPage.goto();

  const amount = '123';
  fromAccountId = await transferFundsPage.getFromAccountId();

  await transferFundsPage.fillTransferDetails(amount, newAccountId);

  await transferFundsPage.submitTransfer();

  await transferFundsPage.verifyTransferSuccess(
    amount,
    fromAccountId,
    newAccountId
  );
});