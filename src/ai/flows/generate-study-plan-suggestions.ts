'use server';

/**
 * @fileOverview AI agent that provides suggestions for study plan improvements based on the user's mock test scores.
 *
 * - generateStudyPlanSuggestions - A function that generates study plan suggestions based on mock test scores.
 * - GenerateStudyPlanSuggestionsInput - The input type for the generateStudyPlanSuggestions function.
 * - GenerateStudyPlanSuggestionsOutput - The return type for the generateStudyPlanSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateStudyPlanSuggestionsInputSchema = z.object({
  mockTestScores: z
    .string()
    .describe(
      'A string containing the user mock test scores.  Include the name of the test, the score, and the date the test was taken.'
    ),
});
export type GenerateStudyPlanSuggestionsInput = z.infer<typeof GenerateStudyPlanSuggestionsInputSchema>;

const GenerateStudyPlanSuggestionsOutputSchema = z.object({
  studyPlanSuggestions: z
    .string()
    .describe('A list of study plan suggestions the user should follow to improve their score.'),
});
export type GenerateStudyPlanSuggestionsOutput = z.infer<typeof GenerateStudyPlanSuggestionsOutputSchema>;

export async function generateStudyPlanSuggestions(input: GenerateStudyPlanSuggestionsInput): Promise<GenerateStudyPlanSuggestionsOutput> {
  return generateStudyPlanSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateStudyPlanSuggestionsPrompt',
  input: {schema: GenerateStudyPlanSuggestionsInputSchema},
  output: {schema: GenerateStudyPlanSuggestionsOutputSchema},
  prompt: `You are an AI assistant designed to analyze student mock test scores and recommend study plan improvements to help them improve their scores.

  Analyze the following mock test scores:
  {{mockTestScores}}

  Based on this data, suggest a list of study plan improvements that the student should follow to improve their score. Focus on areas where the student is struggling. Suggest specific topics to review or practice tests to take.
  Return the study plan suggestions as a list.`,
});

const generateStudyPlanSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateStudyPlanSuggestionsFlow',
    inputSchema: GenerateStudyPlanSuggestionsInputSchema,
    outputSchema: GenerateStudyPlanSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
