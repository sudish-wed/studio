'use server';

import { suggestPracticeTests, SuggestPracticeTestsInput } from '@/ai/flows/suggest-practice-tests';

export async function getTestSuggestions(input: SuggestPracticeTestsInput) {
  try {
    const result = await suggestPracticeTests(input);
    return result;
  } catch (error) {
    console.error(error);
    return { suggestedTests: 'An error occurred while getting suggestions.' };
  }
}
