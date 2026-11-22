import { Page } from '@playwright/test';
import { FooterPage } from '@root/PageObjectModel/Footer.page';
import ActionUtils from '@root/Utilities/ActionUtils';
import { urlFor } from '@root/Utilities/config/env.config';
import { newsletterMessages } from '@root/Utilities/testData/messages.data';

export class NewsletterHelper {
  private footerPage: FooterPage;
  private runner: ActionUtils;

  constructor(page: Page) {
    this.footerPage = new FooterPage(page);
    this.runner = new ActionUtils(page);
  }

  async GoToLandingPage(): Promise<void> {
    await this.runner.NavigateToUrl(urlFor('/'));
    await this.runner.AssertElementVisible(this.footerPage.Newsletter.emailInput);
  }

  async Subscribe(email: string): Promise<void> {
    await this.runner.TypeText(this.footerPage.Newsletter.emailInput, email);
    await this.runner.TriggerAndWaitForNetworkIdle(() =>
      this.runner.ClickElement(this.footerPage.Newsletter.subscribeButton),
    );
  }

  async AssertSubscriptionAccepted(): Promise<void> {
    await this.runner.AssertElementContainsText(
      this.footerPage.Newsletter.result,
      newsletterMessages.subscribed,
    );
  }

  /**
   * This site has no real mailing list to check an invalid or empty address against, so the
   * honest assertion is "handled" (either a validation message appears, or the subscribe
   * request is simply never accepted) rather than guessing the exact rejection wording.
   */
  async AssertSubscriptionNotAccepted(): Promise<void> {
    const resultVisible = await this.runner.IsElementVisible(this.footerPage.Newsletter.result);
    if (!resultVisible) {
      return;
    }
    const text = await this.runner.GetElementText(this.footerPage.Newsletter.result);
    const accepted = newsletterMessages.subscribed.test(text);
    if (accepted) {
      throw new Error(
        `Expected the invalid/empty subscription to be rejected, but got the success message: "${text}"`,
      );
    }
  }
}
