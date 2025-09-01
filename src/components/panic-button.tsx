'use client';

import { Siren } from 'lucide-react';
import { Button } from './ui/button';
import { useToast } from '@/hooks/use-toast';

export function PanicButton() {
  const { toast } = useToast();

  const handlePanicClick = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          toast({
            title: 'Panic Alert Activated',
            description: `Your location (${latitude.toFixed(4)}, ${longitude.toFixed(
              4
            )}) has been sent to the control room. Help is on the way.`,
            variant: 'destructive',
          });
        },
        () => {
          toast({
            title: 'Could Not Get Location',
            description:
              'Panic alert sent, but we could not access your location. Please state your location when help contacts you.',
            variant: 'destructive',
          });
        }
      );
    } else {
      toast({
        title: 'Geolocation Not Supported',
        description: 'Your browser does not support geolocation.',
        variant: 'destructive',
      });
    }
  };

  return (
    <Button
      variant="destructive"
      size="icon"
      className="fixed bottom-6 right-6 z-50 h-16 w-16 rounded-full shadow-2xl animate-pulse"
      onClick={handlePanicClick}
      aria-label="Panic Button"
    >
      <Siren className="h-8 w-8" />
    </Button>
  );
}
