
import { app } from '@/lib/firebase';
import { getFirestore } from 'firebase/firestore';

export const db = getFirestore(app);
