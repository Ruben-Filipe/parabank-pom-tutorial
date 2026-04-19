import { Page, Locator, expect } from '@playwright/test';

export class OpenNewAccountPage {
    readonly page: Page;

    readonly openAccountLink: Locator;
    readonly accountTypeSelect: Locator;
    readonly fromAccountSelect: Locator;
    readonly openAccountButton: Locator;
    readonly newAccountId: Locator;
    readonly accountOpenedHeading: Locator;
    readonly successMessage: Locator;
    readonly newAccountMessage: Locator;

    constructor(page: Page) {
        this.page = page;

        this.openAccountLink = page.getByRole('link', { name: 'Open New Account' });
        this.accountTypeSelect = page.locator('#type');
        this.fromAccountSelect = page.locator('#fromAccountId');
        this.openAccountButton = page.getByRole('button', { name: 'Open New Account' });
        this.newAccountId = page.locator('#newAccountId');
        this.accountOpenedHeading = page.getByRole('heading', { name: 'Account Opened!'});
        this.successMessage = page.getByText('Congratulations, your account is now open');
        this.newAccountMessage = page.locator('#openAccountResult');
    }

    async goto() {
        await this.openAccountLink.click();
    }

    async selectAccountType(accountType:string){
        await this.accountTypeSelect.selectOption(accountType);
    }

    async submitAccountForm() {
        await this.openAccountButton.click();
    }

    async getNewAccountId() {
        await this.newAccountId.waitFor();
        return await this.newAccountId.textContent();
    }

    async verifyAccountCreation(newAccountId: string) {
        await expect(this.accountOpenedHeading).toBeVisible();
        await expect(this.successMessage).toBeVisible();
        await expect(this.newAccountMessage).toContainText(newAccountId);
    }
}