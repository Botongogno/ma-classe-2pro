
'use client'

import React, { useState, useMemo } from 'react'
import PageHeader from '@/components/page-header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAppContext } from '@/context/AppContext'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Printer, Info, BookOpen, ArrowUp, ArrowDown, Minus } from 'lucide-react'
import Link from 'next/link'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Note, Student } from '@/context/AppContext'
import { cn } from '@/lib/utils'

const calculateSequentialNote = (note: Note): number | null => {
    const { cc, ds } = note;
    if (cc !== null && ds !== null) return (cc * 0.3) + (ds * 0.7);
    if (cc !== null) return cc;
    if (ds !== null) return ds;
    return null;
};

const calculateOverallAverage = (studentNotes: (Note & { finalNote: number | null })[]): number | null => {
    const validNotes = studentNotes.map(n => n.finalNote).filter(n => n !== null) as number[];
    if (validNotes.length === 0) return null;
    const sum = validNotes.reduce((acc, curr) => acc + curr, 0);
    return sum / validNotes.length;
}

export default function SequentialResultsPage() {
  const { classes, activeSchoolId, students, notes } = useAppContext();
  const schoolClasses = useMemo(() => classes.filter(c => c.schoolId === activeSchoolId), [classes, activeSchoolId]);
  
  const [selectedClassId, setSelectedClassId] = useState<string | undefined>(schoolClasses[0]?.id);
  const [selectedSequence, setSelectedSequence] = useState<string>('sequence-1');

  // Effect to select the first class of a new school
  React.useEffect(() => {
    if (schoolClasses.length > 0 && !schoolClasses.find(c => c.id === selectedClassId)) {
        setSelectedClassId(schoolClasses[0].id);
    } else if (schoolClasses.length === 0) {
        setSelectedClassId(undefined);
    }
  }, [activeSchoolId, schoolClasses, selectedClassId]);

  const { studentsInClass, epreuves, results, studentAveragesAndRanks } = useMemo(() => {
    if (!selectedClassId) return { studentsInClass: [], epreuves: [], results: new Map(), studentAveragesAndRanks: new Map() };

    const studentsInClass = students
        .filter(s => s.classId === selectedClassId)
        .sort((a,b) => a.name.localeCompare(b.name));
    
    // Current Sequence Data
    const notesForSequence = notes.filter(n => n.sequence === selectedSequence && studentsInClass.some(s => s.id === n.studentId));
    const epreuves = [...new Set(notesForSequence.map(n => n.epreuve))];
    const results = new Map<string, { [epreuve: string]: Note & { finalNote: number | null } }>();

    studentsInClass.forEach(student => {
        const studentNotes: { [epreuve: string]: Note & { finalNote: number | null } } = {};
        epreuves.forEach(epreuve => {
            const note = notesForSequence.find(n => n.studentId === student.id && n.epreuve === epreuve);
            if (note) {
                 studentNotes[epreuve] = { ...note, finalNote: calculateSequentialNote(note) };
            }
        });
        results.set(student.id, studentNotes);
    });

    // Previous Sequence Data for comparison
    const currentSequenceNum = parseInt(selectedSequence.split('-')[1], 10);
    const prevSequence = `sequence-${currentSequenceNum - 1}`;
    const notesForPrevSequence = currentSequenceNum > 1 
        ? notes.filter(n => n.sequence === prevSequence && studentsInClass.some(s => s.id === n.studentId)) 
        : [];

    const studentDataWithAverages = studentsInClass.map(student => {
        const currentNotes = Object.values(results.get(student.id) || {});
        const currentAvg = calculateOverallAverage(currentNotes);
        return { studentId: student.id, currentAvg };
    });
    
    const sortedForRank = studentDataWithAverages
        .filter(s => s.currentAvg !== null)
        .sort((a, b) => (b.currentAvg ?? -1) - (a.currentAvg ?? -1));

    const studentAveragesAndRanks = new Map<string, { current: number | null; trend: 'up' | 'down' | 'stable'; rank: number | string }>();
    studentsInClass.forEach(student => {
        const studentData = studentDataWithAverages.find(s => s.studentId === student.id);
        const currentAvg = studentData?.currentAvg ?? null;

        let trend: 'up' | 'down' | 'stable' = 'stable';
        if (currentSequenceNum > 1) {
            const prevNotesForStudent = notesForPrevSequence
                .filter(n => n.studentId === student.id)
                .map(note => ({ ...note, finalNote: calculateSequentialNote(note) }));
            const prevAvg = calculateOverallAverage(prevNotesForStudent);
            
            if (currentAvg !== null && prevAvg !== null) {
                if (currentAvg > prevAvg) trend = 'up';
                else if (currentAvg < prevAvg) trend = 'down';
            }
        }
        
        let rank: number | string = '-';
        if (currentAvg !== null) {
            const rankIndex = sortedForRank.findIndex(s => s.studentId === student.id);
            if(rankIndex !== -1) {
                // Handle ties: find the rank of the first student with the same score
                const firstWithSameNote = sortedForRank.find(s => s.currentAvg === currentAvg)!;
                rank = sortedForRank.findIndex(s => s.studentId === firstWithSameNote.studentId) + 1;
            }
        }
        
        studentAveragesAndRanks.set(student.id, { current: currentAvg, trend, rank });
    });

    return { studentsInClass, epreuves, results, studentAveragesAndRanks };
  }, [selectedClassId, selectedSequence, students, notes]);


  if (!activeSchoolId) {
    return (
      <>
        <PageHeader title="Résultats Séquentiels" />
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
      </>
    );
  }

  return (
    <>
      <PageHeader title="Résultats Séquentiels" subtitle="Consultez le bordereau de notes par classe pour une séquence donnée." />
      
      <Card className="shadow-lg">
        <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <CardTitle>Bordereau des Résultats</CardTitle>
                    <CardDescription>
                        Filtrez par classe et par séquence pour voir les notes.
                    </CardDescription>
                </div>
                 <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                    <Select value={selectedClassId} onValueChange={setSelectedClassId}>
                        <SelectTrigger className="w-full sm:w-[200px]">
                            <SelectValue placeholder="Sélectionner une classe" />
                        </SelectTrigger>
                        <SelectContent>
                            {schoolClasses.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                        </SelectContent>
                    </Select>
                    <Select value={selectedSequence} onValueChange={setSelectedSequence}>
                        <SelectTrigger className="w-full sm:w-[200px]">
                            <SelectValue placeholder="Séquence" />
                        </SelectTrigger>
                        <SelectContent>
                            {[1, 2, 3, 4, 5, 6].map(s => <SelectItem key={s} value={`sequence-${s}`}>Séquence {s}</SelectItem>)}
                        </SelectContent>
                    </Select>
                     <Button disabled={!selectedClassId || results.size === 0}>
                        <Printer className="mr-2" />
                        Imprimer
                    </Button>
                </div>
            </div>
        </CardHeader>
        <CardContent>
             {selectedClassId ? (
                epreuves.length > 0 ? (
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="sticky left-0 bg-card font-bold min-w-[250px]">Élève</TableHead>
                                    <TableHead className="text-center font-bold">Rang</TableHead>
                                    {epreuves.map(epreuve => (
                                        <TableHead key={epreuve} className="text-center font-bold border-l" colSpan={3}>{epreuve}</TableHead>
                                    ))}
                                </TableRow>
                                <TableRow>
                                    <TableHead className="sticky left-0 bg-card"></TableHead>
                                    <TableHead></TableHead>
                                    {epreuves.map(epreuve => (
                                        <React.Fragment key={`${epreuve}-sub`}>
                                            <TableHead className="text-center border-l">CC</TableHead>
                                            <TableHead className="text-center">DS</TableHead>
                                            <TableHead className="text-center font-semibold text-primary">Note Séq.</TableHead>
                                        </React.Fragment>
                                    ))}
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {studentsInClass.map(student => {
                                    const studentInfo = studentAveragesAndRanks.get(student.id);
                                    return (
                                    <TableRow key={student.id}>
                                        <TableCell className="font-medium sticky left-0 bg-card">
                                            <div className="flex items-center gap-2">
                                                {studentInfo?.trend === 'up' && <ArrowUp className="w-4 h-4 text-green-500" />}
                                                {studentInfo?.trend === 'down' && <ArrowDown className="w-4 h-4 text-red-500" />}
                                                {studentInfo?.trend === 'stable' && <Minus className="w-4 h-4 text-gray-400" />}
                                                {student.name}
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-center font-bold text-lg">{studentInfo?.rank}</TableCell>
                                        {epreuves.map(epreuve => {
                                            const studentResult = results.get(student.id)?.[epreuve];
                                            return (
                                                <React.Fragment key={`${student.id}-${epreuve}`}>
                                                    <TableCell className="text-center border-l">{studentResult?.cc ?? '-'}</TableCell>
                                                    <TableCell className="text-center">{studentResult?.ds ?? '-'}</TableCell>
                                                    <TableCell className="text-center font-bold text-primary">
                                                        {studentResult?.finalNote !== null && studentResult?.finalNote !== undefined ? studentResult.finalNote.toFixed(2) : '-'}
                                                    </TableCell>
                                                </React.Fragment>
                                            );
                                        })}
                                    </TableRow>
                                    )
                                })}
                            </TableBody>
                        </Table>
                    </div>
                ) : (
                    <div className="text-center text-muted-foreground h-[300px] flex flex-col justify-center items-center">
                        <BookOpen className="mx-auto h-12 w-12 mb-4" />
                        <p className="font-semibold">Aucune note saisie</p>
                        <p className="text-sm">Aucune note n'a encore été saisie pour cette classe et cette séquence.</p>
                         <Button asChild className="mt-4" variant="secondary">
                            <Link href="/notes">
                                Saisir les notes
                            </Link>
                        </Button>
                    </div>
                )
             ) : (
                <div className="text-center text-muted-foreground h-[300px] flex flex-col justify-center items-center">
                    <p>Veuillez sélectionner une classe pour afficher les résultats.</p>
                </div>
             )}
        </CardContent>
      </Card>
    </>
  )
}

    