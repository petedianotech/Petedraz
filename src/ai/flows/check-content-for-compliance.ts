'use server';

/**
 * @fileOverview This file defines a Genkit flow for checking content compliance against standards and regulations.
 *
 * The flow takes content and relevant standards as input, and outputs a compliance score and suggestions for improvement.
 *
 * @file check-content-for-compliance.ts
 * @exports checkContentForCompliance - The main function to check content for compliance.
 * @exports CheckContentForComplianceInput - The input type for the checkContentForCompliance function.
 * @exports CheckContentForComplianceOutput - The output type for the checkContentForCompliance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CheckContentForComplianceInputSchema = z.object({
  content: z.string().describe('The content to be checked for compliance.'),
  standards: z.string().describe('The relevant standards and regulations to check against.'),
});

export type CheckContentForComplianceInput = z.infer<
  typeof CheckContentForComplianceInputSchema
>;

const CheckContentForComplianceOutputSchema = z.object({
  complianceScore: z
    .number()
    .describe(
      'A score indicating the level of compliance, with 100 being fully compliant.'
    ),
  suggestions: z
    .string()
    .describe('Suggestions for improving the content to meet the standards.'),
});

export type CheckContentForComplianceOutput = z.infer<
  typeof CheckContentForComplianceOutputSchema
>;

export async function checkContentForCompliance(
  input: CheckContentForComplianceInput
): Promise<CheckContentForComplianceOutput> {
  return checkContentForComplianceFlow(input);
}

const checkContentForCompliancePrompt = ai.definePrompt({
  name: 'checkContentForCompliancePrompt',
  input: {schema: CheckContentForComplianceInputSchema},
  output: {schema: CheckContentForComplianceOutputSchema},
  prompt: `You are an AI compliance assistant. You are given content and a set of standards that the content should adhere to.  You must return a compliance score from 0 to 100, and suggestions for how to improve the content so that it adheres to the standards.

Content: {{{content}}}

Standards: {{{standards}}}

Compliance Score and Suggestions:`,
});

const checkContentForComplianceFlow = ai.defineFlow(
  {
    name: 'checkContentForComplianceFlow',
    inputSchema: CheckContentForComplianceInputSchema,
    outputSchema: CheckContentForComplianceOutputSchema,
  },
  async input => {
    const {output} = await checkContentForCompliancePrompt(input);
    return output!;
  }
);
