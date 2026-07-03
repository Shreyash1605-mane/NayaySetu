// Core domain types for Shravya Guide — the AI-powered, geofenced tour guide.

export interface GeoPoint {
  lat: number;
  lng: number;
}

export type AnimationKind = 'taj' | 'sea' | 'tower' | 'ruins' | 'palace' | 'fort';

export type LocationCategory =
  | 'Monument'
  | 'Palace'
  | 'Heritage'
  | 'Fort'
  | 'Temple';

export interface TourLocation {
  id: string;
  name: string;
  city: string;
  region: string;
  emoji: string;
  category: LocationCategory;
  /** Geofence centre. */
  center: GeoPoint;
  /** Geofence radius in metres. Device must be within this to unlock. */
  radiusMeters: number;
  tagline: string;
  /** Short blurb shown on the card. */
  summary: string;
  /** Long narration script used for the audio guide. */
  narration: string;
  facts: string[];
  /** Whether this guide also has an animated visual scene. */
  hasAnimation: boolean;
  animation: AnimationKind;
  /** Tailwind gradient classes used to theme the card/scene. */
  gradient: string;
  accent: string;
}

export type GeoStatus =
  | 'idle'
  | 'locating'
  | 'ready'
  | 'error'
  | 'denied'
  | 'unsupported';

export interface GeoState {
  status: GeoStatus;
  position: GeoPoint | null;
  accuracy: number | null;
  error: string | null;
  /** True when the position is being simulated (dev / demo mode). */
  simulated: boolean;
}

export interface ZoneInfo {
  location: TourLocation;
  distanceMeters: number;
  unlocked: boolean;
}

export type SpeechStatus = 'idle' | 'playing' | 'paused';

export type NarrationSource = 'ai' | 'builtin';
