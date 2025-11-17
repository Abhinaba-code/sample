'use server';

/**
 * @fileOverview Generates mock data suggestions for a given template and components.
 *
 * - suggestMockData - A function that suggests mock data based on the template and components used.
 * - SuggestMockDataInput - The input type for the suggestMockData function.
 * - SuggestMockDataOutput - The return type for the suggestMockData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestMockDataInputSchema = z.object({
  templateName: z.string().describe('The name of the selected template.'),
  componentList: z.array(z.string()).describe('A list of components used in the template.'),
});
export type SuggestMockDataInput = z.infer<typeof SuggestMockDataInputSchema>;

const SuggestMockDataOutputSchema = z.object({
  mockDataSuggestions: z
    .record(z.any())
    .describe('A record of mock data suggestions for the template and components.'),
});
export type SuggestMockDataOutput = z.infer<typeof SuggestMockDataOutputSchema>;

export async function suggestMockData(input: SuggestMockDataInput): Promise<SuggestMockDataOutput> {
  return suggestMockDataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestMockDataPrompt',
  input: {schema: SuggestMockDataInputSchema},
  output: {schema: SuggestMockDataOutputSchema},
  prompt: `You are an AI assistant that suggests mock data for a demo application.

You will receive the template name and the list of components used in the template.
Based on this information, you will suggest relevant mock data to populate the application.

Template Name: {{{templateName}}}
Components: {{#each componentList}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

Please suggest mock data that is realistic and demonstrates the functionality of the application. The keys of the result must match the component names.

Here is the output schema: {{json SuggestMockDataOutputSchema}}`,
});

const suggestMockDataFlow = ai.defineFlow(
  {
    name: 'suggestMockDataFlow',
    inputSchema: SuggestMockDataInputSchema,
    outputSchema: SuggestMockDataOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
