import { Page } from '@playwright/test';
import { ContactUsHelper } from '@root/Utilities/Helper/ContactUs.helper';
import { generateContactUsMessage } from '@root/Utilities/testData/contactUs.data';
import { invalidEmail } from '@root/Utilities/testData/user.data';

export default class ContactUsAction {
  private contactUsHelper: ContactUsHelper;

  constructor(page: Page) {
    this.contactUsHelper = new ContactUsHelper(page);
  }

  async UserShouldBeAbleToSendAValidEnquiry(): Promise<void> {
    await this.contactUsHelper.GoToContactUs();
    await this.contactUsHelper.SubmitForm(generateContactUsMessage());
    await this.contactUsHelper.AssertSentSuccessfully();
  }

  async EmptyFormShouldBeRejected(): Promise<void> {
    await this.contactUsHelper.GoToContactUs();
    await this.contactUsHelper.Submit();
    await this.contactUsHelper.AssertRejectedForMissingFields();
  }

  async InvalidEmailShouldBeRejected(): Promise<void> {
    await this.contactUsHelper.GoToContactUs();
    await this.contactUsHelper.SubmitForm(generateContactUsMessage({ email: invalidEmail }));
    await this.contactUsHelper.AssertRejectedForInvalidEmail();
  }
}
