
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
    where
} from 'firebase/firestore';

const schoolsCollection = collection(db, 'schools');

// Type for school data stored in Firestore, including all necessary fields
type SchoolDocument = Omit<School, 'id' | 'image' | 'hint' | 'fullAddress'> & {
    userId: string;
};

// This is the payload for creating a new school document
type SchoolCreationPayload = Omit<School, 'id' | 'image' | 'hint' | 'fullAddress'>;


export const getSchoolsForUser = async (userId: string): Promise<School[]> => {
    const q = query(schoolsCollection, where("userId", "==", userId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => {
        const data = doc.data() as SchoolDocument;
        return {
            ...data,
            id: doc.id,
            image: `https://placehold.co/600x400?text=${encodeURIComponent(data.name)}`, // Generate placeholder on the fly
            hint: 'school building',
            fullAddress: `${data.arrondissement || ''}, ${data.department || ''}, ${data.region || ''}`,
        }
    });
};

export const addSchoolToFirestore = async (schoolData: SchoolCreationPayload, userId: string): Promise<string> => {
    const docToAdd: SchoolDocument = {
        ...schoolData,
        establishmentType: schoolData.type, // Map 'type' from form to 'establishmentType' if needed, or adjust form
        userId,
    };
    const docRef = await addDoc(schoolsCollection, docToAdd);
    return docRef.id;
};

export const updateSchoolInFirestore = async (schoolId: string, schoolData: Partial<Omit<School, 'id' | 'image' | 'hint' | 'fullAddress'>>): Promise<void> => {
    const schoolRef = doc(db, 'schools', schoolId);
    // Firestore cannot accept undefined values, so we filter them out
    const cleanData = Object.fromEntries(Object.entries(schoolData).filter(([_, v]) => v !== undefined));
    
    // Reconstruct fullAddress if location data is present
    const newFullAddress = `${cleanData.arrondissement || ''}, ${cleanData.department || ''}, ${cleanData.region || ''}`;
    
    await updateDoc(schoolRef, { ...cleanData, fullAddress: newFullAddress });
};

export const deleteSchoolFromFirestore = async (schoolId: string): Promise<void> => {
    const schoolRef = doc(db, 'schools', schoolId);
    await deleteDoc(schoolRef);
};

    