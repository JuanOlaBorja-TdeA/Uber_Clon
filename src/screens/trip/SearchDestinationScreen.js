import React from 'react';
import { View, StyleSheet } from 'react-native';

import { GooglePlacesAutocomplete } from
'react-native-google-places-autocomplete';

import { useDispatch } from 'react-redux';

import {
  setDestinationLocation,
} from '../../redux/slices/locationSlice';

import { GOOGLE_MAPS_API_KEY } from '@env';

const SearchDestinationScreen = ({
  navigation,
}) => {

  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      <GooglePlacesAutocomplete
        placeholder="Where to?"

        fetchDetails={true}

        onPress={(data, details) => {

          const destination = {
            description:
              data.description,

            latitude:
              details.geometry.location.lat,

            longitude:
              details.geometry.location.lng,
          };

          dispatch(
            setDestinationLocation(
              destination,
            ),
          );

          navigation.goBack();
        }}

        query={{
          key:
            GOOGLE_MAPS_API_KEY,

          language: 'es',
        }}

        styles={{
          textInput: {
            height: 50,
            borderRadius: 10,
            fontSize: 16,
          },
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#FFF',
  },
});

export default SearchDestinationScreen;
