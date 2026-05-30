import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  tripsHistory: [],
};

const historySlice = createSlice({
  name: 'history',

  initialState,

  reducers: {
    addTripToHistory: (
      state,
      action,
    ) => {
      state.tripsHistory.unshift(
        action.payload,
      );
    },

    clearHistory: state => {
      state.tripsHistory = [];
    },
  },
});

export const {
  addTripToHistory,
  clearHistory,
} = historySlice.actions;

export default historySlice.reducer;
