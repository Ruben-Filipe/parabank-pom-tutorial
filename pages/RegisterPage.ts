import { Page, Locator, expect } from '@playwright/test';

export class RegisterPage {
    readonly page: Page;
    
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly streetInput: Locator;
    readonly cityInput: Locator;
    readonly stateInput: Locator;
    readonly zipCodeInput: Locator;
    readonly phoneNumberInput: Locator;
    readonly ssnInput: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly repeatedPasswordInput: Locator;
    readonly registerButton: Locator;
    readonly userAlreadyExistError: Locator;

    constructor(page: Page) {
        this.page = page;

        this.firstNameInput = page.locator('#customer\\.firstName');
        this.lastNameInput = page.locator('#customer\\.lastName');
        this.streetInput = page.locator('#customer\\.address\\.street');
        this.cityInput = page.locator('#customer\\.address\\.city');
        this.stateInput = page.locator('#customer\\.address\\.state');
        this.zipCodeInput = page.locator('#customer\\.address\\.zipCode');
        this.phoneNumberInput = page.locator('#customer\\.phoneNumber');
        this.ssnInput = page.locator('#customer\\.ssn');
        this.usernameInput = page.locator('#customer\\.username');
        this.passwordInput = page.locator('#customer\\.password');
        this.repeatedPasswordInput = page.locator('#repeatedPassword');
        this.registerButton = page.getByRole('button', { name: 'Register' });
        this.userAlreadyExistError = page.locator('#customer\\.username\\.errors');
    }

    async goto() {
        await this.page.goto('/parabank/register.htm');
    }

    async fillForm(data: {
        firstName: string;
        lastName: string;
        street: string;
        city: string;
        state: string;
        zipCode: string;
        phoneNumber: string;
        ssn: string;
    }) {
        await this.firstNameInput.fill(data.firstName);
        await this.lastNameInput.fill(data.lastName);
        await this.streetInput.fill(data.street);
        await this.cityInput.fill(data.city);
        await this.stateInput.fill(data.state);
        await this.zipCodeInput.fill(data.zipCode);
        await this.phoneNumberInput.fill(data.phoneNumber);
        await this.ssnInput.fill(data.ssn);
    }

    async fillCredentials(username: string, password: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.repeatedPasswordInput.fill(password);
    }

    async submitForm() {
        await this.registerButton.click();
    }

    async isErrorVisible(): Promise<boolean> {
        return await this.userAlreadyExistError.isVisible();
    }

    async verifyAccountCreation(username: string) {
        const headerText = await this.page.locator('h1').textContent();
        const rightPanelText = await this.page.locator('#rightPanel').textContent();

        if (headerText && rightPanelText) {
            expect(headerText.includes(`Welcome ${username}`)).toBe(true);
            expect(rightPanelText.includes('Your account was created successfully. You are now logged in.')).toBe(true);
        }
    }
}