'use client';

import { useState } from 'react';
import { generatePrompt, GeneratePromptInput } from '@/ai/flows/generate-prompt';
import { refinePrompt, RefinePromptInput } from '@/ai/flows/refine-prompt';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { PromptCard } from './prompt-card';
import { PromptForm } from './prompt-form';
import { AlertTriangle, Sparkles } from 'lucide-react';
import { Skeleton } from './ui/skeleton';

export function PromptForge() {
  const [generatedPrompt, setGeneratedPrompt] = useState<string>('');
  const [refinedPrompt, setRefinedPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleGenerate = async (data: GeneratePromptInput) => {
    setIsLoading(true);
    setError(null);
    setRefinedPrompt('');
    try {
      const result = await generatePrompt(data);
      setGeneratedPrompt(result.prompt);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(errorMessage);
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefine = async (data: RefinePromptInput) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await refinePrompt(data);
      setRefinedPrompt(result.refinedPrompt);
      // Also update the generated prompt to allow further refinement cycles
      setGeneratedPrompt(result.refinedPrompt);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(errorMessage);
      toast({
        variant: 'destructive',
        title: 'Refinement Failed',
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <div className="grid gap-12 lg:grid-cols-2">
        <div className="lg:pr-8">
          <PromptForm
            onGenerate={handleGenerate}
            onRefine={handleRefine}
            isLoading={isLoading}
            promptToRefine={generatedPrompt}
          />
        </div>
        <div className="space-y-8">
          {isLoading && (
            <div className="space-y-8">
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-32 w-full" />
            </div>
          )}
          {error && (
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          {!isLoading && !error && !generatedPrompt && !refinedPrompt && (
             <div className="flex h-full min-h-[400px] items-center justify-center rounded-lg border-2 border-dashed border-border bg-card">
              <div className="text-center text-muted-foreground">
                <Sparkles className="mx-auto h-12 w-12" />
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  Your AI Prompts Appear Here
                </h3>
                <p className="mt-2 text-sm">
                  Use the form to generate or refine a prompt.
                </p>
              </div>
            </div>
          )}
          <div className="space-y-8">
            {generatedPrompt && <PromptCard title="Generated Prompt" prompt={generatedPrompt} />}
            {refinedPrompt && <PromptCard title="Refined Prompt" prompt={refinedPrompt} />}
          </div>
        </div>
      </div>
    </div>
  );
}
