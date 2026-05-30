// Small usage examples showing how to dispatch thunks and start listeners
// Import store or use within React components via hooks (useDispatch/useSelector)

import { store } from '../store';
import { fetchCollection, addDocument, startCollectionListener } from '../slices/firestoreSlice';

// Fetch all documents in 'rides'
export const loadRides = async () => {
  await store.dispatch(fetchCollection('rides'));
  const state = store.getState();
  return state.firestore.collections.rides || [];
};

// Add a ride example
export const createRide = async (rideData) => {
  const result = await store.dispatch(addDocument({ collection: 'rides', data: rideData }));
  return result.payload?.id;
};

// Start a real-time listener for 'rides'
export const startRidesListener = () => {
  const unsubscribe = store.dispatch(startCollectionListener('rides'));
  return unsubscribe;
};

// Note: In components prefer `useDispatch` and `useSelector` rather than importing the store directly.
