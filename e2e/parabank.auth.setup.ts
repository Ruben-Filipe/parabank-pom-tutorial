import { test as setup } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';
import { faker } from '@faker-js/faker';
import path from 'path';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup('Register at Parabank', async ({ page }) => {
  const registerPage = new RegisterPage(page);

  const userData = {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    street: faker.location.streetAddress(),
    city: faker.location.city(),
    state: faker.location.state(),
    zipCode: faker.location.zipCode(),
    phoneNumber: faker.phone.number(),
    ssn: faker.string.numeric(9),
    username: faker.internet.username(),
    password: faker.internet.password()
  };

  await registerPage.goto();

  await registerPage.fillForm(userData);
  await registerPage.fillCredentials(userData.username, userData.password);
  await registerPage.submitForm();

  await registerPage.verifyAccountCreation(userData.username);
  await page.context().storageState({ path: authFile });
});
