// This file is no longer in use and is kept for reference.
// The application now uses `src/lib/real-data.js` to populate the map.

const SITES_DATA = [
  {
    id: "GEO-BKO-001",
    lat: 12.6392,
    lng: -8.0,
    region: "Bamako",
    neighborhood: "ACI 2000",
    lithology: "Latérite",
    waterTableLevel: 10,
    bearingCapacity: 250, // kPa
    reliability: "high",
    studyDate: "2023-05-15",
  },
  {
    id: "GEO-BKO-002",
    lat: 12.5763,
    lng: -7.992,
    region: "Bamako",
    neighborhood: "Badalabougou",
    lithology: "Argile",
    waterTableLevel: 5,
    bearingCapacity: 150, // kPa
    reliability: "medium",
    studyDate: "2022-11-20",
  },
  {
    id: "GEO-BKO-003",
    lat: 12.65,
    lng: -7.98,
    region: "Bamako",
    neighborhood: "Hippodrome",
    lithology: "Sable",
    waterTableLevel: 15,
    bearingCapacity: 350, // kPa
    reliability: "high",
    studyDate: "2024-01-30",
  },
  {
    id: "GEO-KYS-001",
    lat: 14.4469,
    lng: -11.4349,
    region: "Kayes",
    neighborhood: "Centre-ville",
    lithology: "Roche",
    waterTableLevel: 18,
    bearingCapacity: 500,
    reliability: "high",
    studyDate: "2021-08-12",
  },
  {
    id: "GEO-SEG-001",
    lat: 13.4317,
    lng: -6.2157,
    region: "Ségou",
    neighborhood: "Quartier Administratif",
    lithology: "Limon",
    waterTableLevel: 8,
    bearingCapacity: 180,
    reliability: "medium",
    studyDate: "2023-03-25",
  },
  {
    id: "GEO-BKO-004",
    lat: 12.63,
    lng: -8.03,
    region: "Bamako",
    neighborhood: "Sébénikoro",
    lithology: "Argile",
    waterTableLevel: 12,
    bearingCapacity: 220,
    reliability: "medium",
    studyDate: "2022-06-18"
  },
  {
    id: "GEO-BKO-005",
    lat: 12.70,
    lng: -7.95,
    region: "Bamako",
    neighborhood: "Baco Djicoroni",
    lithology: "Latérite",
    waterTableLevel: 7,
    bearingCapacity: 310,
    reliability: "high",
    studyDate: "2023-10-05"
  },
];

export const getSites = () => {
  return SITES_DATA;
};