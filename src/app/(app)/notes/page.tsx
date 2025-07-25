
'use client'

import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react'
import PageHeader from '@/components/page-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from '@/components/ui/badge'
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { useAppContext } from '@/context/AppContext'
import { Student, Note } from '@/context/AppContext'
import Link from 'next/link'
import { Info, Save, CheckCircle, Loader2 } from 'lucide-react'

const epreuvesByOrderAndCycle = {
    'ESG-1er Cycle (ESG)': ['Correction Orthographique/Dictée', 'Étude de Texte', 'Expression Écrite', 'Expression Orale'],
    'ESG-2nd Cycle (ESG)': ['Langue Française', 'Littérature'],
    'ESTP-1er Cycle (ESTP)': ['Correction Orthographique/Dictée', 'Français'],
    'ESTP-2nd Cycle (ESTP)': ['Français'],
}

type StudentWithNotes = Student & {
  cc: number | null;
  ds: number | null;
};

type EvaluationMode = 'complete' | 'cc_only' | 'ds_only';
type SaveStatus = 'idle' | 'unsaved' | 'saving' | 'saved';


export default function NotesPage() {
  const { classes, students: allStudents, activeSchoolId, saveNotes, getNotesFor } = useAppContext();
  const schoolClasses = useMemo(() => classes.filter(c => c.schoolId === activeSchoolId), [classes, activeSchoolId]);
  
  const [selectedClassId, setSelectedClassId] = useState<string | undefined>(schoolClasses[0]?.id);
  const [studentsWithNotes, setStudentsWithNotes] = useState<StudentWithNotes[]>([])
  const [evaluationMode, setEvaluationMode] = useState<EvaluationMode>('complete')
  const [selectedEpreuve, setSelectedEpreuve] = useState('')
  const [selectedSequence, setSelectedSequence] = useState('sequence-1');
  const [selectedTrimestre, setSelectedTrimestre] = useState('trimestre-1');

  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);


  const selectedClass = useMemo(() => classes.find(c => c.id === selectedClassId), [selectedClassId, classes]);
  
  const availableEpreuves = useMemo(() => {
    if (!selectedClass) return [];
    const key = `${selectedClass.type}-${selectedClass.cycle}`;
    const cleanedKey = key.replace(/\s+/g, '-');
    
    // A bit of fuzzy matching for keys
    const foundKey = Object.keys(epreuvesByOrderAndCycle).find(k => k.replace(/\s+/g, '-').includes(cleanedKey));
    
    return foundKey ? epreuvesByOrderAndCycle[foundKey as keyof typeof epreuvesByOrderAndCycle] : [];
  }, [selectedClass])

  // Function to save notes
  const handleSaveNotes = useCallback(() => {
    if (saveStatus !== 'unsaved') return;

    setSaveStatus('saving');
    const notesToSave: Note[] = studentsWithNotes.map(s => ({
        studentId: s.id,
        epreuve: selectedEpreuve,
        sequence: selectedSequence,
        trimestre: selectedTrimestre,
        cc: s.cc,
        ds: s.ds,
    }));
    saveNotes(notesToSave, true); // silent save
    
    setTimeout(() => {
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 1000);
  }, [studentsWithNotes, selectedEpreuve, selectedSequence, selectedTrimestre, saveNotes, saveStatus]);


  // Load students for the selected class and populate with existing notes
  useEffect(() => {
    // Before changing context, save any pending changes
    if(saveStatus === 'unsaved') {
        handleSaveNotes();
    }

    if (!selectedClassId || !selectedEpreuve || !selectedSequence || !selectedTrimestre) {
        setStudentsWithNotes([]);
        return;
    }
    
    const classStudents = allStudents
        .filter(s => s.classId === selectedClassId)
        .sort((a, b) => a.name.localeCompare(b.name));

    const existingNotes = getNotesFor(selectedEpreuve, selectedSequence, selectedTrimestre);

    const populatedStudents = classStudents.map(student => {
        const note = existingNotes.find(n => n.studentId === student.id);
        return {
            ...student,
            cc: note?.cc ?? null,
            ds: note?.ds ?? null,
        };
    });
    setStudentsWithNotes(populatedStudents);
    setSaveStatus('idle'); // Reset status after loading new data
  }, [selectedClassId, allStudents, selectedEpreuve, selectedSequence, selectedTrimestre, getNotesFor]);


  // Effect to reset selected class when active school changes
  useEffect(() => {
    const newSchoolClasses = classes.filter(c => c.schoolId === activeSchoolId);
    if (newSchoolClasses.length > 0) {
      setSelectedClassId(newSchoolClasses[0]?.id);
    } else {
      setSelectedClassId(undefined);
    }
  }, [activeSchoolId, classes]);


  const handleNoteChange = (studentId: string, type: 'cc' | 'ds', value: string) => {
    const note = value === '' ? null : parseFloat(value);
    if (note !== null && (isNaN(note) || note < 0 || note > 20)) {
        return;
    }

    setStudentsWithNotes(prevStudents =>
      prevStudents.map(student =>
        student.id === studentId ? { ...student, [type]: note } : student
      )
    );
    setSaveStatus('unsaved');
  }

  // Debounced autosave effect
  useEffect(() => {
    if (saveStatus === 'unsaved') {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
      debounceTimer.current = setTimeout(() => {
        handleSaveNotes();
      }, 1500); // Autosave after 1.5 seconds of inactivity
    }
    // Cleanup timer on component unmount
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, [studentsWithNotes, saveStatus, handleSaveNotes]);


  const calculateSequentialNote = (student: StudentWithNotes): number | null => {
    const { cc, ds } = student;
    const ccExists = cc !== null;
    const dsExists = ds !== null;

    switch (evaluationMode) {
      case 'cc_only':
        return cc;
      case 'ds_only':
        return ds;
      case 'complete':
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
      default:
        return null;
    }
  };
  
  const getAppreciation = (average: number | null) => {
    if (average === null) return { text: '', color: '' };
    if (average >= 16) return { text: 'CTBA', color: 'bg-green-600' };
    if (average >= 14) return { text: 'CBA', color: 'bg-blue-500' };
    if (average >= 12) return { text: 'CA', color: 'bg-teal-500' };
    if (average >= 10) return { text: 'CAM', color: 'bg-yellow-500 text-black' };
    return { text: 'CNM', color: 'bg-red-600' };
  }
  
  const studentData = useMemo(() => {
    const studentsWithCalculatedNotes = studentsWithNotes.map(student => ({
      ...student,
      sequentialNote: calculateSequentialNote(student),
    }));

    // Create a temporary array for sorting to get ranks
    const sortedForRank = [...studentsWithCalculatedNotes]
      .filter(s => s.sequentialNote !== null)
      .sort((a, b) => (b.sequentialNote ?? -1) - (a.sequentialNote ?? -1));

    return studentsWithNotes.map(student => {
      const studentWithNote = studentsWithCalculatedNotes.find(s => s.id === student.id)!;
      let rank: number | string = '-';
      if (studentWithNote.sequentialNote !== null) {
        const rankIndex = sortedForRank.findIndex(s => s.id === student.id);
        if (rankIndex !== -1) {
          if (rankIndex > 0 && sortedForRank[rankIndex].sequentialNote === sortedForRank[rankIndex - 1].sequentialNote) {
              const firstWithSameNote = sortedForRank.find(s => s.sequentialNote === studentWithNote.sequentialNote)!;
              rank = sortedForRank.findIndex(s => s.id === firstWithSameNote.id) + 1;
          } else {
              rank = rankIndex + 1;
          }
        }
      }
      
      const appreciation = getAppreciation(studentWithNote.sequentialNote);
      return { ...student, rank, appreciation, sequentialNote: studentWithNote.sequentialNote };
    });
  }, [studentsWithNotes, evaluationMode]);
  
  const pageTitle = `Saisie des notes ${selectedEpreuve ? `- ${selectedEpreuve}` : ''}`;
  
  const SaveStatusIndicator = () => {
    switch (saveStatus) {
      case 'unsaved':
        return <div className="flex items-center text-yellow-600"><Save className="mr-2 h-4 w-4" />Modifications non enregistrées</div>;
      case 'saving':
        return <div className="flex items-center text-blue-600"><Loader2 className="mr-2 h-4 w-4 animate-spin" />Sauvegarde...</div>;
      case 'saved':
        return <div className="flex items-center text-green-600"><CheckCircle className="mr-2 h-4 w-4" />Enregistré</div>;
      default:
        return <div className="h-6"></div>; // Placeholder to prevent layout shift
    }
  };

  if (!activeSchoolId) {
     return (
        <Card className="shadow-lg mt-8 text-center">
            <CardHeader>
                <CardTitle className="flex items-center justify-center gap-2"><Info className="w-6 h-6 text-primary"/> Aucun établissement actif</CardTitle>
            </CardHeader>
            <CardContent>
                <p>Veuillez vous rendre sur la page des établissements et en sélectionner un pour continuer.</p>
                <Button asChild className="mt-4">
                    <Link href="/schools">
                        Sélectionner un établissement
                    </Link>
                </Button>
            </CardContent>
        </Card>
      );
  }

  if (schoolClasses.length === 0) {
      return (
         <Card className="shadow-lg mt-8 text-center">
            <CardHeader>
                <CardTitle>Aucune classe disponible</CardTitle>
            </CardHeader>
            <CardContent>
                <p>Veuillez d'abord créer une classe pour cet établissement.</p>
                <Button asChild className="mt-4">
                    <Link href="/classes/new">
                        Créer une classe
                    </Link>
                </Button>
            </CardContent>
        </Card>
      );
  }


  return (
    <>
      <PageHeader title={pageTitle} />
      
      <div className="flex flex-col md:flex-row flex-wrap gap-4 mb-6">
        <Select value={selectedClassId} onValueChange={setSelectedClassId}>
          <SelectTrigger className="w-full md:w-[240px]">
            <SelectValue placeholder="Sélectionner une classe" />
          </SelectTrigger>
          <SelectContent>
            {schoolClasses.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={selectedEpreuve} onValueChange={setSelectedEpreuve} disabled={!selectedClassId}>
            <SelectTrigger className="w-full md:w-[240px]">
                <SelectValue placeholder="Choisir une épreuve" />
            </SelectTrigger>
            <SelectContent>
                {availableEpreuves.map(e => <SelectItem key={e} value={e}>{e}</SelectItem>)}
            </SelectContent>
        </Select>
        <Select value={selectedSequence} onValueChange={setSelectedSequence}>
          <SelectTrigger className="w-full md:w-[200px]">
            <SelectValue placeholder="Séquence" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sequence-1">Séquence 1</SelectItem>
            <SelectItem value="sequence-2">Séquence 2</SelectItem>
            <SelectItem value="sequence-3">Séquence 3</SelectItem>
            <SelectItem value="sequence-4">Séquence 4</SelectItem>
            <SelectItem value="sequence-5">Séquence 5</SelectItem>
            <SelectItem value="sequence-6">Séquence 6</SelectItem>
          </SelectContent>
        </Select>
         <Select value={selectedTrimestre} onValueChange={setSelectedTrimestre}>
          <SelectTrigger className="w-full md:w-[200px]">
            <SelectValue placeholder="Trimestre" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="trimestre-1">Trimestre 1</SelectItem>
            <SelectItem value="trimestre-2">Trimestre 2</SelectItem>
            <SelectItem value="trimestre-3">Trimestre 3</SelectItem>
          </SelectContent>
        </Select>
      </div>

       <Card className="p-4 mb-6 shadow-md">
         <div className="flex justify-between items-center">
            <div>
              <Label className="font-semibold text-muted-foreground">Mode d'Évaluation</Label>
              <RadioGroup 
                defaultValue="complete"
                className="flex flex-col sm:flex-row gap-4 mt-2"
                value={evaluationMode}
                onValueChange={(value: any) => setEvaluationMode(value)}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="complete" id="r1" />
                  <Label htmlFor="r1">Calcul Complet (CC + DS)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="cc_only" id="r2" />
                  <Label htmlFor="r2">Contrôle Continu Uniquement</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="ds_only" id="r3" />
                  <Label htmlFor="r3">Devoir Surveillé Uniquement</Label>
                </div>
              </RadioGroup>
            </div>
            <div className="text-sm font-medium">
              <SaveStatusIndicator />
            </div>
         </div>
      </Card>
      
      {selectedClassId && selectedEpreuve ? (
        <Card className="shadow-lg">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="w-[250px] font-bold text-primary sticky left-0 bg-muted/50">Élève</TableHead>
                    <TableHead className="text-center">Contrôle Continu (CC)</TableHead>
                    <TableHead className="text-center">Devoir Surveillé (DS)</TableHead>
                    <TableHead className="w-[120px] text-center font-bold text-primary">Note Séquentielle</TableHead>
                    <TableHead className="w-[100px] text-center font-bold text-primary">Rang</TableHead>
                    <TableHead className="w-[150px] text-center font-bold text-primary">Appréciation</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {studentData.length > 0 ? studentData.map((student) => {
                    return (
                      <TableRow key={student.id}>
                        <TableCell className="font-medium sticky left-0 bg-card">{student.name}</TableCell>
                        <TableCell>
                          <Input 
                            type="number" 
                            step="0.25"
                            min="0"
                            max="20"
                            className="min-w-[100px] text-center mx-auto" 
                            placeholder="/ 20"
                            value={student.cc ?? ''}
                            onChange={(e) => handleNoteChange(student.id, 'cc', e.target.value)}
                            disabled={evaluationMode === 'ds_only'}
                          />
                        </TableCell>
                        <TableCell>
                          <Input 
                            type="number" 
                            step="0.25"
                            min="0"
                            max="20"
                            className="min-w-[100px] text-center mx-auto" 
                            placeholder="/ 20"
                            value={student.ds ?? ''}
                            onChange={(e) => handleNoteChange(student.id, 'ds', e.target.value)}
                            disabled={evaluationMode === 'cc_only'}
                          />
                        </TableCell>
                        <TableCell className="text-center font-bold font-headline text-lg text-primary">
                          {student.sequentialNote !== null ? student.sequentialNote.toFixed(2) : '--.--'}
                        </TableCell>
                        <TableCell className="text-center font-bold text-lg">
                          {student.rank}
                        </TableCell>
                        <TableCell className="text-center">
                            {student.appreciation.text && (
                                <Badge className={`text-white ${student.appreciation.color}`}>{student.appreciation.text}</Badge>
                            )}
                        </TableCell>
                      </TableRow>
                    )
                  }) : (
                     <TableRow>
                        <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                            Aucun élève dans cette classe.
                        </TableCell>
                     </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="shadow-lg text-center p-8">
            <CardHeader>
                <CardTitle>Prêt à commencer ?</CardTitle>
            </CardHeader>
            <CardContent>
                <p>Veuillez sélectionner une classe et une épreuve pour commencer la saisie des notes.</p>
            </CardContent>
        </Card>
      )}
    </>
  )
}
