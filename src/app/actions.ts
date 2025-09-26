'use server';

import { refineAlerts, RefineAlertsInput, RefineAlertsOutput } from '@/ai/flows/refine-alerts-with-ai';
import { z } from 'zod';

const refineAlertActionSchema = z.object({
  alertHistory: z.string(),
  currentLocationData: z.string(),
  historicalTrends: z.string(),
});

export async function refineAlertAction(
  input: RefineAlertsInput
): Promise<RefineAlertsOutput | { error: string }> {
  const parsed = refineAlertActionSchema.safeParse(input);

  if (!parsed.success) {
    return { error: 'Invalid input.' };
  }

  try {
    const output = await refineAlerts(parsed.data);
    return output;
  } catch (e) {
    console.error(e);
    return { error: 'An unexpected error occurred during AI analysis.' };
  }
}
