// src/data.ts
export type Hazard = {
  id: string;
  location: string; // e.g., "Outer Ring Road, Near Flyover"
  coordinates: [number, number]; // [lat, lng]
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  consensus: { passes: number; confidence: number }; // e.g., {passes:3, confidence:94}
  status: 'Unassigned' | 'In Repair' | 'Fixed';
  contractor: string | null;
  priority: 'P1' | 'P2' | 'P3';
};

export type Contractor = {
  name: string;
  region: string;
  hotline: string;
  status: 'Available' | 'Busy on Site';
  activeJobs: number;
  assignedHazards: string[]; // hazard ids
};

export const mockHazards: Hazard[] = [
  {
    id: 'HAZ-1042',
    location: 'Outer Ring Road, Near Flyover',
    coordinates: [28.6315, 77.2195],
    severity: 'Critical',
    consensus: { passes: 4, confidence: 96 },
    status: 'Unassigned',
    contractor: null,
    priority: 'P1',
  },
  {
    id: 'HAZ-2091',
    location: 'Connaught Place, Main Blvd',
    coordinates: [28.6139, 77.2090],
    severity: 'High',
    consensus: { passes: 3, confidence: 91 },
    status: 'In Repair',
    contractor: 'Apex Infra',
    priority: 'P2',
  },
  {
    id: 'HAZ-3110',
    location: 'Mathura Road, Near Sector 2',
    coordinates: [28.5745, 77.2012],
    severity: 'Medium',
    consensus: { passes: 2, confidence: 85 },
    status: 'Fixed',
    contractor: 'BuildTech Ltd',
    priority: 'P3',
  },
  {
    id: 'HAZ-4150',
    location: 'MG Road, New Delhi',
    coordinates: [28.5829, 77.2165],
    severity: 'Low',
    consensus: { passes: 1, confidence: 70 },
    status: 'Unassigned',
    contractor: null,
    priority: 'P3',
  },
  {
    id: 'HAZ-5277',
    location: 'Ring Road, Sector 3',
    coordinates: [28.5999, 77.2241],
    severity: 'Critical',
    consensus: { passes: 5, confidence: 98 },
    status: 'In Repair',
    contractor: 'Delhi PWD Crew 4',
    priority: 'P1',
  },
  {
    id: 'HAZ-6382',
    location: 'Old Delhi, Near Red Fort',
    coordinates: [28.6565, 77.2410],
    severity: 'High',
    consensus: { passes: 3, confidence: 92 },
    status: 'Fixed',
    contractor: 'Apex Infra',
    priority: 'P2',
  },
  {
    id: 'HAZ-7491',
    location: 'Laxmi Nagar, East Delhi',
    coordinates: [28.6670, 77.2661],
    severity: 'Medium',
    consensus: { passes: 2, confidence: 80 },
    status: 'Unassigned',
    contractor: null,
    priority: 'P2',
  },
  {
    id: 'HAZ-8503',
    location: 'Dwarka, South West Delhi',
    coordinates: [28.5750, 77.0545],
    severity: 'Low',
    consensus: { passes: 1, confidence: 68 },
    status: 'Fixed',
    contractor: 'BuildTech Ltd',
    priority: 'P3',
  },
];

export const mockContractors: Contractor[] = [
  {
    name: 'Apex Infra',
    region: 'North Delhi',
    hotline: '+91-11-5555-1111',
    status: 'Available',
    activeJobs: 2,
    assignedHazards: ['HAZ-2091', 'HAZ-6382'],
  },
  {
    name: 'Delhi PWD Crew 4',
    region: 'Central Delhi',
    hotline: '+91-11-6666-2222',
    status: 'Busy on Site',
    activeJobs: 1,
    assignedHazards: ['HAZ-5277'],
  },
  {
    name: 'BuildTech Ltd',
    region: 'South Delhi',
    hotline: '+91-11-7777-3333',
    status: 'Available',
    activeJobs: 2,
    assignedHazards: ['HAZ-3110', 'HAZ-8503'],
  },
];
