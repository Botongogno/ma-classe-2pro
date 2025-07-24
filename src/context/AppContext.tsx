
'use client'

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useToast } from "@/hooks/use-toast"

// --- TYPES ---
export interface School {
  id: string;
  name: string;
  type: string;
  address: string;
  students: number;
  classes: number;
  image: string;
  hint: string;
  orders: ('esg' | 'estp')[];
}

export interface Class {
    id: string;
    name: string;
    schoolId: string;
    students: number;
    type: 'ESG' | 'ESTP';
    cycle: string;
}

interface AppState {
  schools: School[];
  classes: Class[];
  activeSchoolId: string | null;
  addSchool: (school: Omit<School, 'id' | 'students' | 'classes' | 'image' | 'hint' | 'address'>) => void;
  deleteSchool: (schoolId: string) => void;
  setActiveSchoolId: (schoolId: string | null) => void;
  getSchoolById: (schoolId: string | null) => School | undefined;
}

// --- INITIAL DATA (used if localStorage is empty) ---
const initialSchools: School[] = [
  {
    id: 'lycee-bilingue-de-yaounde',
    name: 'Lycée Bilingue de Yaoundé',
    type: 'Lycée public',
    address: 'BP 10, Yaoundé, Cameroun',
    students: 2500,
    classes: 60,
    image: 'https://placehold.co/600x400',
    hint: 'school campus',
    orders: ['esg', 'estp']
  },
  {
    id: 'college-vogt',
    name: 'Collège Vogt',
    type: 'Collège privé catholique',
    address: 'BP 765, Yaoundé, Cameroun',
    students: 1800,
    classes: 50,
    image: 'https://placehold.co/600x400',
    hint: 'classic building',
    orders: ['esg']
  },
  {
    id: 'lycee-leclerc',
    name: 'Lycée Leclerc',
    type: 'Lycée public',
    address: 'BP 101, Yaoundé, Cameroun',
    students: 3000,
    classes: 70,
    image: 'https://placehold.co/600x400',
    hint: 'modern building',
    orders: ['esg']
  },
  {
    id: 'lycee-bilingue-de-mfou',
    name: 'Lycée Bilingue de Mfou',
    type: 'Lycée public',
    address: 'Mfou, Cameroun',
    students: 1500,
    classes: 40,
    image: 'https://placehold.co/600x400',
    hint: 'rural school',
    orders: ['esg', 'estp']
  },
  {
    id: 'lycee-de-mballa-2',
    name: 'Lycée de Mballa 2',
    type: 'Lycée public',
    address: 'Yaoundé, Cameroun',
    students: 1200,
    classes: 35,
    image: 'https://placehold.co/600x400',
    hint: 'urban school',
    orders: ['esg']
  },
  {
    id: 'cetic-de-ngoas',
    name: 'CETIC de Ngoas',
    type: 'Collège d\'Enseignement Technique',
    address: 'Yaoundé, Cameroun',
    students: 800,
    classes: 25,
    image: 'https://placehold.co/600x400',
    hint: 'technical school',
    orders: ['estp']
  },
];

const initialClasses: Class[] = [
  { id: 't-a4-lbm', name: 'Terminale A4 Espagnol', schoolId: 'lycee-bilingue-de-mfou', students: 45, type: 'ESG', cycle: '2nd Cycle' },
  { id: 'p-c-lm2', name: 'Première C', schoolId: 'lycee-de-mballa-2', students: 52, type: 'ESG', cycle: '2nd Cycle' },
  { id: 's-lm2', name: 'Seconde', schoolId: 'lycee-de-mballa-2', students: 78, type: 'ESG', cycle: '2nd Cycle' },
  { id: '3-esp-lbm', name: '3ème Espagnol', schoolId: 'lycee-bilingue-de-mfou', students: 55, type: 'ESG', cycle: '1er Cycle' },
  { id: '4-esf-cdn', name: '4ème Année ESF', schoolId: 'cetic-de-ngoas', students: 38, type: 'ESTP', cycle: '1er Cycle' },
  { id: 't-cg-cdn', name: 'Terminale CG', schoolId: 'cetic-de-ngoas', students: 32, type: 'ESTP', cycle: '2nd Cycle' },
];


