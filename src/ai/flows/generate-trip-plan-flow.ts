'use server';
/**
 * @fileOverview A Genkit flow for generating personalized trip plans.
 *
 * - generateTripPlan - A function that handles the personalized trip plan generation process.
 * - GenerateTripPlanInput - The input type for the generateTripPlan function.
 * - GenerateTripPlanOutput - The return type for the generateTripPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const GenerateTripPlanInputSchema = z.object({
  city: z.string().describe('The destination city for the trip.'),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).describe('The start date of the trip in YYYY-MM-DD format.'),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).describe('The end date of the trip in YYYY-MM-DD format.'),
  interests: z.array(z.string()).describe('A list of user interests to tailor the trip plan.'),
});
export type GenerateTripPlanInput = z.infer<typeof GenerateTripPlanInputSchema>;

// Output Schemas
const POISchema = z.object({
  name: z.string().describe('The name of the point of interest.'),
  description: z.string().describe('A brief description of the point of interest.'),
  address: z.string().optional().describe('The physical address of the point of interest.'),
  latitude: z.number().optional().describe('The latitude coordinate of the point of interest.'),
  longitude: z.number().optional().describe('The longitude coordinate of the point of interest.'),
  estimatedTimeMinutes: z.number().optional().describe('Estimated time needed to visit this POI in minutes.'),
  openingHours: z.string().optional().describe('Typical opening hours for the POI (e.g., "9:00 AM").'),
  closingHours: z.string().optional().describe('Typical closing hours for the POI (e.g., "5:00 PM").'),
});

const DailyPlanSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).describe('The date for this daily plan in YYYY-MM-DD format.'),
  activities: z.array(POISchema).describe('A list of activities or points of interest for this day.'),
});

const GenerateTripPlanOutputSchema = z.object({
  city: z.string().describe('The destination city for the trip plan.'),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).describe('The start date of the trip in YYYY-MM-DD format.'),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).describe('The end date of the trip in YYYY-MM-DD format.'),
  summary: z.string().describe('A brief summary of the overall trip plan.'),
  dailyPlans: z.array(DailyPlanSchema).describe('An array of daily itineraries for the trip.'),
});
export type GenerateTripPlanOutput = z.infer<typeof GenerateTripPlanOutputSchema>;

// Tool Definition
const SearchPOIsInputSchema = z.object({
  city: z.string().describe('The city to search for points of interest.'),
  interests: z.array(z.string()).describe('A list of interests to filter points of interest by.'),
});

const SearchPOIsOutputSchema = z.array(POISchema).describe('A list of potential points of interest matching the criteria.');

const searchPointsOfInterest = ai.defineTool(
  {
    name: 'searchPointsOfInterest',
    description: 'Searches for points of interest in a given city based on specified interests. Returns mock data for demonstration purposes.',
    inputSchema: SearchPOIsInputSchema,
    outputSchema: SearchPOIsOutputSchema,
  },
  async (input) => {
    // Mock data for demonstration. In a real application, this would call an external API.
    const mockPOIs = [
      {
        name: 'Eiffel Tower',
        description: 'Iconic iron lattice tower on the Champ de Mars in Paris.',
        address: 'Champ de Mars, 5 Avenue Anatole France, 75007 Paris, France',
        latitude: 48.8584,
        longitude: 2.2945,
        estimatedTimeMinutes: 120,
        openingHours: '9:00 AM',
        closingHours: '12:00 AM',
      },
      {
        name: 'Louvre Museum',
        description: 'World-famous art museum, home to the Mona Lisa.',
        address: 'Rue de Rivoli, 75001 Paris, France',
        latitude: 48.8606,
        longitude: 2.3376,
        estimatedTimeMinutes: 240,
        openingHours: '9:00 AM',
        closingHours: '6:00 PM',
      },
      {
        name: 'Notre Dame Cathedral',
        description: 'Historic Catholic cathedral on the \u00cele de la Cit\u00e9.',
        address: '6 Parvis Notre-Dame - Pl. Jean-Paul II, 75004 Paris, France',
        latitude: 48.8529,
        longitude: 2.3499,
        estimatedTimeMinutes: 90,
        openingHours: '8:00 AM',
        closingHours: '6:45 PM',
      },
      {
        name: 'Sacr\u00e9-C\u0153ur Basilica',
        description: 'Roman Catholic church and minor basilica atop Montmartre hill.',
        address: '35 Rue du Chevalier de la Barre, 75018 Paris, France',
        latitude: 48.8867,
        longitude: 2.3431,
        estimatedTimeMinutes: 90,
        openingHours: '6:00 AM',
        closingHours: '10:30 PM',
      },
      {
        name: 'Mus\u00e9e dOrsay',
        description: 'Housed in a former railway station, it primarily holds French art dating from 1848 to 1914.',
        address: '1 Rue de la L\u00e9gion dHonneur, 75007 Paris, France',
        latitude: 48.8599,
        longitude: 2.3265,
        estimatedTimeMinutes: 180,
        openingHours: '9:30 AM',
        closingHours: '6:00 PM',
      },
      {
        name: 'Disneyland Paris',
        description: 'A theme park resort located in Chessy, France, 32 km east of Paris.',
        address: 'Boulevard de Parc, 77700 Coupvray, France',
        latitude: 48.8760,
        longitude: 2.7772,
        estimatedTimeMinutes: 480, // Full day
        openingHours: '9:30 AM',
        closingHours: '11:00 PM',
      },
      {
        name: 'Colosseum',
        description: 'Ancient amphitheater in the center of the city of Rome, Italy.',
        address: 'Piazza del Colosseo, 1, 00184 Rome RM, Italy',
        latitude: 41.8902,
        longitude: 12.4922,
        estimatedTimeMinutes: 180,
        openingHours: '8:30 AM',
        closingHours: '7:00 PM',
      },
      {
        name: 'Vatican Museums',
        description: 'Public museums of the Vatican City, displaying works from the immense collection amassed by popes.',
        address: '00120 Vatican City',
        latitude: 41.9065,
        longitude: 12.4539,
        estimatedTimeMinutes: 240,
        openingHours: '9:00 AM',
        closingHours: '6:00 PM',
      },
      {
        name: 'Trevi Fountain',
        description: 'A Baroque fountain in the Trevi district in Rome, Italy, designed by Nicola Salvi and completed by Giuseppe Pannini.',
        address: 'Piazza di Trevi, 00187 Roma RM, Italy',
        latitude: 41.9009,
        longitude: 12.4833,
        estimatedTimeMinutes: 60,
        openingHours: '24 hours',
        closingHours: '24 hours',
      }
    ];

    let filteredPOIs = mockPOIs.filter(poi =>
      poi.address.toLowerCase().includes(input.city.toLowerCase()) || poi.name.toLowerCase().includes(input.city.toLowerCase())
    );

    if (input.interests && input.interests.length > 0) {
      filteredPOIs = filteredPOIs.filter(poi =>
        input.interests.some(interest =>
          poi.name.toLowerCase().includes(interest.toLowerCase()) ||
          poi.description.toLowerCase().includes(interest.toLowerCase())
        )
      );
    }
    return filteredPOIs.slice(0, 7); // Return a limited number of POIs for brevity and to avoid overwhelming the LLM
  }
);

// Prompt Definition
const generateTripPlanPrompt = ai.definePrompt({
  name: 'generateTripPlanPrompt',
  input: {schema: GenerateTripPlanInputSchema},
  output: {schema: GenerateTripPlanOutputSchema},
  tools: [searchPointsOfInterest],
  prompt: `You are an expert travel planner named WanderAI. Your task is to create a personalized trip itinerary based on the user's preferences and the available points of interest.\n\nThe user wants to travel to {{{city}}} from {{{startDate}}} to {{{endDate}}}.\nTheir interests include: {{#each interests}} "{{{this}}}" {{/each}}.\n\nUse the \`searchPointsOfInterest\` tool with the user's city and interests to find relevant attractions and activities.\nAfter gathering the points of interest, create a detailed daily trip plan for each day between the specified start and end dates (inclusive).\n\nFor each day:\n- Specify the exact date in YYYY-MM-DD format.\n- List activities and points of interest. For each activity, include its name, a brief description, estimated time needed (in minutes), and typical opening/closing hours.\n- Arrange activities logically, considering geographic proximity and estimated time, to create an efficient and enjoyable daily flow.\n- Ensure the plan accounts for travel time between locations where necessary, and allows for meal breaks (though you don't need to explicitly add them as activities).\n\nFinally, provide an overall summary of the trip plan.\n\nEnsure your entire output strictly adheres to the JSON schema provided.\n\nThink step by step before generating the final JSON output.\n`,
});

// Flow Definition
const generateTripPlanFlow = ai.defineFlow(
  {
    name: 'generateTripPlanFlow',
    inputSchema: GenerateTripPlanInputSchema,
    outputSchema: GenerateTripPlanOutputSchema,
  },
  async (input) => {
    const {output} = await generateTripPlanPrompt(input);
    return output!;
  }
);

export async function generateTripPlan(input: GenerateTripPlanInput): Promise<GenerateTripPlanOutput> {
  return generateTripPlanFlow(input);
}
