'use server';
/**
 * @fileOverview An AI agent that refines alerts based on past data and activity patterns.
 *
 * - refineAlerts - A function that refines alerts using AI to reduce false positives.
 * - RefineAlertsInput - The input type for the refineAlerts function.
 * - RefineAlertsOutput - The return type for the refineAlerts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefineAlertsInputSchema = z.object({
  alertHistory: z
    .string()
    .describe(
      'A JSON string of previous alerts, including timestamps and context.'
    ),
  currentLocationData: z
    .string()
    .describe(
      'A JSON string describing the current location data, including number of people present, time of day, and any relevant environmental factors.'
    ),
  historicalTrends: z
    .string()
    .describe(
      'A JSON string of historical alert trends, showing patterns of alerts over time.'
    ),
});
export type RefineAlertsInput = z.infer<typeof RefineAlertsInputSchema>;

const RefineAlertsOutputSchema = z.object({
  refinedAlert: z
    .boolean()
    .describe(
      'Whether or not the alert should be triggered based on the analysis.'
    ),
  suggestedGeofenceRadius: z
    .number()
    .describe(
      'Suggested new radius for the geofence in meters to reduce false positives.'
    ),
  suggestedAlertSettings: z
    .string()
    .describe(
      'Suggested changes to the alert settings, provided as a JSON string, to minimize false positives and prioritize critical alerts.'
    ),
  explanation: z
    .string()
    .describe('Explanation of why the alert was refined and suggestions.'),
});
export type RefineAlertsOutput = z.infer<typeof RefineAlertsOutputSchema>;

export async function refineAlerts(input: RefineAlertsInput): Promise<RefineAlertsOutput> {
  return refineAlertsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'refineAlertsPrompt',
  input: {schema: RefineAlertsInputSchema},
  output: {schema: RefineAlertsOutputSchema},
  prompt: `You are an AI assistant designed to analyze alerts from a borewell safety system and refine them to reduce false positives and prioritize real emergencies.

  Analyze the following data to determine if the alert is likely a false positive or a real emergency. Provide a reason for your analysis. Provide suggestions on how to adjust the geofence radius and alert settings to prevent future false positives.

  Alert History: {{{alertHistory}}}
  Current Location Data: {{{currentLocationData}}}
  Historical Trends: {{{historicalTrends}}}

  Based on this data, determine whether the alert should be triggered (true) or not (false).

  Provide a suggested new radius for the geofence in meters to reduce false positives. Also provide suggestions to the alert settings as a JSON string to minimize false positives and prioritize critical alerts. Also explain why you made the choices that you did.
`,
});

const refineAlertsFlow = ai.defineFlow(
  {
    name: 'refineAlertsFlow',
    inputSchema: RefineAlertsInputSchema,
    outputSchema: RefineAlertsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
