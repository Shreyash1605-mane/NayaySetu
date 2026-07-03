import { useCallback, useEffect, useRef, useState } from 'react';
import { GeoPoint, GeoState } from '../types';

const INITIAL: GeoState = {
  status: 'idle',
  position: null,
  accuracy: null,
  error: null,
  simulated: false,
};

/**
 * Watches the device's real GPS position, with support for a simulated override
 * so the geofencing can be demonstrated/tested without physically travelling.
 */
export function useGeolocation() {
  const [state, setState] = useState<GeoState>(INITIAL);
  const watchId = useRef<number | null>(null);
  const simulated = useRef(false);

  const clearWatch = useCallback(() => {
    if (watchId.current !== null && 'geolocation' in navigator) {
      navigator.geolocation.clearWatch(watchId.current);
      watchId.current = null;
    }
  }, []);

  const start = useCallback(() => {
    if (!('geolocation' in navigator)) {
      setState((s) => ({
        ...s,
        status: 'unsupported',
        error: 'Geolocation is not supported by this browser.',
      }));
      return;
    }

    simulated.current = false;
    clearWatch();
    setState((s) => ({ ...s, status: 'locating', error: null, simulated: false }));

    watchId.current = navigator.geolocation.watchPosition(
      (pos) => {
        if (simulated.current) return; // a simulation took over
        setState({
          status: 'ready',
          position: { lat: pos.coords.latitude, lng: pos.coords.longitude },
          accuracy: pos.coords.accuracy,
          error: null,
          simulated: false,
        });
      },
      (err) => {
        if (simulated.current) return;
        setState({
          status: err.code === err.PERMISSION_DENIED ? 'denied' : 'error',
          position: null,
          accuracy: null,
          error: err.message,
          simulated: false,
        });
      },
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 15000 },
    );
  }, [clearWatch]);

  /** Override the reported position (demo / testing). */
  const simulate = useCallback(
    (point: GeoPoint) => {
      simulated.current = true;
      clearWatch();
      setState({
        status: 'ready',
        position: point,
        accuracy: 5,
        error: null,
        simulated: true,
      });
    },
    [clearWatch],
  );

  /** Drop the simulation and return to real GPS. */
  const clearSimulation = useCallback(() => {
    simulated.current = false;
    start();
  }, [start]);

  useEffect(() => clearWatch, [clearWatch]);

  return { ...state, start, simulate, clearSimulation };
}
