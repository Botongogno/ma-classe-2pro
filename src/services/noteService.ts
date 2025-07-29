
import { db } from '@/services/db';
import { Note } from '@/context/AppContext';
import { 
    collection, 
    getDocs, 
    addDoc, 
    updateDoc, 
    deleteDoc, 
    doc,
    query,
    where,
    writeBatch,
    QueryDocumentSnapshot,
    DocumentData
} from 'firebase/firestore';

const notesCollection = collection(db, 'notes');

type NoteDocument = Omit<Note, 'id'>;

/**
 * Fetches all notes for a given array of student IDs.
 * @param studentIds - An array of student IDs.
 * @returns A promise that resolves to an array of notes.
 */
export const getNotesForStudents = async (studentIds: string[]): Promise<Note[]> => {
    if (studentIds.length === 0) return [];

    const notes: Note[] = [];
    const chunks: string[][] = [];

    // Firestore 'in' query supports up to 30 elements per query.
    for (let i = 0; i < studentIds.length; i += 30) {
        chunks.push(studentIds.slice(i, i + 30));
    }

    for (const chunk of chunks) {
        const q = query(notesCollection, where("studentId", "in", chunk));
        const snapshot = await getDocs(q);
        snapshot.forEach(doc => {
            notes.push({ ...(doc.data() as Note), id: doc.id });
        });
    }

    return notes;
};

/**
 * Saves a batch of notes to Firestore. It finds existing notes and updates them,
 * or creates new ones if they don't exist.
 * @param notesToSave - An array of Note objects to be saved.
 */
export const saveNotesToFirestore = async (notesToSave: Note[]): Promise<void> => {
    if (notesToSave.length === 0) return;

    const batch = writeBatch(db);
    
    for (const note of notesToSave) {
        // Query to find if a note for this specific context already exists.
        const q = query(notesCollection, 
            where("studentId", "==", note.studentId),
            where("epreuve", "==", note.epreuve),
            where("sequence", "==", note.sequence),
            where("trimestre", "==", note.trimestre)
        );

        const snapshot = await getDocs(q);

        if (snapshot.empty) {
            // Note doesn't exist, create a new one.
            const newDocRef = doc(notesCollection); // Automatically generate ID
            batch.set(newDocRef, note);
        } else {
            // Note exists, update it.
            const existingDocRef = snapshot.docs[0].ref;
            batch.update(existingDocRef, { cc: note.cc, ds: note.ds });
        }
    }

    await batch.commit();
};


/**
 * Deletes all notes for a given student ID.
 * @param studentId - The ID of the student whose notes are to be deleted.
 */
export const deleteNotesForStudent = async (studentId: string): Promise<void> => {
    const q = query(notesCollection, where('studentId', '==', studentId));
    const snapshot = await getDocs(q);

    if (snapshot.empty) return;

    const batch = writeBatch(db);
    snapshot.docs.forEach(doc => {
        batch.delete(doc.ref);
    });

    await batch.commit();
};

/**
 * Deletes all notes associated with a list of student IDs.
 * Used when deleting a class or school.
 * @param studentIds - Array of student IDs.
 */
export const deleteNotesForStudents = async (studentIds: string[]): Promise<void> => {
    if (studentIds.length === 0) return;

    // Firestore 'in' query supports up to 30 elements, so we chunk the requests.
    const chunks: string[][] = [];
    for (let i = 0; i < studentIds.length; i += 30) {
        chunks.push(studentIds.slice(i, i + 30));
    }

    for (const chunk of chunks) {
        const q = query(notesCollection, where('studentId', 'in', chunk));
        const snapshot = await getDocs(q);
        
        if (!snapshot.empty) {
            const batch = writeBatch(db);
            snapshot.docs.forEach(doc => batch.delete(doc.ref));
            await batch.commit();
        }
    }
};
