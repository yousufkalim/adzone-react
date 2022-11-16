import React from 'react';
import GoogleMapReact from 'google-map-react';

const AnyReactComponent = ({ text }) => <div>{text}</div>;

function Map(props) {
  const defaultProps = {
    center: {
      lat: 59.95,
      lng: 30.33
    },
    zoom: 11
  };

  return (
    // Important! Always set the container height explicitly
    <div className="google_map_main">
      <p
        className="locationTitle"
        style={{ padding: '2% 0 1% 9%', fontWeight: '600', fontSize: '32px', color: '#16161E' }}>
        Locations
      </p>
      <div style={{ height: '80vh', width: '100%', padding: '0 9%' }} className="location_div">
        <GoogleMapReact
          // key={"GOOGLE_API_KEY_REDACTED"}
          bootstrapURLKeys={{ key: 'GOOGLE_API_KEY_REDACTED' }}
          defaultCenter={defaultProps.center}
          defaultZoom={defaultProps.zoom}>
          <AnyReactComponent lat={59.955413} lng={30.337844} text="My Marker" />
        </GoogleMapReact>
      </div>
    </div>
  );
}

export default Map;
