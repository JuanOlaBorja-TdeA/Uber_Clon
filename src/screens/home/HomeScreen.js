import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { useSelector } from 'react-redux';

import useLocation from '../../hooks/useLocation';

import MapViewComponent from '../../components/MapViewComponent';

const HomeScreen = ({ navigation }) => {
  useLocation();

  const location = useSelector(
    state => state.location.currentLocation,
  );

  if (!location) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading Map...</Text>
      </View>
    );
  }

  return (
    <>
      <TouchableOpacity
        onPress={() => navigation.navigate('SearchDestination')}
      >
        <Text>¿A dónde vas?</Text>
      </TouchableOpacity>
      <View style={styles.container}>
        <MapViewComponent location={location} />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default HomeScreen;
