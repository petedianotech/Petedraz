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
  prompt: `You are an expert in creating detailed outlines for standards books. Based on the given topic, generate a comprehensive outline.

Topic: {{{topic}}}

Outline:`,
});

const generateOutlineFromTopicFlow = ai.defineFlow(
  {
    name: 'generateOutlineFromTopicFlow',
    inputSchema: GenerateOutlineFromTopicInputSchema,
    outputSchema: GenerateOutlineFromTopicOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
