import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { GenerateTripPlanOutput } from '@/ai/flows/generate-trip-plan-flow';
import { format, parseISO } from 'date-fns';
import { Clock, Hourglass, MapPin } from 'lucide-react';

type ItineraryProps = {
  plan: GenerateTripPlanOutput;
};

export default function Itinerary({ plan }: ItineraryProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Trip Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">{plan.summary}</p>
        </CardContent>
      </Card>

      <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
        {plan.dailyPlans.map((day, index) => (
          <AccordionItem value={`item-${index}`} key={day.date}>
            <AccordionTrigger className="text-lg font-medium">
              Day {index + 1}: {format(parseISO(day.date), 'EEEE, LLL d')}
            </AccordionTrigger>
            <AccordionContent className="space-y-4">
              {day.activities.map((activity, activityIndex) => (
                <Card key={activityIndex} className="bg-muted/50">
                  <CardHeader>
                    <CardTitle>{activity.name}</CardTitle>
                    <CardDescription>{activity.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {activity.address && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>{activity.address}</span>
                      </div>
                    )}
                     <div className="flex flex-wrap items-center gap-4 pt-2">
                      {activity.estimatedTimeMinutes && (
                        <Badge variant="secondary" className="flex items-center gap-2">
                          <Hourglass className="h-3 w-3" />
                          {activity.estimatedTimeMinutes} mins
                        </Badge>
                      )}
                      {activity.openingHours && activity.closingHours && (
                        <Badge variant="secondary" className="flex items-center gap-2">
                          <Clock className="h-3 w-3" />
                          {activity.openingHours} - {activity.closingHours}
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
