import { test as base, BrowserContext } from '@playwright/test';
import ActionUtils from '@root/Utilities/ActionUtils';
import { LoginHelper } from '@root/Utilities/Helper/Login.helper';
import LoginActions from '@root/Utilities/Actions/Login.action';
import RegisterActions from '@root/Utilities/Actions/Register.action';
import PasswordRecoveryActions from '@root/Utilities/Actions/PasswordRecovery.action';
import NavigationActions from '@root/Utilities/Actions/Navigation.action';
import CatalogActions from '@root/Utilities/Actions/Catalog.action';
import SearchActions from '@root/Utilities/Actions/Search.action';
import ProductActions from '@root/Utilities/Actions/Product.action';
import ProductReviewActions from '@root/Utilities/Actions/ProductReview.action';
import EmailAFriendActions from '@root/Utilities/Actions/EmailAFriend.action';
import CartActions from '@root/Utilities/Actions/Cart.action';
import CheckoutActions from '@root/Utilities/Actions/Checkout.action';
import AccountActions from '@root/Utilities/Actions/Account.action';
import WishlistActions from '@root/Utilities/Actions/Wishlist.action';
import CompareActions from '@root/Utilities/Actions/Compare.action';
import NewsletterActions from '@root/Utilities/Actions/Newsletter.action';
import ContactUsActions from '@root/Utilities/Actions/ContactUs.action';
import { LoginPage } from '@root/PageObjectModel/Login.page';

interface TestFixtures {
  browserContext: BrowserContext;
  runner: ActionUtils;
  userLoginPage: LoginPage;
  userLoginHelper: LoginHelper;
  userLoginActions: LoginActions;
  userRegisterActions: RegisterActions;
  passwordRecoveryActions: PasswordRecoveryActions;
  navigationActions: NavigationActions;
  catalogActions: CatalogActions;
  searchActions: SearchActions;
  productActions: ProductActions;
  productReviewActions: ProductReviewActions;
  emailAFriendActions: EmailAFriendActions;
  cartActions: CartActions;
  checkoutActions: CheckoutActions;
  accountActions: AccountActions;
  wishlistActions: WishlistActions;
  compareActions: CompareActions;
  newsletterActions: NewsletterActions;
  contactUsActions: ContactUsActions;
}

const test = base.extend<TestFixtures>({
  browserContext: async ({ browser }, use) => {
    const context = await browser.newContext();
    try {
      await use(context);
    } finally {
      await context.close();
    }
  },
  runner: async ({ browserContext }, use) => {
    const page = await browserContext.newPage();
    const utilsInstance = new ActionUtils(page);
    try {
      await use(utilsInstance);
    } finally {
      await page.close();
    }
  },
  userLoginPage: async ({ runner }, use) => {
    await use(new LoginPage(runner.page));
  },
  userLoginHelper: async ({ runner }, use) => {
    await use(new LoginHelper(runner.page));
  },
  userLoginActions: async ({ runner }, use) => {
    await use(new LoginActions(runner.page));
  },
  userRegisterActions: async ({ runner }, use) => {
    await use(new RegisterActions(runner.page));
  },
  passwordRecoveryActions: async ({ runner }, use) => {
    await use(new PasswordRecoveryActions(runner.page));
  },
  navigationActions: async ({ runner }, use) => {
    await use(new NavigationActions(runner.page));
  },
  catalogActions: async ({ runner }, use) => {
    await use(new CatalogActions(runner.page));
  },
  searchActions: async ({ runner }, use) => {
    await use(new SearchActions(runner.page));
  },
  productActions: async ({ runner }, use) => {
    await use(new ProductActions(runner.page));
  },
  productReviewActions: async ({ runner }, use) => {
    await use(new ProductReviewActions(runner.page));
  },
  emailAFriendActions: async ({ runner }, use) => {
    await use(new EmailAFriendActions(runner.page));
  },
  cartActions: async ({ runner }, use) => {
    await use(new CartActions(runner.page));
  },
  checkoutActions: async ({ runner }, use) => {
    await use(new CheckoutActions(runner.page));
  },
  accountActions: async ({ runner }, use) => {
    await use(new AccountActions(runner.page));
  },
  wishlistActions: async ({ runner }, use) => {
    await use(new WishlistActions(runner.page));
  },
  compareActions: async ({ runner }, use) => {
    await use(new CompareActions(runner.page));
  },
  newsletterActions: async ({ runner }, use) => {
    await use(new NewsletterActions(runner.page));
  },
  contactUsActions: async ({ runner }, use) => {
    await use(new ContactUsActions(runner.page));
  },
});

export { test };
