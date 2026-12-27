import * as L from 'leaflet';
import {useCallback, useEffect, useState} from 'react';
import {createPortal} from 'react-dom';
import {useMap} from 'react-leaflet';

import ResetViewButton from '../../components/LeafletMap/ResetViewButton';
import {INITIAL_CENTER, INITIAL_ZOOM} from '../../utils/initialView';

/**
 * Adds a Leaflet control at the bottom right that flies the map back to the initial view.
 * Render it after <ZoomControl position="bottomright" />: Leaflet stacks later bottom controls on top.
 */
const ResetViewControl: React.FC = () => {
  const map = useMap();
  const [container, setContainer] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const control = new L.Control({position: 'bottomright'});
    control.onAdd = () => {
      // leaflet-bar gives it the same frame as the zoom control
      const div = L.DomUtil.create('div', 'leaflet-bar leaflet-control');
      // keep clicks and scrolls on the button from reaching the map
      L.DomEvent.disableClickPropagation(div);
      L.DomEvent.disableScrollPropagation(div);
      return div;
    };
    control.addTo(map);
    setContainer(control.getContainer() ?? null);

    return () => {
      control.remove();
    };
  }, [map]);

  const resetView = useCallback(() => {
    map.flyTo(INITIAL_CENTER, INITIAL_ZOOM);
  }, [map]);

  return container ? createPortal(<ResetViewButton onClick={resetView} />, container) : null;
};

export default ResetViewControl;
