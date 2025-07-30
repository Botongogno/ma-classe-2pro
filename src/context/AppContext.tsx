
'use client'

import React, { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useToast } from "@/hooks/use-toast"
import { useAuth } from './AuthContext';
import { addSchoolToFirestore, deleteSchoolFromFirestore, getSchoolsForUser, updateSchoolInFirestore } from '@/services/schoolService';
import { addClassToFirestore, deleteClassFromFirestore, deleteClassesForSchool, getClassesForSchool, updateClassInFirestore } from '@/services/classService';
import { addStudentToFirestore, deleteStudentFromFirestore, getStudentsForClass, updateStudentInFirestore, deleteStudentsForClass } from '@/services/studentService';
import { getNotesForStudents, saveNotesToFirestore, deleteNotesForStudent, deleteNotesForStudents } from '@/services/noteService';
import { addEventToFirestore, deleteEventFromFirestore, getEventsForSchool, updateEventInFirestore, deleteEventsForSchool } from '@/services/timetableService';
import { getPedagogicalDataForClasses, updatePedagogicalDataInFirestore, deletePedagogicalDataForClass } from '@/services/pedagogicalService';


// --- TYPES ---
export interface School {
  id: string;
  name: string;
  type: string;
  address: string;
  fullAddress?: string;
  phone?: string;
  whatsapp?: string;
  email?: string;
  nationalRanking?: string;
  image: string;
  hint: string;
  orders: ('esg' | 'estp')[];
  status?: string;
  otherDenomination?: string;
  regime?: string;
  region?: string;
  department?: string;
  arrondissement?: string;
}

export interface Class {
    id: string;
    name: string;
    schoolId: string;
    type: 'ESG' | 'ESTP';
    cycle: string;
}

export interface Student {
    id: string;
    name: string;
    classId: string;
    matricule?: string;
    dateOfBirth: string; // YYYY-MM-DD
    gender: 'male' | 'female';
    parentContact?: string;
}

export interface Note {
    studentId: string;
    epreuve: string;
    sequence: string; // e.g., 'sequence-1'
    trimestre: string; // e.g., 'trimestre-1'
    cc: number | null;
    ds: number | null;
}

export interface TimetableEvent {
    id: string;
    schoolId: string;
    classIds: string[];
    day: string; // Lundi, Mardi...
    startTime: string; // "08:00"
    endTime: string; // "10:00"
    label: string; // "Grammaire", "Mathématiques"
}

export interface PedagogicalCell {
  content: string;
  done: boolean;
}

export interface PedagogicalSheetData {
  competenceAttendue?: string;
  familleDeSituations?: string;
  cellData?: { [cellId: string]: PedagogicalCell };
}

export interface PedagogicalData {
  [classId: string]: {
    [sequenceNumber: string]: PedagogicalSheetData;
  };
}


type SchoolUpdatePayload = Partial<Omit<School, 'id' | 'image' | 'hint' >>;
type SchoolCreationPayload = Omit<School, 'id' | 'image' | 'hint' | 'fullAddress'>;


interface AppState {
  schools: School[];
  classes: Class[];
  students: Student[];
  notes: Note[];
  events: TimetableEvent[];
  pedagogicalData: PedagogicalData;
  activeSchoolId: string | null;
  addSchool: (school: SchoolCreationPayload) => void;
  updateSchool: (schoolId: string, data: SchoolUpdatePayload) => void;
  addClass: (classData: Omit<Class, 'id'>) => void;
  updateClass: (classId: string, data: Partial<Omit<Class, 'id' | 'schoolId'>>) => void;
  addStudent: (studentData: Omit<Student, 'id'>) => void;
  updateStudent: (studentId: string, studentData: Omit<Student, 'id'|'classId'>) => void;
  deleteSchool: (schoolId: string) => void;
  deleteClass: (classId: string) => void;
  deleteStudent: (studentId: string) => void;
  setActiveSchoolId: (schoolId: string | null) => void;
  getSchoolById: (schoolId: string | null) => School | undefined;
  getClassById: (classId: string | null) => Class | undefined;
  getSchoolStats: (schoolId: string) => { students: number; classes: number };
  getStudentCountForClass: (classId: string) => number;
  saveNotes: (notesToSave: Note[], silent?: boolean) => void;
  getNotesFor: (epreuve: string, sequence: string, trimestre: string) => Note[];
  calculateSequentialNote: (note: { cc: number | null, ds: number | null }) => number | null;
  getAppreciation: (average: number | null) => { text: string; color: string; };
  addEvent: (eventData: Omit<TimetableEvent, 'id' | 'schoolId'>) => Promise<boolean>;
  updateEvent: (eventId: string, eventData: Omit<TimetableEvent, 'id' | 'schoolId'>) => Promise<boolean>;
  deleteEvent: (eventId: string) => void;
  hasConflict: (eventToCheck: Omit<TimetableEvent, 'schoolId'| 'id'> & { id?: string | null }) => boolean;
  getPedagogicalData: (classId: string, sequenceNumber: number) => PedagogicalSheetData | undefined;
  updatePedagogicalData: (classId: string, sequenceNumber: number, data: Partial<PedagogicalSheetData>) => void;
  getPedagogicalCellData: (classId: string, sequenceNumber: number, cellId: string) => PedagogicalCell | undefined;
  updatePedagogicalCellContent: (classId: string, sequenceNumber: number, cellId: string, content: string) => void;
  updatePedagogicalCellStatus: (classId: string, sequenceNumber: number, cellId: string, done: boolean) => void;
}

