'use server';
/**
 * @fileOverview This flow drafts content for each section of an outline, integrating data from uploaded research documents.
 *
 * - draftContentFromOutlineAndResearch - A function that handles the content drafting process.
 * - DraftContentInput - The input type for the draftContentFromOutlineAndResearch function.
 * - DraftContentOutput - The return type for the draftContentFromOutlineAndResearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DraftContentInputSchema = z.object({
  outline: z.string().describe('The detailed outline for the standards book.'),
  researchDocuments: z
    .array(z.string())
    .describe(
      'An array of research documents, each as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'
    )
    .optional(),
});
export type DraftContentInput = z.infer<typeof DraftContentInputSchema>;

const DraftContentOutputSchema = z.object({
  draftedContent: z.string().describe('The drafted content for the standards book.'),
});
export type DraftContentOutput = z.infer<typeof DraftContentOutputSchema>;

export async function draftContentFromOutlineAndResearch(
  input: DraftContentInput
): Promise<DraftContentOutput> {
  return draftContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'draftContentPrompt',
  input: {schema: DraftContentInputSchema},
  output: {schema: DraftContentOutputSchema},
  prompt: `You are an expert content drafter specializing in creating professional, high-quality books. Your content must be original, engaging, and free of repetition.

You will use the provided outline and research documents to draft content for a single chapter. The output should be well-formatted using markdown, with appropriate text sizes and structure for a professional book.

Outline for this chapter: {{{outline}}}

{{#if researchDocuments}}
Research Documents:
{{#each researchDocuments}}
Document {{@index}}:
{{media url=this}}
{{/each}}
{{else}}
No research documents provided.
{{/if}}

Draft the content for this chapter, making sure it is well-informed, comprehensive, and aligns with a professional book format. Ensure the content is original and avoids any repetitive phrasing.
`,
});

const draftContentFlow = ai.defineFlow(
  {
    name: 'draftContentFlow',
    inputSchema: DraftContentInputSchema,
    outputSchema: DraftContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
