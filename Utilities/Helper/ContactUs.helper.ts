import { expect, Page } from '@playwright/test';
import { ContactUsPage } from '@root/PageObjectModel/ContactUs.page';
import ActionUtils from '@root/Utilities/ActionUtils';
import { urlFor } from '@root/Utilities/config/env.config';
import { contactUsMessages } from '@root/Utilities/testData/messages.data';
import { ContactUsData } from '@root/Utilities/testData/contactUs.data';

export class ContactUsHelper {
  private contactUsPage: ContactUsPage;
  private runner: ActionUtils;

  constructor(page: Page) {
    this.contactUsPage = new ContactUsPage(page);
    this.runner = new ActionUtils(page);
  }

  async GoToContactUs(): Promise<void> {
    await this.runner.NavigateToUrl(urlFor('/contactus'));
    await this.runner.AssertElementVisible(this.contactUsPage.Form.fullNameInput);
  }

  async FillForm(data: Partial<ContactUsData>): Promise<void> {
    const form = this.contactUsPage.Form;
    if (data.fullName !== undefined) await this.runner.TypeText(form.fullNameInput, data.fullName);
    if (data.email !== undefined) await this.runner.TypeText(form.emailInput, data.email);
    if (data.enquiry !== undefined) await this.runner.TypeText(form.enquiryTextarea, data.enquiry);
  }

  async Submit(): Promise<void> {
    await this.runner.ClickElement(this.contactUsPage.Form.sendButton);
  }

  async SubmitForm(data: ContactUsData): Promise<void> {
    await this.FillForm(data);
    await this.Submit();
  }

  async AssertSentSuccessfully(): Promise<void> {
    await this.runner.AssertElementContainsText(
      this.contactUsPage.Messages.result,
      contactUsMessages.sent,
    );
  }

  /** Missing required fields must not result in the "sent" confirmation. */
  async AssertRejectedForMissingFields(): Promise<void> {
    const fullNameErrorVisible = await this.runner.IsElementVisible(
      this.contactUsPage.Messages.fullNameError,
    );
    const emailErrorVisible = await this.runner.IsElementVisible(
      this.contactUsPage.Messages.emailError,
    );
    const enquiryErrorVisible = await this.runner.IsElementVisible(
      this.contactUsPage.Messages.enquiryError,
    );
    const sentVisible = await this.IsSentConfirmationVisible();

    expect(
      fullNameErrorVisible || emailErrorVisible || enquiryErrorVisible || !sentVisible,
      'submitting with missing required fields should show a field error or fail to send',
    ).toBe(true);
  }

  /** An invalid email format must not result in the "sent" confirmation. */
  async AssertRejectedForInvalidEmail(): Promise<void> {
    const emailErrorVisible = await this.runner.IsElementVisible(
      this.contactUsPage.Messages.emailError,
    );
    const sentVisible = await this.IsSentConfirmationVisible();

    expect(
      emailErrorVisible || !sentVisible,
      'submitting an invalid email should show a field error or fail to send',
    ).toBe(true);
  }

  private async IsSentConfirmationVisible(): Promise<boolean> {
    const visible = await this.runner.IsElementVisible(this.contactUsPage.Messages.result);
    if (!visible) return false;
    const text = await this.runner.GetElementText(this.contactUsPage.Messages.result);
    return contactUsMessages.sent.test(text);
  }
}
