import firestore from '@react-native-firebase/firestore';

// Example Firestore service helper functions

// Add a new document to a collection (auto-generated id)
export const addDocument = async (collection, data) => {
  const ref = await firestore().collection(collection).add({
    ...data,
    createdAt: firestore.FieldValue.serverTimestamp(),
  });
  return ref.id;
};

// Set a document by id (create or overwrite)
export const setDocument = async (collection, id, data) => {
  await firestore().collection(collection).doc(id).set({
    ...data,
    updatedAt: firestore.FieldValue.serverTimestamp(),
  });
};

// Update specific fields of a document
export const updateDocument = async (collection, id, updates) => {
  await firestore().collection(collection).doc(id).update({
    ...updates,
    updatedAt: firestore.FieldValue.serverTimestamp(),
  });
};

// Get a single document
export const getDocument = async (collection, id) => {
  const snap = await firestore().collection(collection).doc(id).get();
  if (!snap.exists) return null;
  return { id: snap.id, ...snap.data() };
};

// Get all documents in a collection (simple)
export const getCollection = async (collection) => {
  const snap = await firestore().collection(collection).get();
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Query example: where + order
export const queryCollection = async (collection, field, op, value, orderByField = null) => {
  let q = firestore().collection(collection).where(field, op, value);
  if (orderByField) q = q.orderBy(orderByField, 'desc');
  const snap = await q.get();
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Delete a document
export const deleteDocument = async (collection, id) => {
  await firestore().collection(collection).doc(id).delete();
};

// Real-time listener example — returns unsubscribe function
export const onCollectionSnapshot = (collection, onUpdate, onError) => {
  const unsubscribe = firestore()
    .collection(collection)
    .onSnapshot(
      snapshot => {
        const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        onUpdate(docs);
      },
      error => {
        if (onError) onError(error);
      }
    );
  return unsubscribe;
};

// Notes:
// - These helpers use `@react-native-firebase/firestore` and require native setup.
// - Use `await` and proper error handling in production code.
