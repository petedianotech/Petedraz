'use server';

/**
 * @fileOverview Generates a book title based on a topic and genre.
 *
 * - generateTitleFromTopic - A function that generates the title.
 * - GenerateTitleFromTopicInput - The input type for the generateTitleFromTopic function.
 * - GenerateTitleFromTopicOutput - The return type for the generateTitleFromTopic function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTitleFromTopicInputSchema = z.object({
  topic: z.string().optional().describe('A brief topic or idea for the book.'),
  genre: z.string().describe('The genre of the book.'),
});
export type GenerateTitleFromTopicInput = z.infer<typeof GenerateTitleFromTopicInputSchema>;

const GenerateTitleFromTopicOutputSchema = z.object({
  title: z.string().describe('The generated book title.'),
});
export type GenerateTitleFromTopicOutput = z.infer<typeof GenerateTitleFromTopicOutputSchema>;

export async function generateTitleFromTopic(input: GenerateTitleFromTopicInput): Promise<GenerateTitleFromTopicOutput> {
  return generateTitleFromTopicFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTitleFromTopicPrompt',
  input: {schema: GenerateTitleFromTopicInputSchema},
  output: {schema: GenerateTitleFromTopicOutputSchema},
  prompt: `You are an expert at writing captivating book titles. Based on the given genre and optional topic, generate a single, compelling book title.

Genre: {{{genre}}}

{{#if topic}}
Topic: {{{topic}}}
{{/if}}

Generate one title.

Title:`,
});

const generateTitleFromTopicFlow = ai.defineFlow(
  {
    name: 'generateTitleFromTopicFlow',
    inputSchema: GenerateTitleFromTopicInputSchema,
    outputSchema: GenerateTitleFromTopicOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
