// src/ai/flows/personalized-study-recommendations.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing personalized study recommendations
 *  based on a student's current knowledge level and learning progress in informatics.
 *
 * - personalizedStudyRecommendations - A function that generates personalized study recommendations.
 * - PersonalizedStudyRecommendationsInput - The input type for the personalizedStudyRecommendations function.
 * - PersonalizedStudyRecommendationsOutput - The return type for the personalizedStudyRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedStudyRecommendationsInputSchema = z.object({
  knowledgeLevel: z
    .string()
    .describe(
      'The student\u0027s current knowledge level in informatics (e.g., beginner, intermediate, advanced).'
    ),
  learningProgress: z
    .string()
    .describe(
      'A description of the student\u0027s recent learning progress and areas of focus.'
    ),
  preferredTopics: z
    .string()
    .describe(
      'The student\u0027s preferred learning topics or any specific areas they want to focus on.'
    ),
});
export type PersonalizedStudyRecommendationsInput = z.infer<
  typeof PersonalizedStudyRecommendationsInputSchema
>;

const PersonalizedStudyRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe(
      'A list of personalized study recommendations based on the student\u0027s knowledge level and learning progress.'
    ),
});
export type PersonalizedStudyRecommendationsOutput = z.infer<
  typeof PersonalizedStudyRecommendationsOutputSchema
>;

export async function personalizedStudyRecommendations(
  input: PersonalizedStudyRecommendationsInput
): Promise<PersonalizedStudyRecommendationsOutput> {
  return personalizedStudyRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedStudyRecommendationsPrompt',
  input: {schema: PersonalizedStudyRecommendationsInputSchema},
  output: {schema: PersonalizedStudyRecommendationsOutputSchema},
  prompt: `You are an AI assistant that provides personalized study recommendations for informatics students.

  Based on the student's current knowledge level, learning progress, and preferred topics, provide a list of specific study recommendations.

  Knowledge Level: {{{knowledgeLevel}}}
  Learning Progress: {{{learningProgress}}}
  Preferred Topics: {{{preferredTopics}}}

  Recommendations:`, // The prompt should end with the name of the field it will populate.
});

const personalizedStudyRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedStudyRecommendationsFlow',
    inputSchema: PersonalizedStudyRecommendationsInputSchema,
    outputSchema: PersonalizedStudyRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
