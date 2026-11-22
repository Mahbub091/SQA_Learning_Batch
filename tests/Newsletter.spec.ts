import { test } from '@root/Utilities/fixtures/base.fixture';

test.describe('Newsletter subscription', { tag: ['@newsletter'] }, () => {
  test(
    'subscribe: a valid email is accepted',
    { tag: ['@e2e', '@smoke'] },
    async ({ newsletterActions }) => {
      await newsletterActions.UserShouldBeAbleToSubscribeWithAValidEmail();
    },
  );

  test('subscribe: an invalid email is rejected', async ({ newsletterActions }) => {
    await newsletterActions.SubscribingWithAnInvalidEmailShouldBeRejected();
  });

  test('subscribe: an empty email is rejected', async ({ newsletterActions }) => {
    await newsletterActions.SubscribingWithAnEmptyEmailShouldBeRejected();
  });
});
