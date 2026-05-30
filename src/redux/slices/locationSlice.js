import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentLocation: null,

  destinationLocation: null,

  originDescription: '',

  destinationDescription: '',
};

const locationSlice = createSlice({
  name: 'location',

  initialState,

  reducers: {
    setCurrentLocation: (
      state,
      action,
    ) => {
      state.currentLocation =
        action.payload;
    },

    setDestinationLocation: (
      state,
      action,
    ) => {
      state.destinationLocation =
        action.payload;
    },

    setDestinationDescription: (
      state,
      action,
    ) => {
      state.destinationDescription =
      action.payload;
    },

    clearLocations: state => {
      state.currentLocation = null;
      state.destinationLocation = null;
    },
  },
});

export const {
  setCurrentLocation,
  setDestinationLocation,
  setDestinationDescription,
  clearLocations,
} = locationSlice.actions;

export default locationSlice.reducer;
