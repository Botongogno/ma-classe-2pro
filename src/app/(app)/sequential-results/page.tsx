
'use client'

import React, { useState, useMemo } from 'react'
import PageHeader from '@/components/page-header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAppContext } from '@/context/AppContext'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Printer, Info, BookOpen } from 'lucide-react'
import Link from 'next/link'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Note } from '@/context/AppContext'

const calculateSequentialNote = (note: Note): number | null => {
    const { cc, ds } = note;
    if (cc !== null && ds !== null) return (cc * 0.3) + (ds * 0.7);
    if (cc !== null) return cc;
    if (ds !== null) return ds;
    return null;
};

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

  const { studentsInClass, epreuves, results } = useMemo(() => {
    if (!selectedClassId) return { studentsInClass: [], epreuves: [], results: new Map() };

    const studentsInClass = students.filter(s => s.classId === selectedClassId);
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

    return { studentsInClass, epreuves, results };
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
                                    <TableHead className="sticky left-0 bg-card font-bold">Élève</TableHead>
                                    {epreuves.map(epreuve => (
                                        <TableHead key={epreuve} className="text-center font-bold" colSpan={3}>{epreuve}</TableHead>
                                    ))}
                                </TableRow>
                                <TableRow>
                                    <TableHead className="sticky left-0 bg-card"></TableHead>
                                    {epreuves.map(epreuve => (
                                        <React.Fragment key={`${epreuve}-sub`}>
                                            <TableHead className="text-center">CC</TableHead>
                                            <TableHead className="text-center">DS</TableHead>
                                            <TableHead className="text-center font-semibold text-primary">Moy.</TableHead>
                                        </React.Fragment>
                                    ))}
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {studentsInClass.map(student => (
                                    <TableRow key={student.id}>
                                        <TableCell className="font-medium sticky left-0 bg-card">{student.name}</TableCell>
                                        {epreuves.map(epreuve => {
                                            const studentResult = results.get(student.id)?.[epreuve];
                                            return (
                                                <React.Fragment key={`${student.id}-${epreuve}`}>
                                                    <TableCell className="text-center">{studentResult?.cc ?? '-'}</TableCell>
                                                    <TableCell className="text-center">{studentResult?.ds ?? '-'}</TableCell>
                                                    <TableCell className="text-center font-bold text-primary">
                                                        {studentResult?.finalNote !== null && studentResult?.finalNote !== undefined ? studentResult.finalNote.toFixed(2) : '-'}
                                                    </TableCell>
                                                </React.Fragment>
                                            );
                                        })}
                                    </TableRow>
                                ))}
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
