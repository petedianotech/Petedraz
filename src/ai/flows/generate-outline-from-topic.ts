'use server';

/**
 * @fileOverview Generates a detailed outline for a standards book based on a given topic.
 *
 * - generateOutlineFromTopic - A function that generates the outline.
 * - GenerateOutlineFromTopicInput - The input type for the generateOutlineFromTopic function.
 * - GenerateOutlineFromTopicOutput - The return type for the generateOutlineFromTopic function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateOutlineFromTopicInputSchema = z.object({
  topic: z.string().describe('The main topic for the standards book outline.'),
  pageCount: z.number().optional().describe('The desired number of pages for the book.'),
  chapterCount: z.number().optional().describe('The desired number of chapters for the book.'),
});
export type GenerateOutlineFromTopicInput = z.infer<typeof GenerateOutlineFromTopicInputSchema>;

const GenerateOutlineFromTopicOutputSchema = z.object({
  outline: z.string().describe('The generated outline for the standards book.'),
});
export type GenerateOutlineFromTopicOutput = z.infer<typeof GenerateOutlineFromTopicOutputSchema>;

export async function generateOutlineFromTopic(input: GenerateOutlineFromTopicInput): Promise<GenerateOutlineFromTopicOutput> {
  return generateOutlineFromTopicFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateOutlineFromTopicPrompt',
  input: {schema: GenerateOutlineFromTopicInputSchema},
  output: {schema: GenerateOutlineFromTopicOutputSchema},
  prompt: `You are an expert in creating detailed outlines for books. Based on the given topic, generate a comprehensive outline.

Topic: {{{topic}}}

{{#if pageCount}}
The book should be approximately {{pageCount}} pages long.
{{/if}}

{{#if chapterCount}}
The book should have approximately {{chapterCount}} chapters.
{{/if}}

Generate a detailed outline with a title and a brief description for each chapter. The outline should be structured and easy to follow.

Outline:`,
});

const generateOutlineFromTopicFlow = ai.defineFlow(
  {
    name: 'generateOutlineFromTopicFlow',
    inputSchema: GenerateOutlineFromTopicInputSchema,
    outputSchema: GenerateOutlineFromToxxpicOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
