import { compilePatterns, staticData } from '@root/Utilities/testData/data.loader';
import { FakeDataProvider } from '@root/Utilities/testData/FakeDataProvider';

export const searchData = {
  ...staticData.search,
  noResultTerm: FakeDataProvider.noResultTerm(),
  longString: FakeDataProvider.longString(),
};

export const searchMessages = compilePatterns(staticData.messages.search);
