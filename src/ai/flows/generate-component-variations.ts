'use server';

/**
 * @fileOverview Generates variations of a UI component using generative AI.
 *
 * - generateComponentVariations - A function that generates component variations.
 * - GenerateComponentVariationsInput - The input type for the generateComponentVariations function.
 * - GenerateComponentVariationsOutput - The return type for the generateComponentVariations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateComponentVariationsInputSchema = z.object({
  componentType: z.string().describe('The type of UI component (e.g., button, form, input).'),
  componentDescription: z.string().describe('A detailed description of the UI component, including its purpose and current style.'),
  theme: z.string().optional().describe('The overall theme of the application (e.g., modern, minimalist, material).'),
});
export type GenerateComponentVariationsInput = z.infer<typeof GenerateComponentVariationsInputSchema>;

const GenerateComponentVariationsOutputSchema = z.object({
  variations: z.array(
    z.object({
      name: z.string().describe('A descriptive name for the component variation.'),
      description: z.string().describe('A detailed description of the component variation.'),
      style: z.string().describe('The CSS or styling code for the component variation.'),
    })
  ).describe('An array of UI component variations.'),
});
export type GenerateComponentVariationsOutput = z.infer<typeof GenerateComponentVariationsOutputSchema>;

export async function generateComponentVariations(input: GenerateComponentVariationsInput): Promise<GenerateComponentVariationsOutput> {
  return generateComponentVariationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateComponentVariationsPrompt',
  input: {schema: GenerateComponentVariationsInputSchema},
  output: {schema: GenerateComponentVariationsOutputSchema},
  prompt: `You are a UI/UX design expert. You will suggest different style variations for a given UI component.

  The component is of type: {{{componentType}}}.
  Here is a description of the component: {{{componentDescription}}}.
  The application's theme is: {{{theme}}}

  Suggest 3 distinct style variations for the component, providing:
  - A descriptive name for each variation.
  - A detailed description of the visual style.
  - CSS code snippet for the styling.

  Ensure that the output strictly adheres to the JSON schema.
  `,
});

const generateComponentVariationsFlow = ai.defineFlow(
  {
    name: 'generateComponentVariationsFlow',
    inputSchema: GenerateComponentVariationsInputSchema,
    outputSchema: GenerateComponentVariationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
