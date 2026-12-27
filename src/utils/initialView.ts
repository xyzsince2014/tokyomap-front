import * as L from 'leaflet';

/**
 * The view the map opens at: Tokyo Station.
 * Shared by the map and the reset-view control so both always agree.
 */
export const INITIAL_CENTER: L.LatLngTuple = [35.680722, 139.767271];
export const INITIAL_ZOOM = 15;
