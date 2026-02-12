'use server';

import {
  generateTripPlan,
  type GenerateTripPlanInput,
  type GenerateTripPlanOutput,
} from '@/ai/flows/generate-trip-plan-flow';

export async function getTripPlanAction(
  input: GenerateTripPlanInput
): Promise<{ data: GenerateTripPlanOutput | null; error: string | null }> {
  try {
    const result = await generateTripPlan(input);
    return { data: result, error: null };
  } catch (e) {
    console.error(e);
    // Provide a more user-friendly error message
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { data: null, error: `An error occurred while generating your trip. ${errorMessage}` };
  }
}
