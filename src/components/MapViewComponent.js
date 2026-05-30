import React from 'react';

import MapView, {
  Marker,
} from 'react-native-maps';
import { StyleSheet } from 'react-native';

const MapViewComponent = ({
  location,
}) => {
  if (!location) {
    return null;
  }

  return (
    <MapView
      style={styles.map}
      showsUserLocation
      initialRegion={{
        latitude: location.latitude,
        longitude: location.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }}
    >
      <Marker
        coordinate={location}
        title="You are here"
      />
    </MapView>
  );
};

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
});

export default MapViewComponent;
