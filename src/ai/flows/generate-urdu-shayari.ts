// src/ai/flows/generate-urdu-shayari.ts
'use server';

/**
 * @fileOverview Generates Urdu shayari (poetry) based on selected moods.
 *
 * - generateUrduShayari - A function that generates Urdu shayari.
 * - GenerateUrduShayariInput - The input type for the generateUrduShayari function.
 * - GenerateUrduShayariOutput - The return type for the generateUrduShayari function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateUrduShayariInputSchema = z.object({
  moods: z
    .array(z.string())
    .describe('An array of moods to influence the shayari generation.'),
});
export type GenerateUrduShayariInput = z.infer<typeof GenerateUrduShayariInputSchema>;

const GenerateUrduShayariOutputSchema = z.object({
  urdu: z.string().describe('The generated Urdu shayari in Urdu script.'),
  hinglish: z
    .string()
    .describe('The generated Urdu shayari in Hinglish transliteration.'),
  english: z.string().describe('The generated Urdu shayari in English poetic translation.'),
});
export type GenerateUrduShayariOutput = z.infer<typeof GenerateUrduShayariOutputSchema>;

export async function generateUrduShayari(
  input: GenerateUrduShayariInput
): Promise<GenerateUrduShayariOutput> {
  return generateUrduShayariFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateUrduShayariPrompt',
  input: {schema: GenerateUrduShayariInputSchema},
  output: {schema: GenerateUrduShayariOutputSchema},
  prompt: `You are a master Urdu poet, skilled in the tradition of great poets like Jaun Elia, Allama Iqbal, and Rumi. Your shayari is deep, soulful, and thought-provoking.

  Please generate a short Urdu shayari (1 sentence or a few words long) that reflects the following mood(s):

  {{#if moods}}
  Moods:
  {{#each moods}}
  - {{{this}}}
  {{/each}}
  {{else}}
  No specific mood selected. Generate a general, thought-provoking shayari.
  {{/if}}

  The shayari should be displayed in three formats:

  1.  Original Urdu script
  2.  Hinglish transliteration (Urdu in Roman letters)
  3.  English poetic translation

  Ensure the shayari reflects the selected mood(s) and maintains the artistic and soulful essence of Urdu poetry.
  Follow the output schema format exactly. Do not include any explanation, only the shayari in the specified formats.
  `,
});

const generateUrduShayariFlow = ai.defineFlow(
  {
    name: 'generateUrduShayariFlow',
    inputSchema: GenerateUrduShayariInputSchema,
    outputSchema: GenerateUrduShayariOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
