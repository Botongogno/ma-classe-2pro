
import { app } from '@/lib/firebase';
import { Class } from '@/context/AppContext';
import { 
    getFirestore, 
    collection, 
    getDocs, 
    addDoc, 
    updateDoc, 
    deleteDoc, 
    doc,
    query,
    where,
    writeBatch
} from 'firebase/firestore';
import { deleteStudentsForClass } from './studentService';

const db = getFirestore(app);
const classesCollection = collection(db, 'classes');

type ClassDocument = Omit<Class, 'id'>;

export const getClassesForUser = async (userId: string): Promise<Class[]> => {
    // This is inefficient. A better data model would be to query by school IDs.
    // For now, we assume all schools are loaded on the client and we can filter there.
    // Let's change this to get all classes for a list of school IDs.
    return []; // Will be handled in AppContext for now
};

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
    // Also delete all students in this class
    await deleteStudentsForClass(classId);
    
    const classRef = doc(db, 'classes', classId);
    await deleteDoc(classRef);
};

export const deleteClassesForSchool = async (schoolId: string): Promise<void> => {
    const q = query(classesCollection, where('schoolId', '==', schoolId));
    const snapshot = await getDocs(q);

    if(snapshot.empty) return;
    
    const batch = writeBatch(db);
    snapshot.docs.forEach(doc => {
        // Also delete students for each class
        deleteStudentsForClass(doc.id);
        batch.delete(doc.ref);
    });

    await batch.commit();
}
