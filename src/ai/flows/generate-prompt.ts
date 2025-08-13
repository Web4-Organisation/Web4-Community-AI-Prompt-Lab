'use server';
/**
 * @fileOverview AI-powered prompt generator for social network content creation.
 *
 * - generatePrompt - A function to generate engaging prompts with customizable tone and style.
 * - GeneratePromptInput - The input type for the generatePrompt function.
 * - GeneratePromptOutput - The return type for the generatePrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePromptInputSchema = z.object({
  socialNetwork: z.string().describe('The social network for which to generate a prompt (e.g., X, Instagram, Facebook).'),
  communityType: z.string().describe('The type of community the prompt is for (e.g., Web3, Gaming, Marketing).'),
  tone: z.string().describe('The tone of the prompt (e.g., informative, humorous, persuasive).'),
  style: z.string().describe('The style of the prompt (e.g., question, statement, scenario).'),
  length: z.string().describe('The desired length of the prompt (e.g., short, medium, long).'),
});
export type GeneratePromptInput = z.infer<typeof GeneratePromptInputSchema>;

const GeneratePromptOutputSchema = z.object({
  prompt: z.string().describe('The generated prompt.'),
});
export type GeneratePromptOutput = z.infer<typeof GeneratePromptOutputSchema>;

export async function generatePrompt(input: GeneratePromptInput): Promise<GeneratePromptOutput> {
  return generatePromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePromptPrompt',
  input: {schema: GeneratePromptInputSchema},
  output: {schema: GeneratePromptOutputSchema},
  prompt: `You are an AI prompt generator for social networks.

  Generate a prompt based on the following criteria:

  Social Network: {{{socialNetwork}}}
  Community Type: {{{communityType}}}
  Tone: {{{tone}}}
  Style: {{{style}}}
  Length: {{{length}}}

  The generated prompt should be suitable for community owners to engage their audience on the specified social network.
  Make it creative and exciting for the user.
  Do not include any prefix or suffix.
  Do not surround the generated prompt in quotation marks.
  Just return the prompt.
  `,
});

const generatePromptFlow = ai.defineFlow(
  {
    name: 'generatePromptFlow',
    inputSchema: GeneratePromptInputSchema,
    outputSchema: GeneratePromptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