// --- CONTEXT ---
const AppContext = createContext<AppState | undefined>(undefined);

// Helper function to get item from localStorage
const getInitialState = <T,>(key: string, initialValue: T): T => {
    if (typeof window === 'undefined') {
        return initialValue;
    }
    try {
        const item = window.localStorage.getItem(key);
        return item ? JSON.parse(item) : initialValue;
    } catch (error) {
        console.warn(`Error reading localStorage key “${key}”:`, error);
        return initialValue;
    }
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [schools, setSchools] = useState<School[]>(() => getInitialState('ma-classe-schools', initialSchools));
  const [classes, setClasses] = useState<Class[]>(() => getInitialState('ma-classe-classes', initialClasses));
  const [activeSchoolId, setActiveSchoolId] = useState<string | null>(() => getInitialState('ma-classe-activeSchoolId', initialSchools[0]?.id || null));
  const router = useRouter();
  const { toast } = useToast();
  
  // --- EFFECTS to sync state with localStorage ---
  useEffect(() => {
    try {
      window.localStorage.setItem('ma-classe-schools', JSON.stringify(schools));
    } catch (error) {
        console.warn(`Error setting localStorage key “ma-classe-schools”:`, error);
    }
  }, [schools]);

  useEffect(() => {
    try {
        window.localStorage.setItem('ma-classe-classes', JSON.stringify(classes));
    } catch (error) {
        console.warn(`Error setting localStorage key “ma-classe-classes”:`, error);
    }
  }, [classes]);

  useEffect(() => {
    try {
        if (activeSchoolId) {
            window.localStorage.setItem('ma-classe-activeSchoolId', JSON.stringify(activeSchoolId));
        } else {
            window.localStorage.removeItem('ma-classe-activeSchoolId');
        }
    } catch (error) {
        console.warn(`Error setting localStorage key “ma-classe-activeSchoolId”:`, error);
    }
  }, [activeSchoolId]);


  const addSchool = (schoolData: Omit<School, 'id' | 'students' | 'classes' | 'image' | 'hint' | 'address'>) => {
    const newSchool: School = {
      ...schoolData,
      id: schoolData.name.toLowerCase().replace(/\s+/g, '-'),
      students: 0,
      classes: 0,
      image: 'https://placehold.co/600x400',
      hint: 'new school',
      address: 'Adresse à définir',
    };
    setSchools(prev => [...prev, newSchool]);
    setActiveSchoolId(newSchool.id);
    toast({
      title: "Établissement ajouté !",
      description: `L'établissement ${newSchool.name} a été créé et défini comme actif.`,
    });
    router.push('/schools');
  };

  const deleteSchool = (schoolId: string) => {
    const schoolToDelete = schools.find(s => s.id === schoolId);
    if (!schoolToDelete) return;

    setSchools(prev => prev.filter(s => s.id !== schoolId));
    setClasses(prev => prev.filter(c => c.schoolId !== schoolId));
    
    toast({
      title: "Établissement supprimé",
      description: `L'établissement ${schoolToDelete.name} a été supprimé.`,
      variant: "destructive"
    });

    if (activeSchoolId === schoolId) {
      const remainingSchools = schools.filter(s => s.id !== schoolId);
      setActiveSchoolId(remainingSchools.length > 0 ? remainingSchools[0].id : null);
    }
  };
  
  const handleSetActiveSchoolId = (schoolId: string | null) => {
    setActiveSchoolId(schoolId);
    if(schoolId) {
      const school = schools.find(s => s.id === schoolId);
      if (school) {
        toast({
            title: "Établissement actif modifié",
            description: `${school.name} est maintenant l'établissement actif.`,
        })
      }
    }
  }

  const getSchoolById = (schoolId: string | null) => {
      if(!schoolId) return undefined;
      return schools.find(s => s.id === schoolId);
  }

  const value = {
    schools,
    classes,
    activeSchoolId,
    addSchool,
    deleteSchool,
    setActiveSchoolId: handleSetActiveSchoolId,
    getSchoolById,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
