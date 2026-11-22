import { Page } from '@playwright/test';
import { NewsletterHelper } from '@root/Utilities/Helper/Newsletter.helper';
import { FakeDataProvider } from '@root/Utilities/testData/FakeDataProvider';
import { invalidEmail } from '@root/Utilities/testData/user.data';

export default class NewsletterAction {
  private newsletterHelper: NewsletterHelper;

  constructor(page: Page) {
    this.newsletterHelper = new NewsletterHelper(page);
  }

  async UserShouldBeAbleToSubscribeWithAValidEmail(): Promise<void> {
    await this.newsletterHelper.GoToLandingPage();
    await this.newsletterHelper.Subscribe(FakeDataProvider.uniqueEmail());
    await this.newsletterHelper.AssertSubscriptionAccepted();
  }

  async SubscribingWithAnInvalidEmailShouldBeRejected(): Promise<void> {
    await this.newsletterHelper.GoToLandingPage();
    await this.newsletterHelper.Subscribe(invalidEmail);
    await this.newsletterHelper.AssertSubscriptionNotAccepted();
  }

  async SubscribingWithAnEmptyEmailShouldBeRejected(): Promise<void> {
    await this.newsletterHelper.GoToLandingPage();
    await this.newsletterHelper.Subscribe('');
    await this.newsletterHelper.AssertSubscriptionNotAccepted();
  }
}
