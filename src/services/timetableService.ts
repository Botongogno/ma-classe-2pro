
import { db } from '@/services/db';
import { TimetableEvent } from '@/context/AppContext';
import { 
    collection, 
    getDocs, 
    addDoc, 
    updateDoc, 
    deleteDoc, 
    doc,
    query,
    where,
    Transaction
} from 'firebase/firestore';

const eventsCollection = collection(db, 'events');

type EventDocument = Omit<TimetableEvent, 'id'>;

/**
 * Fetches all events for a given school ID.
 * @param schoolId - The ID of the school.
 * @returns A promise that resolves to an array of timetable events.
 */
export const getEventsForSchool = async (schoolId: string): Promise<TimetableEvent[]> => {
    const q = query(eventsCollection, where("schoolId", "==", schoolId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
        ...(doc.data() as EventDocument),
        id: doc.id
    }));
};

/**
 * Adds a new timetable event to Firestore.
 * @param eventData - The event data to save.
 * @returns The ID of the newly created event.
 */
export const addEventToFirestore = async (eventData: EventDocument): Promise<string> => {
    const docRef = await addDoc(eventsCollection, eventData);
    return docRef.id;
};

/**
 * Updates an existing timetable event in Firestore.
 * @param eventId - The ID of the event to update.
 * @param eventData - The data to update.
 */
export const updateEventInFirestore = async (eventId: string, eventData: Partial<EventDocument>): Promise<void> => {
    const eventRef = doc(db, 'events', eventId);
    await updateDoc(eventRef, eventData);
};

/**
 * Deletes a timetable event from Firestore.
 * @param eventId - The ID of the event to delete.
 */
export const deleteEventFromFirestore = async (eventId: string): Promise<void> => {
    const eventRef = doc(db, 'events', eventId);
    await deleteDoc(eventRef);
};

/**
 * Deletes all events associated with a specific school.
 * @param schoolId - The ID of the school whose events are to be deleted.
 * @param transaction - Optional Firestore transaction object.
 */
export const deleteEventsForSchool = async (schoolId: string, transaction?: Transaction): Promise<void> => {
    const q = query(eventsCollection, where('schoolId', '==', schoolId));
    const snapshot = await getDocs(q);

    if (snapshot.empty) return;

    snapshot.docs.forEach(doc => {
        if (transaction) {
            transaction.delete(doc.ref);
        } else {
            deleteDoc(doc.ref);
        }
    });
};
