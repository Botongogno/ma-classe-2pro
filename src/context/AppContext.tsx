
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
  addClass: (classData: Omit<Class, 'id' | 'students'>) => void;
  deleteSchool: (schoolId: string) => void;
  setActiveSchoolId: (schoolId: string | null) => void;
  getSchoolById: (schoolId: string | null) => School | undefined;
}

// --- INITIAL DATA (used as a fallback) ---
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
];

const initialClasses: Class[] = [
  { id: 't-a4-lby', name: 'Terminale A4 Espagnol', schoolId: 'lycee-bilingue-de-yaounde', students: 45, type: 'ESG', cycle: '2nd Cycle' },
  { id: 'p-c-cv', name: 'Première C', schoolId: 'college-vogt', students: 52, type: 'ESG', cycle: '2nd Cycle' },
  { id: 's-ll', name: 'Seconde', schoolId: 'lycee-leclerc', students: 78, type: 'ESG', cycle: '2nd Cycle' },
];


// --- CONTEXT ---
const AppContext = createContext<AppState | undefined>(undefined);


export function AppProvider({ children }: { children: ReactNode }) {
  const [schools, setSchools] = useState<School[]>(initialSchools);
  const [classes, setClasses] = useState<Class[]>(initialClasses);
  const [activeSchoolId, setActiveSchoolId] = useState<string | null>(initialSchools[0]?.id || null);
  const router = useRouter();
  const { toast } = useToast();
  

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
    // This logic will be replaced by Firestore write
    setSchools(prev => [...prev, newSchool]); 
    setActiveSchoolId(newSchool.id);
    toast({
      title: "Établissement ajouté !",
      description: `L'établissement ${newSchool.name} a été créé et défini comme actif.`,
    });
    router.push('/schools');
  };

  const addClass = (classData: Omit<Class, 'id' | 'students'>) => {
    const newClass: Class = {
        ...classData,
        id: `${classData.schoolId}-${classData.name.toLowerCase().replace(/\s+/g, '-')}`,
        students: 0,
    };
    setClasses(prev => [...prev, newClass]);
    setSchools(prev => prev.map(s => s.id === newClass.schoolId ? {...s, classes: s.classes + 1} : s));
    toast({
      title: "Classe créée avec succès !",
      description: `La classe ${newClass.name} a été ajoutée.`,
    });
    router.push('/classes');
  }

  const deleteSchool = (schoolId: string) => {
    const schoolToDelete = schools.find(s => s.id === schoolId);
    if (!schoolToDelete) return;

    // This logic will be replaced by Firestore delete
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
    addClass,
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
