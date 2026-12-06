export interface CollectionLocation {
  id: string;
  code: string;
  name: string;
  city: string;
  locality: string;
  illustrativeHours: string;
  collectionServices: string;
  accessibilityInfo: string;
  schematicZone: string;
  coordinates: { x: number; y: number };
}

export const COLLECTION_LOCATIONS: CollectionLocation[] = [
  {
    id: 'loc-north-ridge',
    code: 'CTR-01',
    name: 'LabConnect North Ridge Diagnostic Pavilion',
    city: 'Bengaluru',
    locality: 'Indiranagar Sector B (Illustrative Locality)',
    illustrativeHours: 'Mon–Sat 07:00–19:00 · Sun 08:00–13:00 (Illustrative)',
    collectionServices:
      'Venous blood draw, sterile urine specimen drop-off, and general preparation desk.',
    accessibilityInfo:
      'Illustrative step-free ground-floor entrance, wide corridor clearance, and seated collection bays.',
    schematicZone: 'East Corridor · Grid N4',
    coordinates: { x: 24, y: 28 },
  },
  {
    id: 'loc-central-axis',
    code: 'CTR-02',
    name: 'LabConnect Central Axis Specimen Center',
    city: 'Mumbai',
    locality: 'Lower Parel West District (Illustrative Locality)',
    illustrativeHours: 'Mon–Sat 06:30–20:00 · Sun 07:30–14:00 (Illustrative)',
    collectionServices:
      'Morning fasting phlebotomy suites, pediatric-friendly seating bay, and specimen reception.',
    accessibilityInfo:
      'Illustrative elevator access, tactile floor indicators, and calm waiting area.',
    schematicZone: 'Midtown Line · Grid C2',
    coordinates: { x: 52, y: 54 },
  },
  {
    id: 'loc-south-arboretum',
    code: 'CTR-03',
    name: 'LabConnect Arboretum Collection Suite',
    city: 'New Delhi',
    locality: 'Hauz Khas Enclave (Illustrative Locality)',
    illustrativeHours: 'Mon–Sat 07:00–18:30 · Sun 08:00–12:30 (Illustrative)',
    collectionServices:
      'Routine blood and urine specimen collection with dedicated quiet preparation booths.',
    accessibilityInfo:
      'Illustrative ramp access, accessible restroom facilities, and priority seating.',
    schematicZone: 'South Quadrant · Grid S7',
    coordinates: { x: 76, y: 36 },
  },
  {
    id: 'loc-harbor-metro',
    code: 'CTR-04',
    name: 'LabConnect Harborview Diagnostic Annex',
    city: 'Hyderabad',
    locality: 'Jubilee Tech Corridor (Illustrative Locality)',
    illustrativeHours: 'Mon–Sat 07:00–19:30 · Sun 08:00–13:00 (Illustrative)',
    collectionServices:
      'Scheduled specimen collection, fasting biochemistry intake, and general report-desk guidance.',
    accessibilityInfo:
      'Illustrative level threshold entry, wide doorway clearance, and seating support.',
    schematicZone: 'West Sector · Grid W3',
    coordinates: { x: 64, y: 74 },
  },
];
