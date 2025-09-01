import { ContentGeneratorForm } from '@/components/content-generator-form';

export default function ContentGeneratorPage() {
  return (
    <div>
      <h1 className="text-3xl font-headline font-bold mb-2">AI Content Generator</h1>
      <p className="text-muted-foreground mb-6">
        Leverage AI to generate region-specific disaster preparedness guidelines.
      </p>
      <ContentGeneratorForm />
    </div>
  );
}
