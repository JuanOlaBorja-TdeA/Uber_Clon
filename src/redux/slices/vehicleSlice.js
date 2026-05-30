import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedVehicle: null,
};

const vehicleSlice = createSlice({
  name: 'vehicle',

  initialState,

  reducers: {
    setSelectedVehicle: (
      state,
      action,
    ) => {
      state.selectedVehicle =
        action.payload;
    },

    clearVehicle: state => {
      state.selectedVehicle = null;
    },
  },
});

export const {
  setSelectedVehicle,
  clearVehicle,
} = vehicleSlice.actions;

export default vehicleSlice.reducer;
