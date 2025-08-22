'use server';

/**
 * @fileOverview AI agent that provides suggestions for practice tests based on the user's performance data.
 *
 * - suggestPracticeTests - A function that suggests practice tests based on performance data.
 * - SuggestPracticeTestsInput - The input type for the suggestPracticeTests function.
 * - SuggestPracticeTestsOutput - The return type for the suggestPracticeTests function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestPracticeTestsInputSchema = z.object({
  performanceData: z
    .string()
    .describe(
      'A string containing the user performance data.  Include topics studied, mock test scores, and any other relevant information about the users progress.'
    ),
});
export type SuggestPracticeTestsInput = z.infer<typeof SuggestPracticeTestsInputSchema>;

const SuggestPracticeTestsOutputSchema = z.object({
  suggestedTests: z
    .string()
    .describe('A list of practice tests the user should take to improve their score.'),
});
export type SuggestPracticeTestsOutput = z.infer<typeof SuggestPracticeTestsOutputSchema>;

export async function suggestPracticeTests(input: SuggestPracticeTestsInput): Promise<SuggestPracticeTestsOutput> {
  return suggestPracticeTestsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestPracticeTestsPrompt',
  input: {schema: SuggestPracticeTestsInputSchema},
  output: {schema: SuggestPracticeTestsOutputSchema},
  prompt: `You are an AI assistant designed to analyze student performance data and recommend practice tests to improve their scores.

  Analyze the following performance data:
  {{performanceData}}

  Based on this data, suggest a list of practice tests that the student should take to improve their score. Focus on areas where the student is struggling.
  Return the test suggestions as a list.`,
});

const suggestPracticeTestsFlow = ai.defineFlow(
  {
    name: 'suggestPracticeTestsFlow',
    inputSchema: SuggestPracticeTestsInputSchema,
    outputSchema: SuggestPracticeTestsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
