'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Check, Copy } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PromptCardProps {
  title: string;
  prompt: string;
  className?: string;
}

export function PromptCard({ title, prompt, className }: PromptCardProps) {
  const [hasCopied, setHasCopied] = useState(false);
  const { toast } = useToast();

  const copyToClipboard = () => {
    navigator.clipboard.writeText(prompt).then(
      () => {
        setHasCopied(true);
        setTimeout(() => setHasCopied(false), 2000);
        toast({
          title: 'Copied to clipboard!',
          description: 'The prompt is ready to be pasted.',
        });
      },
      (err) => {
        toast({
          variant: 'destructive',
          title: 'Failed to copy',
          description: 'Could not copy prompt to clipboard.',
        });
      }
    );
  };

  return (
    <Card className={cn('relative shadow-lg', className)}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-semibold tracking-tight">
          {title}
        </CardTitle>
        <Button variant="ghost" size="icon" onClick={copyToClipboard}>
          {hasCopied ? (
            <Check className="h-4 w-4 text-green-500" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
          <span className="sr-only">Copy prompt</span>
        </Button>
      </CardHeader>
      <CardContent>
        <p className="font-code text-sm text-muted-foreground">{prompt}</p>
      </CardContent>
    </Card>
  );
}
