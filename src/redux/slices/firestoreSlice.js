import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as firestoreService from '../services/firestoreService';

export const fetchCollection = createAsyncThunk(
  'firestore/fetchCollection',
  async (collection) => {
    const docs = await firestoreService.getCollection(collection);
    return { collection, docs };
  }
);

export const addDocument = createAsyncThunk(
  'firestore/addDocument',
  async ({ collection, data }) => {
    const id = await firestoreService.addDocument(collection, data);
    return { collection, id, data };
  }
);

const initialState = {
  collections: {},
  status: 'idle',
  error: null,
};

const firestoreSlice = createSlice({
  name: 'firestore',
  initialState,
  reducers: {
    setCollection(state, action) {
      state.collections[action.payload.collection] = action.payload.docs;
    },
    clearCollection(state, action) {
      delete state.collections[action.payload];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCollection.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchCollection.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.collections[action.payload.collection] = action.payload.docs;
      })
      .addCase(fetchCollection.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(addDocument.fulfilled, (state, action) => {
        const { collection, id, data } = action.payload;
        const docs = state.collections[collection] || [];
        state.collections[collection] = [{ id, ...data }, ...docs];
      });
  },
});

export const { setCollection, clearCollection } = firestoreSlice.actions;

// Helper to start a real-time listener; returns unsubscribe function
export const startCollectionListener = (collection) => (dispatch) => {
  const unsubscribe = firestoreService.onCollectionSnapshot(
    collection,
    (docs) => dispatch(setCollection({ collection, docs })),
    (err) => console.warn('Firestore listener error', err)
  );
  return unsubscribe;
};

export default firestoreSlice.reducer;
