import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Activity, Flame, Waves } from 'lucide-react';
import Image from 'next/image';

const drillHistory = [
  { type: 'Fire Drill', date: '2024-07-15', duration: '3m 45s', score: '95%' },
  { type: 'Earthquake Drill', date: '2024-06-20', duration: '5m 12s', score: '88%' },
  { type: 'Flood Evacuation', date: '2024-05-10', duration: '6m 02s', score: '91%' },
];

export default function DrillsPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-3xl">Virtual Drill Simulation</CardTitle>
            <CardDescription>
              Practice emergency procedures using a digital twin of your campus.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col lg:flex-row gap-6">
            <div className="flex-1 space-y-4">
              <p className="font-semibold">Select a scenario to begin:</p>
              <div className="grid grid-cols-1 gap-3">
                <Button className="w-full justify-start gap-3 bg-accent text-accent-foreground hover:bg-accent/90">
                  <Flame />
                  <span>Simulate Fire Evacuation</span>
                </Button>
                <Button variant="secondary" className="w-full justify-start gap-3">
                  <Activity />
                  <span>Simulate Earthquake Drill</span>
                </Button>
                <Button variant="secondary" className="w-full justify-start gap-3">
                  <Waves />
                  <span>Simulate Flood Evacuation</span>
                </Button>
              </div>
            </div>
            <div className="flex-1 aspect-video relative rounded-lg overflow-hidden border">
              <Image
                src="https://picsum.photos/800/600"
                alt="Campus Map"
                fill
                className="object-cover"
                data-ai-hint="campus map aerial"
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <p className="text-white font-bold text-xl drop-shadow-md">Campus Digital Twin</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Drill History</CardTitle>
            <CardDescription>Review your past performance.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Type</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Score</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {drillHistory.map((drill) => (
                  <TableRow key={drill.date}>
                    <TableCell className="font-medium">{drill.type}</TableCell>
                    <TableCell>{drill.date}</TableCell>
                    <TableCell className="text-right">{drill.score}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
