import { Page } from 'playwright';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly url = 'https://parabank.parasoft.com/parabank/index.htm';

  constructor(page: Page) {
    super(page);
  }

  async navigate() {
    await this.goto(this.url);
  }

  async login(username: string, password: string) {
    await this.page.fill('input[name="username"]', username);
    await this.page.fill('input[name="password"]', password);
    await this.page.click('input[value="Log In"]');
  }
}
