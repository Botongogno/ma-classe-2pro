
import { app } from '@/lib/firebase';
import { School } from '@/context/AppContext';
import { 
    getFirestore, 
    collection, 
    getDocs, 
    addDoc, 
    updateDoc, 
    deleteDoc, 
    doc,
    query,
    where
} from 'firebase/firestore';

const db = getFirestore(app);
const schoolsCollection = collection(db, 'schools');

// Type for school data stored in Firestore, omitting client-side-only fields
type SchoolDocument = Omit<School, 'id' | 'image' | 'hint' | 'fullAddress' | 'region' | 'department' | 'arrondissement'> & {
    userId: string;
    address: string; // The physical address line
    region: string;
    department: string;
    arrondissement: string;
};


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
            fullAddress: `${data.arrondissement}, ${data.department}, ${data.region}`,
        }
    });
};

export const addSchoolToFirestore = async (schoolData: Omit<School, 'id' | 'image' | 'hint'>, userId: string): Promise<string> => {
    const { fullAddress, region, department, arrondissement, ...rest } = schoolData;
    const docToAdd: SchoolDocument = {
        ...rest,
        userId,
        region: region || '',
        department: department || '',
        arrondissement: arrondissement || '',
    };
    const docRef = await addDoc(schoolsCollection, docToAdd);
    return docRef.id;
};

export const updateSchoolInFirestore = async (schoolId: string, schoolData: Partial<Omit<School, 'id' | 'image' | 'hint'>>): Promise<void> => {
    const schoolRef = doc(db, 'schools', schoolId);
    // Firestore cannot accept undefined values, so we filter them out
    const cleanData = Object.fromEntries(Object.entries(schoolData).filter(([_, v]) => v !== undefined));
    await updateDoc(schoolRef, cleanData);
};

export const deleteSchoolFromFirestore = async (schoolId: string): Promise<void> => {
    const schoolRef = doc(db, 'schools', schoolId);
    await deleteDoc(schoolRef);
};
