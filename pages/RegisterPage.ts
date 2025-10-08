import { Page } from 'playwright';
import { BasePage } from './BasePage';

export interface IUser {
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  ssn: string;
  username: string;
  password: string;
}

export class RegisterPage extends BasePage {
  readonly url = 'https://parabank.parasoft.com/parabank/register.htm';

  constructor(page: Page) {
    super(page);
  }

  async navigate() {
    await this.goto(this.url);
  }

  async registerUser(user: IUser) {
    await this.page.fill('input[id="customer.firstName"]', user.firstName);
    await this.page.fill('input[id="customer.lastName"]', user.lastName);
    await this.page.fill('input[id="customer.address.street"]', user.address);
    await this.page.fill('input[id="customer.address.city"]', user.city);
    await this.page.fill('input[id="customer.address.state"]', user.state);
    await this.page.fill('input[id="customer.address.zipCode"]', user.zip);
    await this.page.fill('input[id="customer.phoneNumber"]', user.phone);
    await this.page.fill('input[id="customer.ssn"]', user.ssn);
    await this.page.fill('input[id="customer.username"]', user.username);
    await this.page.fill('input[id="customer.password"]', user.password);
    await this.page.fill('input[id="repeatedPassword"]', user.password);
    await this.page.click('input[value="Register"]');
  }
}
