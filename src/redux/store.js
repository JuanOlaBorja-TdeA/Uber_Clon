import { configureStore } from '@reduxjs/toolkit';

import authReducer from './slices/authSlice';
import locationReducer from './slices/locationSlice';
import tripReducer from './slices/tripSlice';
import vehicleReducer from './slices/vehicleSlice';
import historyReducer from './slices/historySlice';
import firestoreReducer from './slices/firestoreSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    location: locationReducer,
    trip: tripReducer,
    vehicle: vehicleReducer,
    history: historyReducer,
    firestore: firestoreReducer,
  },
});
