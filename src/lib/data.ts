export type Borewell = {
  id: string;
  name: string;
  location: string;
  status: 'safe' | 'at-risk' | 'breached' | 'unknown';
  radius: number;
};

export const mockBorewells: Borewell[] = [
  {
    id: 'bw-001',
    name: 'Farmstead Well',
    location: 'Green Valley Farms',
    status: 'safe',
    radius: 15,
  },
  {
    id: 'bw-002',
    name: 'Community Bore',
    location: 'Sunrise Apartments',
    status: 'at-risk',
    radius: 10,
  },
  {
    id: 'bw-003',
    name: 'Industrial Unit Well',
    location: 'Northpoint Industrial',
    status: 'safe',
    radius: 25,
  },
];

export const aiAnalysisData = {
  alertHistory: JSON.stringify([
    {
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      alert: 'Proximity breach detected',
      acknowledged: true,
      outcome: 'False positive, worker nearby',
    },
    {
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      alert: 'Proximity breach detected',
      acknowledged: true,
      outcome: 'False positive, vehicle passing',
    },
  ]),
  currentLocationData: JSON.stringify({
    peoplePresent: 3,
    timeOfDay: '15:30',
    dayOfWeek: 'Tuesday',
    environmentalFactors: 'Clear sky, dry ground',
  }),
  historicalTrends: JSON.stringify({
    commonFalsePositiveTimes: ['08:00-09:00', '17:00-18:00'],
    peakActivityHours: 'School dismissal time (15:00-16:00)',
    seasonalVariations: 'Higher footfall during summer evenings',
  }),
};
