import * as L from 'leaflet';
import {render, screen, fireEvent} from '@testing-library/react';

import ResetViewControl from '../../../containers/LeafletMap/ResetViewControl';
import {INITIAL_CENTER, INITIAL_ZOOM} from '../../../utils/initialView';

// react-leaflet ships ESM only, which this Jest setup does not transform.
// The control only needs useMap(), so hand it a real Leaflet map instead.
let mockMap: L.Map;
jest.mock('react-leaflet', () => ({
  useMap: () => mockMap,
}));

describe('ResetViewControl', () => {
  let mapElement: HTMLDivElement;

  beforeEach(() => {
    mapElement = document.createElement('div');
    document.body.appendChild(mapElement);
    mockMap = L.map(mapElement, {center: [35.7, 139.8], zoom: 12, zoomControl: false, attributionControl: false});
    // the map adds its zoom control before ResetViewControl mounts
    L.control.zoom({position: 'bottomright'}).addTo(mockMap);
  });

  afterEach(() => {
    mockMap.remove();
    mapElement.remove();
  });

  const getButton = () => screen.getByRole('button', {name: 'Return to initial view'});
  const bottomRightControls = () =>
    Array.from(mapElement.querySelector('.leaflet-bottom.leaflet-right')?.children ?? []);

  it('renders a keyboard-focusable button with an accessible name', () => {
    render(<ResetViewControl />);
    const button = getButton();
    expect(button.tagName).toBe('BUTTON');
    expect(button).toHaveProperty('type', 'button');
    button.focus();
    expect(document.activeElement).toBe(button);
  });

  it('sits directly above the zoom control at the bottom right', () => {
    render(<ResetViewControl />);
    const controls = bottomRightControls();
    expect(controls).toHaveLength(2);
    expect(controls[0].contains(getButton())).toBe(true);
    expect(controls[0].classList.contains('leaflet-bar')).toBe(true);
    expect(controls[1].classList.contains('leaflet-control-zoom')).toBe(true);
  });

  it('flies back to the initial centre and zoom when clicked', () => {
    const flyTo = jest.spyOn(mockMap, 'flyTo').mockReturnValue(mockMap);
    render(<ResetViewControl />);
    fireEvent.click(getButton());
    expect(flyTo).toHaveBeenCalledWith(INITIAL_CENTER, INITIAL_ZOOM);
  });

  it('does not pass clicks through to the map', () => {
    const onMapClick = jest.fn();
    mockMap.on('click', onMapClick);
    jest.spyOn(mockMap, 'flyTo').mockReturnValue(mockMap);
    render(<ResetViewControl />);
    fireEvent.click(getButton());
    expect(onMapClick).not.toHaveBeenCalled();
  });

  it('removes the control on unmount', () => {
    const {unmount} = render(<ResetViewControl />);
    unmount();
    expect(screen.queryByRole('button', {name: 'Return to initial view'})).toBeNull();
    expect(bottomRightControls()).toHaveLength(1);
  });
});
