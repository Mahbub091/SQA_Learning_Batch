import { FakeDataProvider } from '@root/Utilities/testData/FakeDataProvider';

export interface ContactUsData {
  fullName: string;
  email: string;
  enquiry: string;
}

/** A fresh, valid Contact Us submission; every field comes from FakeDataProvider. */
export function generateContactUsMessage(overrides: Partial<ContactUsData> = {}): ContactUsData {
  const firstName = FakeDataProvider.firstName();
  const lastName = FakeDataProvider.lastName();

  return {
    fullName: `${firstName} ${lastName}`,
    email: FakeDataProvider.uniqueEmail(firstName, lastName),
    enquiry: FakeDataProvider.enquiryMessage(),
    ...overrides,
  };
}
