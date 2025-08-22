'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Wand2, BrainCircuit } from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { getTestSuggestions } from '@/app/actions';
import { Skeleton } from '../ui/skeleton';

const performanceSchema = z.object({
  performanceData: z.string().min(20, {
    message: 'Please provide at least 20 characters of performance data.',
  }),
});

export function AiPerformanceCard() {
  const [suggestions, setSuggestions] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof performanceSchema>>({
    resolver: zodResolver(performanceSchema),
    defaultValues: {
      performanceData: '',
    },
  });

  async function onSubmit(values: z.infer<typeof performanceSchema>) {
    setIsLoading(true);
    setSuggestions('');
    try {
      const result = await getTestSuggestions(values);
      if (result.suggestedTests) {
        setSuggestions(result.suggestedTests);
      }
    } catch (error) {
      console.error(error);
      setSuggestions('Failed to get suggestions. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="col-span-1 lg:col-span-2">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <BrainCircuit className="h-6 w-6 text-primary" />
              AI Performance Analysis
            </CardTitle>
            <CardDescription>
              Get AI-driven suggestions to improve your scores.
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="performanceData"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Performance Data</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'Scored 65% in the last NEET mock test. Weak in Organic Chemistry, especially reaction mechanisms. Strong in Physics (Mechanics). Studied for 40 hours this week.'"
                      className="resize-none"
                      rows={5}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="bg-accent hover:bg-accent/90">
              {isLoading ? (
                'Analyzing...'
              ) : (
                <>
                  <Wand2 className="mr-2 h-4 w-4" />
                  Get Suggestions
                </>
              )}
            </Button>
          </form>
        </Form>
        {(isLoading || suggestions) && (
            <div className="mt-6">
                <h4 className="text-lg font-semibold mb-2">Suggested Practice Tests:</h4>
                {isLoading ? (
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-4/5" />
                        <Skeleton className="h-4 w-3/5" />
                        <Skeleton className="h-4 w-2/3" />
                    </div>
                ) : (
                    <div className="prose prose-sm dark:prose-invert text-foreground/90 whitespace-pre-wrap">
                        {suggestions}
                    </div>
                )}
            </div>
        )}
      </CardContent>
    </Card>
  );
}
