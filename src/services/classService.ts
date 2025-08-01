
import { db } from '@/services/db';
import { Class } from '@/context/AppContext';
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
    Transaction
} from 'firebase/firestore';
import { deleteStudentsForClass } from './studentService';
import { deletePedagogicalDataForClass } from './pedagogicalService';

const classesCollection = collection(db, 'classes');

type ClassDocument = Omit<Class, 'id'>;

export const getClassesForSchool = async (schoolId: string): Promise<Class[]> => {
    const q = query(classesCollection, where("schoolId", "==", schoolId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
        ...(doc.data() as ClassDocument),
        id: doc.id
    }));
};

export const addClassToFirestore = async (classData: Omit<Class, 'id'>): Promise<string> => {
    const docRef = await addDoc(classesCollection, classData);
    return docRef.id;
};

export const updateClassInFirestore = async (classId: string, classData: Partial<Omit<Class, 'id' | 'schoolId'>>): Promise<void> => {
    const classRef = doc(db, 'classes', classId);
    await updateDoc(classRef, classData);
};

export const deleteClassFromFirestore = async (classId: string): Promise<void> => {
    // This now assumes that sub-collection deletions are handled separately or in a transaction
    // For simplicity, we keep the cascading delete logic here, but for transactions, it's better to pass the transaction object.
    await deleteStudentsForClass(classId);
    await deletePedagogicalDataForClass(classId);
    
    const classRef = doc(db, 'classes', classId);
    await deleteDoc(classRef);
};

export const deleteClassesForSchool = async (schoolId: string, transaction?: Transaction): Promise<void> => {
    const q = query(classesCollection, where('schoolId', '==', schoolId));
    const snapshot = await getDocs(q);

    if(snapshot.empty) return;
    
    // Create an array of promises for deleting students and pedagogical data
    const deletePromises = snapshot.docs.map(classDoc => Promise.all([
        deleteStudentsForClass(classDoc.id), // These don't need to be in the transaction if they have their own.
        deletePedagogicalDataForClass(classDoc.id)
    ]));
    
    // Wait for all sub-collection deletions to be prepared/completed
    await Promise.all(deletePromises);

    // Now delete the classes themselves
    snapshot.docs.forEach(doc => {
        if (transaction) {
            transaction.delete(doc.ref);
        } else {
            // Fallback to non-transactional delete if no transaction is provided
            deleteDoc(doc.ref);
        }
    });
}
