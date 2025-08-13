'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader2 } from 'lucide-react';
import type { GeneratePromptInput } from '@/ai/flows/generate-prompt';
import type { RefinePromptInput } from '@/ai/flows/refine-prompt';
import { useEffect } from 'react';

const generateSchema = z.object({
  socialNetwork: z.string({ required_error: 'Please select a social network.' }),
  communityType: z.string().min(2, { message: 'Community type must be at least 2 characters.' }),
  tone: z.string({ required_error: 'Please select a tone.' }),
  style: z.string({ required_error: 'Please select a style.' }),
  length: z.string({ required_error: 'Please select a length.' }),
});

const refineSchema = z.object({
  prompt: z.string().min(10, { message: 'Prompt must be at least 10 characters.' }),
  socialNetwork: z.string().optional(),
  communityType: z.string().optional(),
  tone: z.string().optional(),
  style: z.string().optional(),
  length: z.string().optional(),
});

interface PromptFormProps {
  onGenerate: (data: GeneratePromptInput) => void;
  onRefine: (data: RefinePromptInput) => void;
  isLoading: boolean;
  promptToRefine: string;
}

export function PromptForm({ onGenerate, onRefine, isLoading, promptToRefine }: PromptFormProps) {
  const generateForm = useForm<z.infer<typeof generateSchema>>({
    resolver: zodResolver(generateSchema),
    defaultValues: { socialNetwork: 'X', communityType: '', tone: 'Informative', style: 'Question', length: 'Medium' },
  });

  const refineForm = useForm<z.infer<typeof refineSchema>>({
    resolver: zodResolver(refineSchema),
    defaultValues: { prompt: '' },
  });

  useEffect(() => {
    if (promptToRefine) {
      refineForm.setValue('prompt', promptToRefine);
    }
  }, [promptToRefine, refineForm]);

  const socialNetworks = ['X', 'Instagram', 'Facebook', 'LinkedIn', 'TikTok', 'Pinterest'];
  const tones = ['Informative', 'Humorous', 'Persuasive', 'Casual', 'Professional', 'Engaging'];
  const styles = ['Question', 'Statement', 'Scenario', 'Listicle', 'Story'];
  const lengths = ['Short', 'Medium', 'Long'];

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Prompt Lab</CardTitle>
        <CardDescription>
          Craft the perfect prompt for your social network.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="generate" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="generate">Generate</TabsTrigger>
            <TabsTrigger value="refine">Refine</TabsTrigger>
          </TabsList>
          
          <TabsContent value="generate" className="pt-4">
            <Form {...generateForm}>
              <form onSubmit={generateForm.handleSubmit(onGenerate)} className="space-y-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <FormField control={generateForm.control} name="socialNetwork" render={({ field }) => (
                        <FormItem><FormLabel>Social Network</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select a network" /></SelectTrigger></FormControl><SelectContent>{socialNetworks.map(n => <SelectItem key={n} value={n}>{n}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                    )} />
                    <FormField
                    control={generateForm.control}
                    name="communityType"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Community Type</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g., Web3 Developers" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <FormField control={generateForm.control} name="tone" render={({ field }) => (
                    <FormItem><FormLabel>Tone</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select a tone" /></SelectTrigger></FormControl><SelectContent>{tones.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                  )} />
                  <FormField control={generateForm.control} name="style" render={({ field }) => (
                    <FormItem><FormLabel>Style</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select a style" /></SelectTrigger></FormControl><SelectContent>{styles.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                  )} />
                  <FormField control={generateForm.control} name="length" render={({ field }) => (
                    <FormItem><FormLabel>Length</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select a length" /></SelectTrigger></FormControl><SelectContent>{lengths.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                  )} />
                </div>
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</> : 'Generate Prompt'}
                </Button>
              </form>
            </Form>
          </TabsContent>

          <TabsContent value="refine" className="pt-4">
            <Form {...refineForm}>
              <form onSubmit={refineForm.handleSubmit(onRefine)} className="space-y-6">
                <FormField control={refineForm.control} name="prompt" render={({ field }) => (
                  <FormItem><FormLabel>Prompt to Refine</FormLabel><FormControl><Textarea placeholder="Paste a prompt here or generate one first." className="min-h-[120px] font-code" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                 <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <FormField control={refineForm.control} name="socialNetwork" render={({ field }) => (
                        <FormItem><FormLabel>Social Network (Optional)</FormLabel><Select onValueChange={field.onChange}><FormControl><SelectTrigger><SelectValue placeholder="Select a network" /></SelectTrigger></FormControl><SelectContent>{socialNetworks.map(n => <SelectItem key={n} value={n}>{n}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                    )} />
                    <FormField
                    control={refineForm.control}
                    name="communityType"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Community Type (Optional)</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g., Web3 Developers" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <FormField control={refineForm.control} name="tone" render={({ field }) => (
                      <FormItem><FormLabel>Tone (Optional)</FormLabel><Select onValueChange={field.onChange}><FormControl><SelectTrigger><SelectValue placeholder="Select a tone" /></SelectTrigger></FormControl><SelectContent>{tones.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                    )} />
                    <FormField control={refineForm.control} name="style" render={({ field }) => (
                      <FormItem><FormLabel>Style (Optional)</FormLabel><Select onValueChange={field.onChange}><FormControl><SelectTrigger><SelectValue placeholder="Select a style" /></SelectTrigger></FormControl><SelectContent>{styles.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                    )} />
                    <FormField control={refineForm.control} name="length" render={({ field }) => (
                      <FormItem><FormLabel>Length (Optional)</FormLabel><Select onValueChange={field.onChange}><FormControl><SelectTrigger><SelectValue placeholder="Select a length" /></SelectTrigger></FormControl><SelectContent>{lengths.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                    )} />
                </div>
                <Button type="submit" className="w-full" disabled={isLoading || !promptToRefine}>
                  {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Refining...</> : 'Refine Prompt'}
                </Button>
              </form>
            </Form>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
