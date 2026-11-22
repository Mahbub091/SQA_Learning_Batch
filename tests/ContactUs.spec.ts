import { test } from '@root/Utilities/fixtures/base.fixture';

test.describe('Contact us', { tag: ['@contact-us'] }, () => {
  test(
    'enquiry: a complete, valid enquiry is sent successfully',
    { tag: ['@e2e', '@smoke'] },
    async ({ contactUsActions }) => {
      await contactUsActions.UserShouldBeAbleToSendAValidEnquiry();
    },
  );

  test('enquiry: an empty form is rejected', async ({ contactUsActions }) => {
    await contactUsActions.EmptyFormShouldBeRejected();
  });

  test('enquiry: an invalid email is rejected', async ({ contactUsActions }) => {
    await contactUsActions.InvalidEmailShouldBeRejected();
  });
});
