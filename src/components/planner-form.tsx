'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { useState } from 'react';
import { addDays, format } from 'date-fns';
import { Calendar as CalendarIcon, CheckSquare, GripVertical } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { ALL_EXAMS } from '@/lib/constants';

const plannerSchema = z.object({
  exam: z.string({ required_error: 'Please select an exam.' }),
  examDate: z.date({ required_error: 'Exam date is required.' }),
  studyHours: z.number().min(1).max(12),
  startDate: z.date({ required_error: 'Start date is required.' }),
});

type PlannerFormValues = z.infer<typeof plannerSchema>;

const mockPlan = {
  'Week 1': [
    { subject: 'Physics', task: 'Complete Electrostatics – 2 chapters', time: '2h', done: false },
    { subject: 'Chemistry', task: 'Revise Chemical Bonding', time: '1h', done: true },
    { subject: 'Maths', task: 'Practice 20 problems on Functions', time: '1h', done: false },
  ],
  'Week 2': [
    { subject: 'Physics', task: 'Start Optics', time: '2h', done: false },
    { subject: 'Chemistry', task: 'Organic Chemistry - Nomenclature', time: '1h', done: false },
    { subject: 'Maths', task: 'Calculus - Limits and Continuity', time: '1h', done: false },
  ],
};

export function PlannerForm() {
  const [plan, setPlan] = useState<typeof mockPlan | null>(null);

  const form = useForm<PlannerFormValues>({
    resolver: zodResolver(plannerSchema),
    defaultValues: {
      studyHours: 4,
      startDate: new Date(),
    },
  });

  function onSubmit(data: PlannerFormValues) {
    console.log(data);
    setPlan(mockPlan);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <Card className="lg:col-span-1 h-fit">
        <CardHeader>
          <CardTitle>Create Your Study Plan</CardTitle>
          <CardDescription>
            Build a custom study schedule in a few simple steps.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="exam"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Target Exam</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select an exam" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {ALL_EXAMS.map((exam) => (
                          <SelectItem key={exam} value={exam}>
                            {exam}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="startDate"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Start Date</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={'outline'}
                              className={cn(
                                'w-full pl-3 text-left font-normal',
                                !field.value && 'text-muted-foreground'
                              )}
                            >
                              {field.value ? format(field.value, 'PPP') : <span>Pick a date</span>}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="examDate"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Exam Date</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={'outline'}
                              className={cn(
                                'w-full pl-3 text-left font-normal',
                                !field.value && 'text-muted-foreground'
                              )}
                            >
                              {field.value ? format(field.value, 'PPP') : <span>Pick a date</span>}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) => date < new Date()}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="studyHours"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Daily Study Hours: {field.value}</FormLabel>
                    <FormControl>
                      <Slider
                        min={1}
                        max={12}
                        step={1}
                        defaultValue={[field.value]}
                        onValueChange={(value) => field.onChange(value[0])}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full bg-accent hover:bg-accent/90">
                Generate Plan
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <div className="lg:col-span-2">
        {plan ? (
            <Card>
                <CardHeader>
                    <CardTitle>Your Weekly Study Plan</CardTitle>
                    <CardDescription>Here is your generated schedule. Drag and drop to rearrange tasks.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {Object.entries(plan).map(([week, tasks]) => (
                        <div key={week}>
                            <h3 className="text-lg font-semibold mb-2">{week}</h3>
                            <div className="space-y-2 rounded-lg border p-4">
                                {tasks.map((task, index) => (
                                    <div key={index} className="flex items-center gap-3 p-2 rounded-md hover:bg-muted/50 transition-colors cursor-grab">
                                        <GripVertical className="h-5 w-5 text-muted-foreground" />
                                        <Checkbox id={`task-${week}-${index}`} checked={task.done} />
                                        <label htmlFor={`task-${week}-${index}`} className="flex-1 text-sm">{task.task}</label>
                                        <span className={cn(
                                            "text-xs font-semibold px-2 py-1 rounded-full",
                                            task.subject === "Physics" && "bg-blue-100 text-blue-800",
                                            task.subject === "Chemistry" && "bg-green-100 text-green-800",
                                            task.subject === "Maths" && "bg-yellow-100 text-yellow-800",
                                        )}>{task.subject}</span>
                                        <span className="text-sm text-muted-foreground">{task.time}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                    <div className="flex gap-2 justify-end pt-4">
                        <Button variant="outline">Export as PDF</Button>
                        <Button>Sync to Google Calendar</Button>
                    </div>
                </CardContent>
            </Card>
        ) : (
            <Card className="flex items-center justify-center h-full min-h-[400px]">
                <div className="text-center p-8">
                    <CalendarIcon className="mx-auto h-12 w-12 text-muted-foreground" />
                    <h3 className="mt-4 text-lg font-medium">Your plan will appear here</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Fill out the form to generate your personalized study schedule.
                    </p>
                </div>
            </Card>
        )}
      </div>
    </div>
  );
}
