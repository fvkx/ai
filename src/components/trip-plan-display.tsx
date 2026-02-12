'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Itinerary from '@/components/itinerary';
import MapView from '@/components/map-view';
import type { GenerateTripPlanOutput } from '@/ai/flows/generate-trip-plan-flow';

type TripPlanDisplayProps = {
  plan: GenerateTripPlanOutput;
};

export default function TripPlanDisplay({ plan }: TripPlanDisplayProps) {
  const allPois = plan.dailyPlans.flatMap((day) =>
    day.activities.filter((activity) => activity.latitude && activity.longitude)
  );

  return (
    <div className="w-full">
      <h2 className="mb-4 text-center font-headline text-3xl font-bold">
        Your Trip to {plan.city}
      </h2>
      <Tabs defaultValue="itinerary" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="itinerary">Itinerary</TabsTrigger>
          <TabsTrigger value="map">Map View</TabsTrigger>
        </TabsList>
        <TabsContent value="itinerary">
          <Itinerary plan={plan} />
        </TabsContent>
        <TabsContent value="map">
          <div className="aspect-video w-full overflow-hidden rounded-lg border shadow-md">
            <MapView pois={allPois} />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
