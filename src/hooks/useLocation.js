import { useEffect, useCallback } from 'react';

import Geolocation from 'react-native-geolocation-service';

import {
  PermissionsAndroid,
  Platform,
} from 'react-native';

import { useDispatch } from 'react-redux';

import {
  setCurrentLocation,
} from '../redux/slices/locationSlice';

const useLocation = () => {
  const dispatch = useDispatch();

  const requestLocationPermission = useCallback(async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      );

      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }

    return true;
  }, []);

  const getCurrentLocation = useCallback(async () => {
    const hasPermission = await requestLocationPermission();

    if (!hasPermission) {
      return;
    }

    Geolocation.getCurrentPosition(
      position => {
        const currentPosition = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };

        dispatch(setCurrentLocation(currentPosition));
      },

      error => {
        console.log(error);
      },

      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000,
      },
    );
  }, [requestLocationPermission, dispatch]);

  useEffect(() => {
    getCurrentLocation();
  }, [getCurrentLocation]);

  return {
    getCurrentLocation,
  };
};

export default useLocation;
