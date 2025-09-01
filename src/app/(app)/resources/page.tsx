import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Download, FileText } from 'lucide-react';

const resources = [
  {
    title: 'Family Disaster Plan Checklist',
    organization: 'NDMA',
    description: 'A comprehensive checklist to help your family prepare for any disaster.',
  },
  {
    title: 'Earthquake Safety Guide',
    organization: 'UNDRR',
    description: 'Detailed guide on what to do before, during, and after an earthquake.',
  },
  {
    title: 'Flood Preparedness Poster',
    organization: 'Local Authority',
    description: 'An easy-to-read poster with key flood safety tips.',
  },
  {
    title: 'Basic First-Aid Manual',
    organization: 'Red Cross',
    description: 'A manual covering essential first-aid techniques for common injuries.',
  },
  {
    title: 'School Disaster Management Plan Template',
    organization: 'NDMA',
    description: 'A template for schools to develop their own disaster management plans.',
  },
];

export default function ResourcesPage() {
  return (
    <div>
      <h1 className="text-3xl font-headline font-bold mb-2">Resource Library</h1>
      <p className="text-muted-foreground mb-6">
        A curated collection of documents, posters, and checklists from trusted organizations.
      </p>
      <Card>
        <CardContent className="p-0">
          <ul className="divide-y divide-border">
            {resources.map((resource) => (
              <li key={resource.title} className="flex items-center justify-between p-4 flex-wrap gap-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-md bg-muted">
                    <FileText className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-semibold">{resource.title}</p>
                    <p className="text-sm text-muted-foreground">
                      From: {resource.organization}
                    </p>
                    <p className="text-sm mt-1">{resource.description}</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <a href="#" download>
                    <Download className="mr-2 h-4 w-4" />
                    Download
                  </a>
                </Button>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
