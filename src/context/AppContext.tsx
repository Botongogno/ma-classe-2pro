
'use client'

import React, { createContext, useContext, useState, ReactNode } from 'react';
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

// --- INITIAL DATA ---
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
      address: 'Adresse à définir', // Vous pouvez l'améliorer plus tard
    };
    setSchools(prev => [...prev, newSchool]);
    setActiveSchoolId(newSchool.id); // Rend le nouvel établissement actif
    toast({
      title: "Établissement ajouté !",
      description: `L'établissement ${newSchool.name} a été créé et défini comme actif.`,
    });
    router.push('/schools');
  };

  const deleteSchool = (schoolId: string) => {
    const school = schools.find(s => s.id === schoolId);
    setSchools(prev => prev.filter(s => s.id !== schoolId));
    // Optionnel: supprimer aussi les classes associées
    setClasses(prev => prev.filter(c => c.schoolId !== schoolId));
    
    toast({
      title: "Établissement supprimé",
      description: `L'établissement ${school?.name} a été supprimé.`,
      variant: "destructive"
    });

    if (activeSchoolId === schoolId) {
      setActiveSchoolId(schools.length > 1 ? schools.filter(s => s.id !== schoolId)[0].id : null);
    }
  };
  
  const handleSetActiveSchoolId = (schoolId: string | null) => {
    setActiveSchoolId(schoolId);
    if(schoolId) {
      const school = schools.find(s => s.id === schoolId);
      toast({
          title: "Établissement actif modifié",
          description: `${school?.name} est maintenant l'établissement actif.`,
      })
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
