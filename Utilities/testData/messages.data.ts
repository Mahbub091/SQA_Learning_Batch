import { compilePatterns, staticData } from '@root/Utilities/testData/data.loader';

/** Validation / status messages shown by the Demo Web Shop (matched case-insensitively). */
export const registrationMessages = compilePatterns(staticData.messages.registration);
export const loginMessages = compilePatterns(staticData.messages.login);
export const passwordRecoveryMessages = compilePatterns(staticData.messages.passwordRecovery);
export const productDetailMessages = compilePatterns(staticData.messages.productDetail);
export const cartMessages = compilePatterns(staticData.messages.cart);
export const checkoutMessages = compilePatterns(staticData.messages.checkout);
export const accountMessages = compilePatterns(staticData.messages.account);
export const newsletterMessages = compilePatterns(staticData.messages.newsletter);
export const contactUsMessages = compilePatterns(staticData.messages.contactUs);
