export type PlanetId = "sun" | "mars" | "earth" | "jupiter" | "saturn";

export interface CelestialBody {
  id: PlanetId;
  name: string;
  section: string;
  sectionLabel: string;
  color: string;
  emissive: string;
  atmosphere: string | null;
  type: "sun" | "rocky" | "earth" | "gas";
  rings: boolean;
  orbitRadius?: number;
  orbitSpeed?: number;
  size?: number;
  eccentricity?: number;
  tilt?: number;
  env: {
    fogColor: string;
    fogNear: number;
    fogFar: number;
    ambient: string;
    ambientIntensity: number;
    directional: string;
    directionalIntensity: number;
    weather: "solar" | "dust" | "rain" | "storm" | "haze" | null;
  };
}

export const CELESTIAL_BODIES: CelestialBody[] = [
  {
    id: "sun",
    name: "Sun",
    section: "about",
    sectionLabel: "About",
    color: "#fff8e7",
    emissive: "#ff9500",
    atmosphere: "#ffaa44",
    type: "sun",
    rings: false,
    env: {
      fogColor: "#1a0800",
      fogNear: 8,
      fogFar: 28,
      ambient: "#ff6600",
      ambientIntensity: 0.35,
      directional: "#ffcc88",
      directionalIntensity: 1.2,
      weather: "solar",
    },
  },
  {
    id: "mars",
    name: "Mars",
    section: "experience",
    sectionLabel: "Experience",
    color: "#c1440e",
    emissive: "#7c2d12",
    atmosphere: "#e07a5f",
    type: "rocky",
    rings: false,
    orbitRadius: 1.95,
    orbitSpeed: 0.32,
    size: 0.052,
    eccentricity: 0.12,
    tilt: -0.1,
    env: {
      fogColor: "#3d1510",
      fogNear: 4,
      fogFar: 18,
      ambient: "#8b3a2a",
      ambientIntensity: 0.25,
      directional: "#d97706",
      directionalIntensity: 0.6,
      weather: "dust",
    },
  },
  {
    id: "earth",
    name: "Earth",
    section: "skills",
    sectionLabel: "Skills",
    color: "#1d4ed8",
    emissive: "#1e3a8a",
    atmosphere: "#60a5fa",
    type: "earth",
    rings: false,
    orbitRadius: 2.65,
    orbitSpeed: 0.22,
    size: 0.058,
    eccentricity: 0.05,
    tilt: 0.06,
    env: {
      fogColor: "#0f2a1f",
      fogNear: 5,
      fogFar: 22,
      ambient: "#22c55e",
      ambientIntensity: 0.2,
      directional: "#60a5fa",
      directionalIntensity: 0.8,
      weather: "rain",
    },
  },
  {
    id: "jupiter",
    name: "Jupiter",
    section: "projects",
    sectionLabel: "Projects",
    color: "#d97706",
    emissive: "#92400e",
    atmosphere: "#fbbf24",
    type: "gas",
    rings: false,
    orbitRadius: 3.45,
    orbitSpeed: 0.14,
    size: 0.105,
    eccentricity: 0.04,
    tilt: -0.18,
    env: {
      fogColor: "#2a1508",
      fogNear: 6,
      fogFar: 24,
      ambient: "#b45309",
      ambientIntensity: 0.22,
      directional: "#fbbf24",
      directionalIntensity: 0.5,
      weather: "storm",
    },
  },
  {
    id: "saturn",
    name: "Saturn",
    section: "contact",
    sectionLabel: "Contact",
    color: "#fde68a",
    emissive: "#b45309",
    atmosphere: "#fcd34d",
    type: "gas",
    rings: true,
    orbitRadius: 4.25,
    orbitSpeed: 0.09,
    size: 0.08,
    eccentricity: 0.06,
    tilt: 0.22,
    env: {
      fogColor: "#1f1808",
      fogNear: 7,
      fogFar: 26,
      ambient: "#d97706",
      ambientIntensity: 0.18,
      directional: "#fde68a",
      directionalIntensity: 0.45,
      weather: "haze",
    },
  },
];

export const ORBITAL_PLANETS = CELESTIAL_BODIES.filter((b) => b.id !== "sun");

export function getBodyById(id: PlanetId | null) {
  return CELESTIAL_BODIES.find((b) => b.id === id) ?? null;
}

export function getBodyBySection(section: string) {
  return CELESTIAL_BODIES.find((b) => b.section === section) ?? null;
}
