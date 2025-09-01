import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

const modules = [
  {
    title: 'Earthquake Essentials',
    description: 'Learn how to "Drop, Cover, and Hold On" and prepare your earthquake kit.',
    image: 'https://picsum.photos/600/400?random=1',
    hint: 'earthquake illustration'
  },
  {
    title: 'Fire Safety 101',
    description: 'Identify fire hazards, learn how to use an extinguisher, and plan your escape route.',
    image: 'https://picsum.photos/600/400?random=2',
    hint: 'fire safety'
  },
  {
    title: 'Flood Preparedness',
    description: "Understand flood warnings, prepare a 'go-bag', and know what to do during and after a flood.",
    image: 'https://picsum.photos/600/400?random=3',
    hint: 'flood drawing'
  },
  {
    title: 'First-Aid Basics',
    description: 'Master the essentials of first aid, from treating minor cuts to responding to emergencies.',
    image: 'https://picsum.photos/600/400?random=4',
    hint: 'first aid'
  },
  {
    title: 'Cyclone Safety',
    description: 'Prepare for high winds and storm surges with this crucial cyclone safety module.',
    image: 'https://picsum.photos/600/400?random=5',
    hint: 'cyclone diagram'
  },
  {
    title: 'Family Emergency Plan',
    description: 'Work with your family to create a comprehensive emergency communication plan.',
    image: 'https://picsum.photos/600/400?random=6',
    hint: 'family plan'
  },
];

export default function LearningPage() {
  return (
    <div>
      <h1 className="text-3xl font-headline font-bold mb-2">Learning Modules</h1>
      <p className="text-muted-foreground mb-6">
        Engage with bite-sized lessons, quizzes, and challenges to become a preparedness champion.
      </p>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {modules.map((module) => (
          <Card key={module.title} className="flex flex-col overflow-hidden">
            <div className="relative h-48 w-full">
              <Image
                src={module.image}
                alt={module.title}
                fill
                className="object-cover"
                data-ai-hint={module.hint}
              />
            </div>
            <CardHeader>
              <CardTitle className="font-headline">{module.title}</CardTitle>
              <CardDescription>{module.description}</CardDescription>
            </CardHeader>
            <CardFooter className="mt-auto">
              <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Start Lesson</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
