import * as L from 'leaflet';
import {MapContainer, TileLayer, ZoomControl} from 'react-leaflet';

import CustomMarker from '../../containers/LeafletMap/CustomMarker';
import ResetViewControl from '../../containers/LeafletMap/ResetViewControl';
import SignedInControls from './SignedInControls';
import SignedOutControls from './SignedOutControls';
import {INITIAL_CENTER, INITIAL_ZOOM} from '../../utils/initialView';

export interface LeafletMapProps {
  tweets?: Tweet[];
  isAuthenticated?: boolean;
}

const LeafletMap: React.FC<LeafletMapProps> = ({
  tweets = [],
  isAuthenticated = false,
}) => (<>
    <MapContainer
      className="l-leafletmap"
      center={INITIAL_CENTER}
      zoom={INITIAL_ZOOM}
      maxBounds={L.latLngBounds([35.2564493, 139.1532045], [35.8559256, 140.4057111])}
      zoomControl={false}
    >
      <TileLayer
        url="https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://stadiamaps.com/">Stadia Maps</a>'
      />
      <ZoomControl position="bottomright" />
      <ResetViewControl />
      {tweets.map(t => (
        <CustomMarker key={`tweet_${t.tweetId}`} tweet={t} />
      ))}
    </MapContainer>
    {isAuthenticated ? <SignedInControls /> : <SignedOutControls />}
  </>);

export default LeafletMap;
