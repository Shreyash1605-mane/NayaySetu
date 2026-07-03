import { GeoPoint, TourLocation, ZoneInfo } from '../types';

const EARTH_RADIUS_M = 6_371_000;

const toRad = (deg: number): number => (deg * Math.PI) / 180;

/**
 * Great-circle distance between two coordinates in metres (Haversine formula).
 */
export function distanceMeters(a: GeoPoint, b: GeoPoint): number {
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);

  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;

  return 2 * EARTH_RADIUS_M * Math.asin(Math.min(1, Math.sqrt(h)));
}

/** Whether a point falls inside a location's geofence. */
export function isInsideZone(point: GeoPoint, location: TourLocation): boolean {
  return distanceMeters(point, location.center) <= location.radiusMeters;
}

/**
 * Compute distance + lock status for every location, sorted nearest-first.
 * When there is no position yet, everything is locked and unsorted.
 */
export function computeZones(
  position: GeoPoint | null,
  locations: TourLocation[],
): ZoneInfo[] {
  if (!position) {
    return locations.map((location) => ({
      location,
      distanceMeters: Number.POSITIVE_INFINITY,
      unlocked: false,
    }));
  }

  return locations
    .map((location) => {
      const d = distanceMeters(position, location.center);
      return {
        location,
        distanceMeters: d,
        unlocked: d <= location.radiusMeters,
      };
    })
    .sort((a, b) => a.distanceMeters - b.distanceMeters);
}

/** Human-friendly distance label. */
export function formatDistance(meters: number): string {
  if (!Number.isFinite(meters)) return '—';
  if (meters < 1000) return `${Math.round(meters)} m`;
  return `${(meters / 1000).toFixed(meters < 10_000 ? 1 : 0)} km`;
}

/**
 * A point guaranteed to be inside the given zone (its exact centre). Used by the
 * location simulator so testers can "stand" inside any heritage zone on demand.
 */
export function pointInsideZone(location: TourLocation): GeoPoint {
  return { ...location.center };
}
