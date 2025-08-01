
import { db } from '@/services/db';
import { School } from '@/context/AppContext';
import { 
    collection, 
    getDocs, 
    addDoc, 
    updateDoc, 
    deleteDoc, 
    doc,
    query,
    where,
    getDoc,
    Transaction
} from 'firebase/firestore';

const schoolsCollection = collection(db, 'schools');

type SchoolDocument = Omit<School, 'id' | 'image' | 'hint' | 'fullAddress'> & {
    userId: string;
};

export type SchoolCreationPayload = Omit<School, 'id' | 'image' | 'hint' | 'fullAddress'>;

export const getSchoolsForUser = async (userId: string): Promise<School[]> => {
    const q = query(schoolsCollection, where("userId", "==", userId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => {
        const data = doc.data() as SchoolDocument;
        const fullAddress = [data.arrondissement, data.department, data.region].filter(Boolean).join(', ');
        return {
            ...data,
            id: doc.id,
            image: `https://placehold.co/600x400?text=${encodeURIComponent(data.name)}`,
            hint: 'school building',
            fullAddress: fullAddress,
        } as School;
    });
};

export const addSchoolToFirestore = async (schoolData: SchoolCreationPayload, userId: string): Promise<string> => {
    const docToAdd: SchoolDocument = {
        ...schoolData,
        userId,
    };
    const docRef = await addDoc(schoolsCollection, docToAdd);
    return docRef.id;
};

export const updateSchoolInFirestore = async (schoolId: string, schoolData: Partial<SchoolCreationPayload>): Promise<void> => {
    const schoolRef = doc(db, 'schools', schoolId);
    
    const docSnap = await getDoc(schoolRef);
    if (!docSnap.exists()) {
        throw new Error("School document not found!");
    }
    const existingData = docSnap.data();

    const cleanData = Object.fromEntries(
      Object.entries(schoolData).filter(([_, v]) => v !== undefined)
    );
    
    await updateDoc(schoolRef, cleanData);
};

export const deleteSchoolFromFirestore = async (schoolId: string, transaction?: Transaction): Promise<void> => {
    const schoolRef = doc(db, 'schools', schoolId);
    if (transaction) {
        transaction.delete(schoolRef);
    } else {
        await deleteDoc(schoolRef);
    }
};
