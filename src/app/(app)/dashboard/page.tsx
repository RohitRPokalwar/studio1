import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { AlertCircle, BookOpen, ChevronRight, Megaphone, ShieldCheck, Waypoints } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="grid gap-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Megaphone className="h-6 w-6 text-primary" />
              <span>Active Alerts</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3 rounded-lg border border-yellow-300 bg-yellow-50 p-3 dark:bg-yellow-900/20 dark:border-yellow-700/50">
              <AlertCircle className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mt-1" />
              <div>
                <p className="font-semibold">Flood Warning</p>
                <p className="text-sm text-muted-foreground">
                  A flash flood warning is in effect for the local area. Avoid low-lying zones.
                </p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">No other active alerts.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <ShieldCheck className="h-6 w-6 text-primary" />
              <span>My Progress</span>
            </CardTitle>
            <CardDescription>Your disaster preparedness learning journey.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium">Overall Completion</span>
                <span className="text-sm font-medium">75%</span>
              </div>
              <Progress value={75} aria-label="75% preparedness progress" />
            </div>
            <Button variant="outline" className="w-full" asChild>
              <Link href="/learning">
                Continue Learning <ChevronRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Waypoints className="h-6 w-6 text-primary" />
              <span>Quick Actions</span>
            </CardTitle>
            <CardDescription>Jump right into an activity.</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-3">
            <Button variant="secondary" className="justify-start gap-2" asChild>
              <Link href="/drills">
                <Waypoints className="h-4 w-4" />
                Start a Virtual Drill
              </Link>
            </Button>
            <Button variant="secondary" className="justify-start gap-2" asChild>
              <Link href="/resources">
                <BookOpen className="h-4 w-4" />
                Browse Resource Library
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Recommended For You</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="flex items-center gap-4 rounded-lg border p-4">
              <div className="p-3 rounded-full bg-accent/20">
                <BookOpen className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="font-semibold">Fire Safety 101</p>
                <Link href="/learning" className="text-sm text-accent hover:underline">
                  Start Lesson
                </Link>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-lg border p-4">
              <div className="p-3 rounded-full bg-accent/20">
                <Waypoints className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="font-semibold">Earthquake Drill</p>
                <Link href="/drills" className="text-sm text-accent hover:underline">
                  Simulate Now
                </Link>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
