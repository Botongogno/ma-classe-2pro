'use client'

import React, { useState, useMemo } from 'react'
import PageHeader from '@/components/page-header'
import { Card, CardContent } from '@/components/ui/card'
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

const initialStudents = [
  { id: 1, name: 'Abena, Marie Claire', cc: null, ds: null },
  { id: 2, name: 'Bouba, Adama', cc: null, ds: null },
  { id: 3, name: 'Choupo, Eric', cc: null, ds: null },
  { id: 4, name: 'Djemba, Solange', cc: null, ds: null },
  { id: 5, name: 'Eto\'o, Samuel', cc: null, ds: null },
  { id: 6, name: 'Fofana, Aïcha', cc: 14, ds: 12 },
  { id: 7, name: 'Gouiffi, Jean-Pierre', cc: null, ds: 15 },
  { id: 8, name: 'Hamidou, Salif', cc: 9, ds: null },
]

type Student = {
  id: number;
  name: string;
  cc: number | null;
  ds: number | null;
};

export default function NotesPage() {
  const [students, setStudents] = useState<Student[]>(initialStudents)

  const handleNoteChange = (studentId: number, type: 'cc' | 'ds', value: string) => {
    const note = value === '' ? null : parseFloat(value);
    if (note !== null && (isNaN(note) || note < 0 || note > 20)) {
        return;
    }

    setStudents(prevStudents =>
      prevStudents.map(student =>
        student.id === studentId ? { ...student, [type]: note } : student
      )
    )
  }

  const calculateSequentialNote = (cc: number | null, ds: number | null): number | null => {
    const ccExists = cc !== null;
    const dsExists = ds !== null;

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
    const studentsWithNotes = students.map(student => ({
      ...student,
      sequentialNote: calculateSequentialNote(student.cc, student.ds),
    }));

    const sortedStudents = [...studentsWithNotes]
      .sort((a, b) => (b.sequentialNote ?? -1) - (a.sequentialNote ?? -1));

    let rank = 1;
    return sortedStudents.map((student, index) => {
      if (index > 0 && student.sequentialNote !== null && student.sequentialNote < (sortedStudents[index-1].sequentialNote ?? -1)) {
        rank = index + 1;
      }
      const appreciation = getAppreciation(student.sequentialNote);
      return { ...student, rank, appreciation };
    });
  }, [students]);

  return (
    <>
      <PageHeader title="Saisie des notes de Français">
        <Button size="lg">Enregistrer les notes</Button>
      </PageHeader>
      
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <Select defaultValue="terminale-a4">
          <SelectTrigger className="w-full md:w-[240px]">
            <SelectValue placeholder="Sélectionner une classe" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="terminale-a4">Terminale A4 Espagnol</SelectItem>
            <SelectItem value="premiere-c">Première C</SelectItem>
            <SelectItem value="troisieme-esp">Troisième Espagnol</SelectItem>
          </SelectContent>
        </Select>
        <Select defaultValue="sequence-1">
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
         <Select defaultValue="trimestre-1">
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

      <Card className="shadow-lg">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="w-[250px] font-bold text-primary">Élève</TableHead>
                <TableHead className="text-center">Contrôle Continu (CC)</TableHead>
                <TableHead className="text-center">Devoir Surveillé (DS)</TableHead>
                <TableHead className="w-[120px] text-center font-bold text-primary">Note Séquentielle</TableHead>
                <TableHead className="w-[100px] text-center font-bold text-primary">Rang</TableHead>
                <TableHead className="w-[150px] text-center font-bold text-primary">Appréciation</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {studentData.map((student) => {
                const sequentialNote = calculateSequentialNote(student.cc, student.ds);
                const { text: appreciationText, color: appreciationColor } = getAppreciation(sequentialNote);

                return (
                  <TableRow key={student.id}>
                    <TableCell className="font-medium">{student.name}</TableCell>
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
                      />
                    </TableCell>
                    <TableCell className="text-center font-bold font-headline text-lg text-primary">
                      {sequentialNote !== null ? sequentialNote.toFixed(2) : '--.--'}
                    </TableCell>
                    <TableCell className="text-center font-bold text-lg">
                      {sequentialNote !== null ? student.rank : '-'}
                    </TableCell>
                     <TableCell className="text-center">
                        {appreciationText && (
                            <Badge className={`text-white ${appreciationColor}`}>{appreciationText}</Badge>
                        )}
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  )
}
