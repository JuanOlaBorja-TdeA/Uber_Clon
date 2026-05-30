import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  tripInfo: null,
  estimatedPrice: 0,
  estimatedDistance: '',
  estimatedDuration: '',
  loading: false,
};

const tripSlice = createSlice({
  name: 'trip',

  initialState,

  reducers: {
    setTripInfo: (
      state,
      action,
    ) => {
      state.tripInfo = action.payload;
    },

    setEstimatedPrice: (
      state,
      action,
    ) => {
      state.estimatedPrice =
        action.payload;
    },

    setEstimatedDistance: (
      state,
      action,
    ) => {
      state.estimatedDistance =
        action.payload;
    },

    setEstimatedDuration: (
      state,
      action,
    ) => {
      state.estimatedDuration =
        action.payload;
    },

    setTripLoading: (
      state,
      action,
    ) => {
      state.loading = action.payload;
    },

    clearTrip: state => {
      state.tripInfo = null;
      state.estimatedPrice = 0;
      state.estimatedDistance = '';
      state.estimatedDuration = '';
    },
  },
});

export const {
  setTripInfo,
  setEstimatedPrice,
  setEstimatedDistance,
  setEstimatedDuration,
  setTripLoading,
  clearTrip,
} = tripSlice.actions;

export default tripSlice.reducer;
