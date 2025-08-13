'use server';

/**
 * @fileOverview AI agent to refine existing prompts for better engagement and compatibility on Linkspreed.
 *
 * - refinePrompt - A function that refines a given prompt using AI.
 * - RefinePromptInput - The input type for the refinePrompt function.
 * - RefinePromptOutput - The return type for the refinePrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefinePromptInputSchema = z.object({
  prompt: z.string().describe('The prompt to be refined.'),
  tone: z.string().optional().describe('The desired tone of the refined prompt (e.g., professional, casual, humorous).'),
  style: z.string().optional().describe('The desired style of the refined prompt (e.g., persuasive, informative, engaging).'),
  length: z.string().optional().describe('The desired length of the refined prompt (e.g., short, medium, long).'),
});
export type RefinePromptInput = z.infer<typeof RefinePromptInputSchema>;

const RefinePromptOutputSchema = z.object({
  refinedPrompt: z.string().describe('The refined prompt optimized for engagement and platform compatibility.'),
});
export type RefinePromptOutput = z.infer<typeof RefinePromptOutputSchema>;

export async function refinePrompt(input: RefinePromptInput): Promise<RefinePromptOutput> {
  return refinePromptFlow(input);
}

const refinePromptPrompt = ai.definePrompt({
  name: 'refinePromptPrompt',
  input: {schema: RefinePromptInputSchema},
  output: {schema: RefinePromptOutputSchema},
  prompt: `You are an AI prompt optimizer designed to refine prompts for maximum engagement and compatibility on social networks like Linkspreed.

  Given the following prompt, refine it based on the specified tone, style, and length to make it more effective and engaging for users of Web4 social networks.

  Original Prompt: {{{prompt}}}
  Tone: {{{tone}}}
  Style: {{{style}}}
  Length: {{{length}}}

  Refined Prompt:`, // The actual refined prompt will be generated here
});

const refinePromptFlow = ai.defineFlow(
  {
    name: 'refinePromptFlow',
    inputSchema: RefinePromptInputSchema,
    outputSchema: RefinePromptOutputSchema,
  },
  async input => {
    const {output} = await refinePromptPrompt(input);
    return output!;
  }
);
