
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
    getDoc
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
    
    // Fetch existing document to safely merge data
    const docSnap = await getDoc(schoolRef);
    if (!docSnap.exists()) {
        throw new Error("School document not found!");
    }
    const existingData = docSnap.data();

    // Create a clean payload with only defined values from the update
    const cleanData = Object.fromEntries(
      Object.entries(schoolData).filter(([_, v]) => v !== undefined)
    );
    
    // Reconstruct fullAddress if location data is present in the update
    const newFullAddress = [
        cleanData.arrondissement || existingData?.arrondissement, 
        cleanData.department || existingData?.department, 
        cleanData.region || existingData?.region
    ].filter(Boolean).join(', ');
    
    await updateDoc(schoolRef, { ...cleanData, fullAddress: newFullAddress });
};

export const deleteSchoolFromFirestore = async (schoolId: string): Promise<void> => {
    const schoolRef = doc(db, 'schools', schoolId);
    await deleteDoc(schoolRef);
};
