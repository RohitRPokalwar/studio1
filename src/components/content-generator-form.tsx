'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { generateGuidelinesAction, type FormState } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { BrainCircuit } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
      {pending ? 'Generating...' : 'Generate Guidelines'}
    </Button>
  );
}

export function ContentGeneratorForm() {
  const initialState: FormState = { message: '' };
  const [state, formAction] = useFormState(generateGuidelinesAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && state.message !== 'success') {
      toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <form action={formAction}>
          <CardHeader>
            <CardTitle className="font-headline">Guideline Details</CardTitle>
            <CardDescription>Provide a region and disaster type to generate custom guidelines.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="region">Region</Label>
              <Input
                id="region"
                name="region"
                placeholder="e.g., California, Bangladesh"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="disasterType">Disaster Type</Label>
              <Select name="disasterType" required>
                <SelectTrigger id="disasterType">
                  <SelectValue placeholder="Select a disaster type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="earthquake">Earthquake</SelectItem>
                  <SelectItem value="flood">Flood</SelectItem>
                  <SelectItem value="fire">Fire</SelectItem>
                  <SelectItem value="cyclone">Cyclone</SelectItem>
                  <SelectItem value="wildfire">Wildfire</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <BrainCircuit className="h-6 w-6" />
            Generated Content
          </CardTitle>
          <CardDescription>The AI-generated guidelines will appear here.</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow">
          <Textarea
            readOnly
            placeholder="Waiting for input..."
            value={state.guidelines ?? ''}
            className="w-full h-full min-h-[200px] resize-none"
          />
        </CardContent>
      </Card>
    </div>
  );
}
