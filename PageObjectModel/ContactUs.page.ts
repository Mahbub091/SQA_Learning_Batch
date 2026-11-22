import { Page, Locator } from '@playwright/test';

/**
 * The Contact Us page (nopCommerce "ContactUs" view, `/contactus`).
 * Field ids follow the ContactUsModel's property names (FullName, Email, Enquiry). Not checked
 * against this Demo Web Shop instance's live DOM, so verify (and adjust) the first time this
 * file runs — see the README note on unverified locators.
 */
export class ContactUsPage {
  readonly Form: {
    readonly fullNameInput: Locator;
    readonly emailInput: Locator;
    readonly enquiryTextarea: Locator;
    readonly sendButton: Locator;
  };

  readonly Messages: {
    readonly result: Locator;
    readonly fullNameError: Locator;
    readonly emailError: Locator;
    readonly enquiryError: Locator;
  };

  constructor(private page: Page) {
    this.Form = {
      fullNameInput: this.page.locator(`css=#FullName`),
      emailInput: this.page.locator(`css=#Email`),
      enquiryTextarea: this.page.locator(`css=#Enquiry`),
      sendButton: this.page.locator(
        `css=.contact-us-page .button-1, input[value='Submit'], button:has-text('Submit')`,
      ),
    };

    this.Messages = {
      result: this.page.locator(`css=.result`),
      fullNameError: this.page.locator(`css=span[data-valmsg-for='FullName']`),
      emailError: this.page.locator(`css=span[data-valmsg-for='Email']`),
      enquiryError: this.page.locator(`css=span[data-valmsg-for='Enquiry']`),
    };
  }
}