// --- CONTEXT ---
const AppContext = createContext<AppState | undefined>(undefined);

// Helper to get initial state from localStorage
const getInitialState = <T,>(key: string, fallback: T): T => {
    if (typeof window === 'undefined') {
        return fallback;
    }
    try {
        const item = window.localStorage.getItem(key);
        return item ? JSON.parse(item) : fallback;
    } catch (error) {
        console.warn(`Error reading localStorage key “${key}”:`, error);
        return fallback;
    }
};

const timeToMinutes = (time: string): number => {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [schools, setSchools] = useState<School[]>([]);
  const [classes, setClasses] = useState<Class[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [events, setEvents] = useState<TimetableEvent[]>([]);
  const [pedagogicalData, setPedagogicalData] = useState<PedagogicalData>({});
  const [activeSchoolId, setActiveSchoolId] = useState<string | null>(() => getInitialState('maClasse2Pro_activeSchoolId', null));
  
  const { user } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  // Effect to fetch schools from Firestore when user is authenticated
  useEffect(() => {
    if (user) {
      getSchoolsForUser(user.uid).then(userSchools => {
        setSchools(userSchools);
        if (activeSchoolId === null && userSchools.length > 0) {
            setActiveSchoolId(userSchools[0].id);
        } else if (userSchools.length === 0) {
            setActiveSchoolId(null);
        }
      });
    } else {
      setSchools([]);
      setClasses([]);
      setStudents([]);
      setActiveSchoolId(null);
    }
  }, [user]);
  
   // Effect to fetch classes and events from Firestore when active school changes
  useEffect(() => {
    if (activeSchoolId) {
      getClassesForSchool(activeSchoolId).then(schoolClasses => {
        setClasses(schoolClasses);
      });
      getEventsForSchool(activeSchoolId).then(schoolEvents => {
        setEvents(schoolEvents);
      });
    } else {
      setClasses([]);
      setEvents([]);
    }
  }, [activeSchoolId]);
  
  // Fetch students, notes, and pedagogical data for all visible classes
  useEffect(() => {
    if (classes.length > 0) {
        const classIds = classes.map(c => c.id);
        
        getStudentsForClass(classIds).then(schoolStudents => {
            setStudents(schoolStudents);
            const studentIds = schoolStudents.map(s => s.id);
            if (studentIds.length > 0) {
                getNotesForStudents(studentIds).then(studentNotes => {
                    setNotes(studentNotes);
                });
            } else {
                setNotes([]);
            }
        });

        getPedagogicalDataForClasses(classIds).then(data => {
            setPedagogicalData(data);
        });

    } else {
        setStudents([]);
        setNotes([]);
        setPedagogicalData({});
    }
  }, [classes]);


  // Effect to save activeSchoolId to localStorage
  useEffect(() => {
    try {
        if (activeSchoolId) {
            window.localStorage.setItem('maClasse2Pro_activeSchoolId', JSON.stringify(activeSchoolId));
        } else {
             window.localStorage.removeItem('maClasse2Pro_activeSchoolId');
        }
    } catch (error) {
        console.warn(`Error writing to localStorage:`, error);
    }
  }, [activeSchoolId]);
  

  const addSchool = async (schoolData: SchoolCreationPayload) => {
    if (!user) {
        toast({ variant: 'destructive', title: 'Erreur', description: 'Vous devez être connecté pour ajouter un établissement.' });
        return;
    }
    try {
        const newSchoolId = await addSchoolToFirestore(schoolData, user.uid);
        const newSchool: School = {
            id: newSchoolId,
            name: schoolData.name,
            type: schoolData.establishmentType,
            address: schoolData.address,
            phone: schoolData.phone,
            whatsapp: schoolData.whatsapp,
            email: schoolData.email,
            nationalRanking: schoolData.nationalRanking,
            status: schoolData.status,
            otherDenomination: schoolData.otherDenomination,
            regime: schoolData.regime,
            region: schoolData.region,
            department: schoolData.department,
            arrondissement: schoolData.arrondissement,
            orders: schoolData.orders,
            image: `https://placehold.co/600x400?text=${encodeURIComponent(schoolData.name)}`,
            hint: 'school building',
            fullAddress: `${schoolData.arrondissement}, ${schoolData.department}, ${schoolData.region}`,
        };
        setSchools(prev => [...prev, newSchool]);
        setActiveSchoolId(newSchool.id);
        toast({ title: 'Établissement ajouté !', description: `L'établissement ${newSchool.name} a été créé.` });
        router.push('/schools');
    } catch (error) {
        console.error("Error adding school:", error);
        toast({ variant: 'destructive', title: 'Erreur', description: 'Impossible d\'ajouter l\'établissement.' });
    }
  };

  const updateSchool = async (schoolId: string, data: SchoolUpdatePayload) => {
    try {
        await updateSchoolInFirestore(schoolId, data);
        const fullAddress = `${data.arrondissement}, ${data.department}, ${data.region}`;
        const dataToUpdate = { ...data, fullAddress };
        setSchools(prev => prev.map(s => s.id === schoolId ? { ...s, ...dataToUpdate } : s));
        toast({ title: 'Établissement mis à jour !', description: 'Les informations ont été modifiées.' });
        router.push('/schools');
    } catch (error) {
        console.error("Error updating school:", error);
        toast({ variant: 'destructive', title: 'Erreur', description: 'Impossible de mettre à jour l\'établissement.' });
    }
  }

  const addClass = async (classData: Omit<Class, 'id'>) => {
    try {
      const newClassId = await addClassToFirestore(classData);
      const newClass: Class = {
          ...classData,
          id: newClassId,
      };
      setClasses(prev => [...prev, newClass]);
      toast({
        title: "Classe créée avec succès !",
        description: `La classe ${newClass.name} a été ajoutée.`,
      });
      router.push('/classes');
    } catch (error) {
      console.error("Error adding class:", error);
      toast({ variant: 'destructive', title: 'Erreur', description: 'Impossible d\'ajouter la classe.' });
    }
  }

  const updateClass = async (classId: string, data: Partial<Omit<Class, 'id' | 'schoolId'>>) => {
    try {
      await updateClassInFirestore(classId, data);
      setClasses(prev => prev.map(c => c.id === classId ? { ...c, ...data } : c));
      toast({
        title: "Classe mise à jour !",
        description: `La classe ${data.name} a été modifiée.`,
      });
      router.push('/classes');
    } catch (error) {
      console.error("Error updating class:", error);
      toast({ variant: 'destructive', title: 'Erreur', description: 'Impossible de mettre à jour la classe.' });
    }
  }

  const addStudent = async (studentData: Omit<Student, 'id'>) => {
    try {
        const newStudentId = await addStudentToFirestore(studentData);
        const newStudent: Student = {
            ...studentData,
            id: newStudentId,
        };
        setStudents(prev => [...prev, newStudent]);
        toast({
            title: "Élève ajouté",
            description: `${newStudent.name} a été ajouté à la classe.`,
        });
    } catch (error) {
        console.error("Error adding student:", error);
        toast({ variant: 'destructive', title: 'Erreur', description: 'Impossible d\'ajouter l\'élève.' });
    }
  }
  
  const updateStudent = async (studentId: string, studentData: Omit<Student, 'id' | 'classId'>) => {
    try {
        await updateStudentInFirestore(studentId, studentData);
        setStudents(prev => prev.map(s => s.id === studentId ? { ...s, ...studentData } : s));
        toast({
          title: "Élève mis à jour",
          description: `Les informations de ${studentData.name} ont été mises à jour.`,
        });
    } catch (error) {
        console.error("Error updating student:", error);
        toast({ variant: 'destructive', title: 'Erreur', description: 'Impossible de mettre à jour l\'élève.' });
    }
  };

  const deleteSchool = async (schoolId: string) => {
    const schoolToDelete = schools.find(s => s.id === schoolId);
    if (!schoolToDelete) return;

    try {
        await deleteEventsForSchool(schoolId);
        await deleteClassesForSchool(schoolId); // This also deletes students, notes, and pedagogical data
        await deleteSchoolFromFirestore(schoolId);
        
        setSchools(prev => prev.filter(s => s.id !== schoolId));

        toast({
          title: "Établissement supprimé",
          description: `L'établissement ${schoolToDelete.name} et toutes ses données ont été supprimés.`,
          variant: "destructive"
        });

        if (activeSchoolId === schoolId) {
          const remainingSchools = schools.filter(s => s.id !== schoolId);
          const newActiveId = remainingSchools.length > 0 ? remainingSchools[0].id : null;
          setActiveSchoolId(newActiveId);
        }
    } catch (error) {
        console.error("Error deleting school:", error);
        toast({ variant: 'destructive', title: 'Erreur', description: 'Impossible de supprimer l\'établissement.' });
    }
  };

  const deleteClass = async (classId: string) => {
    const classToDelete = classes.find(c => c.id === classId);
    if (!classToDelete) return;

    try {
      await deleteClassFromFirestore(classId); // This handles student, note, and pedagogical data deletion
      setClasses(prev => prev.filter(c => c.id !== classId));
      
      // Also remove events associated with this class
      setEvents(prev => prev.map(e => ({...e, classIds: e.classIds.filter(id => id !== classId)})).filter(e => e.classIds.length > 0));

      toast({
          title: "Classe supprimée",
          description: `La classe ${classToDelete.name} et toutes ses données ont été supprimées.`,
          variant: "destructive"
      });
    } catch (error) {
      console.error("Error deleting class:", error);
      toast({ variant: 'destructive', title: 'Erreur', description: 'Impossible de supprimer la classe.' });
    }
  }

  const deleteStudent = async (studentId: string) => {
      const studentToDelete = students.find(s => s.id === studentId);
      if (!studentToDelete) return;
      try {
        await deleteStudentFromFirestore(studentId); // This also deletes notes
        setStudents(prev => prev.filter(s => s.id !== studentId));
        toast({
            title: "Élève supprimé",
            description: `L'élève ${studentToDelete.name} a été retiré.`,
            variant: "destructive"
        });
      } catch (error) {
          console.error("Error deleting student:", error);
          toast({ variant: 'destructive', title: 'Erreur', description: 'Impossible de supprimer l\'élève.' });
      }
  }
  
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

  const getClassById = (classId: string | null) => {
      if(!classId) return undefined;
      return classes.find(c => c.id === classId);
  }
  
  const getStudentCountForClass = (classId: string) => {
    return students.filter(s => s.classId === classId).length;
  }

  const getSchoolStats = (schoolId: string) => {
    const schoolClasses = classes.filter(c => c.schoolId === schoolId);
    const totalStudents = students.filter(s => schoolClasses.some(c => c.id === s.classId)).length;
    return {
      classes: schoolClasses.length,
      students: totalStudents,
    }
  }

  const saveNotes = async (notesToSave: Note[], silent = false) => {
    try {
        await saveNotesToFirestore(notesToSave);

        // Update local state for immediate UI feedback
        setNotes(prevNotes => {
            const updatedNotes = [...prevNotes];
            notesToSave.forEach(noteToSave => {
                const index = updatedNotes.findIndex(n => 
                    n.studentId === noteToSave.studentId &&
                    n.epreuve === noteToSave.epreuve &&
                    n.sequence === noteToSave.sequence &&
                    n.trimestre === noteToSave.trimestre
                );
                if (index !== -1) {
                    updatedNotes[index] = noteToSave;
                } else {
                    updatedNotes.push(noteToSave);
                }
            });
            return updatedNotes;
        });

        if (!silent) {
            toast({
                title: "Notes enregistrées !",
                description: "Les notes ont été sauvegardées avec succès.",
            });
        }
    } catch (error) {
        console.error("Error saving notes:", error);
        if (!silent) {
            toast({
                variant: 'destructive',
                title: 'Erreur de sauvegarde',
                description: 'Impossible d\'enregistrer les notes.',
            });
        }
    }
  };

  const getNotesFor = (epreuve: string, sequence: string, trimestre: string): Note[] => {
    return notes.filter(n => n.epreuve === epreuve && n.sequence === sequence && n.trimestre === trimestre);
  }

  const calculateFlexibleSequentialNote = useCallback((note: { cc: number | null, ds: number | null }): number | null => {
    const { cc, ds } = note;
    const ccExists = cc !== null && cc !== undefined;
    const dsExists = ds !== null && ds !== undefined;

    if (ccExists && dsExists) {
      return (cc * 0.30) + (ds * 0.70);
    }
    if (ccExists && !dsExists) {
      return cc;
    }
    if (!ccExists && dsExists) {
      return ds;
    }
    return null;
  }, []);

  const getAppreciation = useCallback((average: number | null) => {
    if (average === null) return { text: '', color: '' };
    if (average >= 16) return { text: 'CTBA', color: 'bg-green-600' };
    if (average >= 14) return { text: 'CBA', color: 'bg-blue-500' };
    if (average >= 12) return { text: 'CA', color: 'bg-teal-500' };
    if (average >= 10) return { text: 'CAM', color: 'bg-yellow-500 text-black' };
    return { text: 'CNM', color: 'bg-red-600' };
  }, []);

  const hasConflict = (eventToCheck: Omit<TimetableEvent, 'schoolId'| 'id'> & { id?: string | null }): boolean => {
    if (!activeSchoolId) return false;
    const newStart = timeToMinutes(eventToCheck.startTime);
    const newEnd = timeToMinutes(eventToCheck.endTime);
  
    // Get events for the current school, excluding the one being edited.
    const otherEvents = events.filter(e => e.schoolId === activeSchoolId && e.id !== eventToCheck.id);
  
    for (const existingEvent of otherEvents) {
      if (existingEvent.day !== eventToCheck.day) continue;
  
      const existingStart = timeToMinutes(existingEvent.startTime);
      const existingEnd = timeToMinutes(existingEvent.endTime);
  
      // Check for overlap, but only if they don't share any classes
      const sharesClass = eventToCheck.classIds.some(id => existingEvent.classIds.includes(id));

      if (newStart < existingEnd && newEnd > existingStart) {
        // If they share a class, it's a conflict
        if (sharesClass) return true;
        // If they don't share a class, it is a potential conflict for the teacher
        // The current implementation assumes one teacher, so any overlap is a conflict.
        return true; 
      }
    }
    return false;
  };

  const addEvent = async (eventData: Omit<TimetableEvent, 'id' | 'schoolId'>): Promise<boolean> => {
    if (!activeSchoolId) return false;

    if (hasConflict({ ...eventData, id: null })) {
        toast({
            variant: 'destructive',
            title: 'Conflit d\'horaire détecté',
            description: 'Un autre cours est déjà programmé sur ce créneau pour vous. Veuillez choisir un autre horaire.',
        });
        return false;
    }

    try {
        const fullEventData = { ...eventData, schoolId: activeSchoolId };
        const newEventId = await addEventToFirestore(fullEventData);
        const newEvent = { ...fullEventData, id: newEventId };
        setEvents(prev => [...prev, newEvent]);
        toast({
            title: "Cours ajouté",
            description: `Le cours "${newEvent.label}" a été ajouté à l'emploi du temps.`,
        });
        return true;
    } catch (error) {
        console.error("Error adding event:", error);
        toast({ variant: 'destructive', title: 'Erreur', description: "Impossible d'ajouter le cours." });
        return false;
    }
  }

  const updateEvent = async (eventId: string, eventData: Omit<TimetableEvent, 'id' | 'schoolId'>): Promise<boolean> => {
    if (!activeSchoolId) return false;

    if (hasConflict({ ...eventData, id: eventId })) {
        toast({
            variant: 'destructive',
            title: 'Conflit d\'horaire détecté',
            description: 'Un autre cours est déjà programmé sur ce créneau pour vous. Veuillez choisir un autre horaire.',
        });
        return false;
    }

    try {
        const dataToUpdate = { ...eventData, schoolId: activeSchoolId };
        await updateEventInFirestore(eventId, eventData);
        setEvents(prev => prev.map(e => e.id === eventId ? { ...e, ...dataToUpdate } : e));
        toast({
            title: "Cours mis à jour",
            description: `Le cours a été modifié.`,
        });
        return true;
    } catch (error) {
        console.error("Error updating event:", error);
        toast({ variant: 'destructive', title: 'Erreur', description: "Impossible de mettre à jour le cours." });
        return false;
    }
  }

  const deleteEvent = async (eventId: string) => {
      try {
        await deleteEventFromFirestore(eventId);
        setEvents(prev => prev.filter(e => e.id !== eventId));
        toast({
          title: "Cours supprimé",
          description: "Le cours a été retiré de l'emploi du temps.",
          variant: "destructive"
        });
      } catch (error) {
          console.error("Error deleting event:", error);
          toast({ variant: 'destructive', title: 'Erreur', description: "Impossible de supprimer le cours." });
      }
  }

  const getPedagogicalData = (classId: string, sequenceNumber: number) => {
    return pedagogicalData[classId]?.[`sequence-${sequenceNumber}`];
  };

  const updatePedagogicalData = async (classId: string, sequenceNumber: number, data: Partial<PedagogicalSheetData>) => {
    const seqKey = `sequence-${sequenceNumber}`;
    const updatedSheetData = { ...(pedagogicalData[classId]?.[seqKey] || {}), ...data };
    const newPedagogicalDataForClass = {
        ...(pedagogicalData[classId] || {}),
        [seqKey]: updatedSheetData,
    };
    
    try {
        await updatePedagogicalDataInFirestore(classId, newPedagogicalDataForClass);
        setPedagogicalData(prev => ({
            ...prev,
            [classId]: newPedagogicalDataForClass,
        }));
        toast({
            title: "Projet pédagogique mis à jour",
            description: "Les informations ont été enregistrées en ligne.",
        });
    } catch (error) {
        console.error("Error updating pedagogical data:", error);
        toast({ variant: 'destructive', title: 'Erreur', description: "Impossible de sauvegarder les données pédagogiques." });
    }
  };
  
  const getPedagogicalCellData = (classId: string, sequenceNumber: number, cellId: string): PedagogicalCell | undefined => {
    return pedagogicalData[classId]?.[`sequence-${sequenceNumber}`]?.cellData?.[cellId];
  }

  const updatePedagogicalCellContent = (classId: string, sequenceNumber: number, cellId: string, content: string) => {
    const seqKey = `sequence-${sequenceNumber}`;
    const currentSheetData = pedagogicalData[classId]?.[seqKey] || {};
    const currentCellData = currentSheetData.cellData || {};
    const currentCell = currentCellData[cellId] || { content: '', done: false };
    
    const newCellData = { ...currentCellData, [cellId]: { ...currentCell, content } };
    const newSheetData = { ...currentSheetData, cellData: newCellData };
    
    updatePedagogicalData(classId, sequenceNumber, newSheetData);
  }

  const updatePedagogicalCellStatus = (classId: string, sequenceNumber: number, cellId: string, done: boolean) => {
     const seqKey = `sequence-${sequenceNumber}`;
     const currentSheetData = pedagogicalData[classId]?.[seqKey] || {};
     const currentCellData = currentSheetData.cellData || {};
     if (!currentCellData[cellId]?.content) return; // Don't update status for empty cells

     const currentCell = currentCellData[cellId];
     const newCellData = { ...currentCellData, [cellId]: { ...currentCell, done } };
     const newSheetData = { ...currentSheetData, cellData: newCellData };

     updatePedagogicalData(classId, sequenceNumber, newSheetData);
  }


  const value = {
    schools,
    classes,
    students,
    notes,
    events,
    pedagogicalData,
    activeSchoolId,
    addSchool,
    updateSchool,
    addClass,
    updateClass,
    addStudent,
    updateStudent,
    deleteSchool,
    deleteClass,
    deleteStudent,
    setActiveSchoolId: handleSetActiveSchoolId,
    getSchoolById,
    getClassById,
    getSchoolStats,
    getStudentCountForClass,
    saveNotes,
    getNotesFor,
    calculateSequentialNote: calculateFlexibleSequentialNote,
    getAppreciation,
    addEvent,
    updateEvent,
    deleteEvent,
    hasConflict,
    getPedagogicalData,
    updatePedagogicalData,
    getPedagogicalCellData,
    updatePedagogicalCellContent,
    updatePedagogicalCellStatus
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

    