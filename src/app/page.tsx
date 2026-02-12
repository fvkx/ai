'use client';

import { useState } from 'react';
import { Plane, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

import type { GenerateTripPlanOutput } from '@/ai/flows/generate-trip-plan-flow';
import TripForm from '@/components/trip-form';
import TripPlanDisplay from '@/components/trip-plan-display';
import { getTripPlanAction } from '@/app/actions';
import type { GenerateTripPlanInput } from '@/ai/flows/generate-trip-plan-flow';

export default function Home() {
  const [tripPlan, setTripPlan] = useState<GenerateTripPlanOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerateTrip = async (data: GenerateTripPlanInput) => {
    setIsLoading(true);
    setTripPlan(null);

    const result = await getTripPlanAction(data);

    setIsLoading(false);

    if (result.error || !result.data) {
      toast({
        variant: 'destructive',
        title: 'Oh no! Something went wrong.',
        description: result.error || 'There was a problem with your request.',
      });
    } else {
      setTripPlan(result.data);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-2">
            <Plane className="h-7 w-7 text-primary" />
            <h1 className="font-headline text-2xl font-bold text-foreground">
              WanderAI
            </h1>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 md:px-6">
          <section className="mx-auto max-w-3xl text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Craft Your Perfect Journey
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Let our AI create a personalized travel itinerary based on your
              interests. Just tell us where you're going, when, and what you
              love to do.
            </p>
          </section>

          <section className="mx-auto mt-10 max-w-2xl">
            <TripForm onSubmit={handleGenerateTrip} isLoading={isLoading} />
          </section>

          {isLoading && (
            <section className="mt-12 flex flex-col items-center justify-center gap-4 text-center">
              <Sparkles className="h-12 w-12 animate-pulse text-primary" />
              <p className="font-headline text-lg font-medium text-muted-foreground">
                Generating your personalized trip...
              </p>
            </section>
          )}

          {tripPlan && (
            <section className="mt-12 animate-in fade-in duration-500">
              <TripPlanDisplay plan={tripPlan} />
            </section>
          )}
        </div>
      </main>
      <footer className="py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} WanderAI. All rights reserved.
      </footer>
    </div>
  );
}
