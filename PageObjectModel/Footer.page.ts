import { Page, Locator } from '@playwright/test';
import { exactNameRegex } from '@root/Utilities/textUtils';

export class FooterPage {
  readonly FooterFeature: {
    readonly footer: Locator;
    readonly footerLinks: Locator;
  };

  /**
   * The newsletter sign-up box nopCommerce renders in the footer on every page.
   * Field id/class guesses follow the NewsletterBox partial view; not checked against this
   * Demo Web Shop instance's live DOM yet — see the README note on unverified locators.
   */
  readonly Newsletter: {
    readonly emailInput: Locator;
    readonly subscribeButton: Locator;
    readonly result: Locator;
  };

  constructor(private page: Page) {
    this.FooterFeature = {
      footer: this.page.locator(`css=.footer`),
      footerLinks: this.page.locator(`css=.footer a`),
    };

    this.Newsletter = {
      emailInput: this.page.locator(`css=#newsletter-email`),
      subscribeButton: this.page.locator(`css=#newsletter-subscribe-button`),
      result: this.page.locator(`css=#newsletter-result-block, .newsletter .result`),
    };
  }

  footerLink(name: string): Locator {
    return this.page.locator(`css=.footer`).getByRole('link', { name: exactNameRegex(name) });
  }
}
