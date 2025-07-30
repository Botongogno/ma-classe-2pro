import { db } from '@/services/db';
import { PedagogicalData } from '@/context/AppContext';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  setDoc,
  where,
  deleteDoc,
} from 'firebase/firestore';

const pedagogicalDataCollection = collection(db, 'pedagogicalData');

/**
 * Fetches pedagogical data for a given list of class IDs.
 * @param classIds - An array of class IDs.
 * @returns A promise that resolves to a PedagogicalData object.
 */
export const getPedagogicalDataForClasses = async (
  classIds: string[]
): Promise<PedagogicalData> => {
  if (classIds.length === 0) return {};

  const result: PedagogicalData = {};
  const chunks: string[][] = [];

  // Firestore 'in' query supports up to 30 elements.
  for (let i = 0; i < classIds.length; i += 30) {
    chunks.push(classIds.slice(i, i + 30));
  }

  for (const chunk of chunks) {
    const q = query(pedagogicalDataCollection, where('__name__', 'in', chunk));
    const snapshot = await getDocs(q);
    snapshot.forEach((doc) => {
      result[doc.id] = doc.data();
    });
  }

  return result;
};

/**
 * Updates the pedagogical data for a specific class.
 * @param classId - The ID of the class to update.
 * @param data - The full pedagogical data object for that class.
 */
export const updatePedagogicalDataInFirestore = async (
  classId: string,
  data: PedagogicalData[string]
): Promise<void> => {
  const docRef = doc(db, 'pedagogicalData', classId);
  await setDoc(docRef, data, { merge: true }); // Use set with merge to create or update
};

/**
 * Deletes the pedagogical data for a specific class.
 * @param classId - The ID of the class whose data is to be deleted.
 */
export const deletePedagogicalDataForClass = async (classId: string): Promise<void> => {
  const docRef = doc(db, 'pedagogicalData', classId);
  await deleteDoc(docRef);
};
