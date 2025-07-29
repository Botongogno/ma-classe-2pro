
import { app } from '@/lib/firebase';
import { Student } from '@/context/AppContext';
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
    writeBatch,
    QueryConstraint
} from 'firebase/firestore';

const db = getFirestore(app);
const studentsCollection = collection(db, 'students');

type StudentDocument = Omit<Student, 'id'>;

export const getStudentsForClass = async (classIds: string[]): Promise<Student[]> => {
    if (classIds.length === 0) return [];

    // Firestore 'in' query supports up to 30 elements. Chunk if necessary.
    const CHUNK_SIZE = 30;
    const chunks: string[][] = [];
    for (let i = 0; i < classIds.length; i += CHUNK_SIZE) {
        chunks.push(classIds.slice(i, i + CHUNK_SIZE));
    }

    const promises = chunks.map(chunk => {
        const q = query(studentsCollection, where("classId", "in", chunk));
        return getDocs(q);
    });

    const snapshots = await Promise.all(promises);
    const students: Student[] = [];
    snapshots.forEach(snapshot => {
        snapshot.docs.forEach(doc => {
            students.push({
                ...(doc.data() as StudentDocument),
                id: doc.id
            });
        });
    });

    return students;
};


export const addStudentToFirestore = async (studentData: Omit<Student, 'id'>): Promise<string> => {
    const docRef = await addDoc(studentsCollection, studentData);
    return docRef.id;
};

export const updateStudentInFirestore = async (studentId: string, studentData: Partial<Omit<Student, 'id' | 'classId'>>): Promise<void> => {
    const studentRef = doc(db, 'students', studentId);
    await updateDoc(studentRef, studentData);
};

export const deleteStudentFromFirestore = async (studentId: string): Promise<void> => {
    const studentRef = doc(db, 'students', studentId);
    await deleteDoc(studentRef);
};

export const deleteStudentsForClass = async (classId: string): Promise<void> => {
    const q = query(studentsCollection, where('classId', '==', classId));
    const snapshot = await getDocs(q);

    if(snapshot.empty) return;
    
    const batch = writeBatch(db);
    snapshot.docs.forEach(doc => {
        batch.delete(doc.ref);
    });

    await batch.commit();
}
