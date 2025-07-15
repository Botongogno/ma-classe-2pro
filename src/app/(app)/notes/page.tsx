
'use client'

import React, { useState, useMemo, useEffect } from 'react'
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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"

const classes = [
    { id: 't-a4', label: 'Terminale A4 Espagnol', order: 'esg', cycle: '2nd' },
    { id: 'p-c', label: 'Première C', order: 'esg', cycle: '2nd' },
    { id: '3-esp', label: 'Troisième Espagnol', order: 'esg', cycle: '1er' },
    { id: '4-an-esf', label: '4ème Année ESF', order: 'estp', cycle: '1er' },
    { id: 't-cg', label: 'Terminale CG', order: 'estp', cycle: '2nd' },
]

const epreuvesByOrderAndCycle = {
    'esg-1er': ['Correction Orthographique/Dictée', 'Étude de Texte', 'Expression Écrite', 'Expression Orale'],
    'esg-2nd': ['Langue Française', 'Littérature'],
    'estp-1er': ['Correction Orthographique/Dictée', 'Français'],
    'estp-2nd': ['Français'],
}

const studentsByClass: { [key: string]: { id: number; name: string }[] } = {
  't-a4': [
    { id: 1, name: 'Abena, Marie Claire' },
    { id: 2, name: 'Bouba, Adama' },
    { id: 3, name: 'Choupo, Eric' },
    { id: 4, name: 'Djemba, Solange' },
    { id: 5, name: 'Eto\'o, Samuel' },
  ],
  'p-c': [
    { id: 6, name: 'Fofana, Aïcha' },
    { id: 7, name: 'Gouiffi, Jean-Pierre' },
    { id: 8, name: 'Hamidou, Salif' },
  ],
  '3-esp': [
    { id: 9, name: 'Kamga, Joseph' },
    { id: 10, name: 'Léa, Françoise' },
    { id: 11, name: 'Mbappé, Kylian' },
    { id: 12, name: 'Ndong, Pierre' },
  ],
  '4-an-esf': [
    { id: 13, name: 'Onana, André' },
    { id: 14, name: 'Pascaline, Mvodo' },
    { id: 15, name: 'Tchinda, Rina' },
  ],
  't-cg': [
    { id: 16, name: 'Umtiti, Samuel' },
    { id: 17, name: 'Viera, Patrick' },
    { id: 18, name: 'Wome, Pierre' },
    { id: 19, name: 'Yaya, Banana' },
    { id: 20, name: 'Zambo, Anguissa' },
  ],
};


type StudentWithNotes = {
  id: number;
  name: string;
  cc: number | null;
  ds: number | null;
};

type EvaluationMode = 'complete' | 'cc_only' | 'ds_only';

export default function NotesPage() {
  const [students, setStudents] = useState<StudentWithNotes[]>([])
  const [evaluationMode, setEvaluationMode] = useState<EvaluationMode>('complete')
  const [selectedClassId, setSelectedClassId] = useState(classes[0].id)
  const [selectedEpreuve, setSelectedEpreuve] = useState('')

  const selectedClass = useMemo(() => classes.find(c => c.id === selectedClassId), [selectedClassId])
  
  const availableEpreuves = useMemo(() => {
    if (!selectedClass) return []
    const key = `${selectedClass.order}-${selectedClass.cycle}`
    return epreuvesByOrderAndCycle[key as keyof typeof epreuvesByOrderAndCycle] || []
  }, [selectedClass])

  useEffect(() => {
    const classStudents = studentsByClass[selectedClassId] || [];
    setStudents(classStudents.map(s => ({ ...s, cc: null, ds: null })));
    setSelectedEpreuve('');
  }, [selectedClassId]);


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
    const studentsWithNotes = students.map(student => ({
      ...student,
      sequentialNote: calculateSequentialNote(student),
    }));

    const sortedStudents = [...studentsWithNotes]
      .sort((a, b) => (b.sequentialNote ?? -1) - (a.sequentialNote ?? -1));

    let rank = 1;
    let lastNote = -1;
    return sortedStudents.map((student, index) => {
       if (student.sequentialNote !== null) {
         if (index > 0 && student.sequentialNote < lastNote) {
            rank = index + 1;
         }
         lastNote = student.sequentialNote;
       } else {
         rank = sortedStudents.length - sortedStudents.filter(s => s.sequentialNote === null).length + 1;
       }

      const appreciation = getAppreciation(student.sequentialNote);
      return { ...student, rank: student.sequentialNote !== null ? rank : '-', appreciation };
    });
  }, [students, evaluationMode]);
  
  const pageTitle = `Saisie des notes ${selectedEpreuve ? `- ${selectedEpreuve}` : ''}`;

  return (
    <>
      <PageHeader title={pageTitle}>
        <Button size="lg">Enregistrer les notes</Button>
      </PageHeader>
      
      <div className="flex flex-col md:flex-row flex-wrap gap-4 mb-6">
        <Select value={selectedClassId} onValueChange={setSelectedClassId}>
          <SelectTrigger className="w-full md:w-[240px]">
            <SelectValue placeholder="Sélectionner une classe" />
          </SelectTrigger>
          <SelectContent>
            {classes.map(c => <SelectItem key={c.id} value={c.id}>{c.label}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={selectedEpreuve} onValueChange={setSelectedEpreuve} disabled={!selectedClass}>
            <SelectTrigger className="w-full md:w-[240px]">
                <SelectValue placeholder="Choisir une épreuve" />
            </SelectTrigger>
            <SelectContent>
                {availableEpreuves.map(e => <SelectItem key={e} value={e}>{e}</SelectItem>)}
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

       <Card className="p-4 mb-6 shadow-md">
        <Label className="font-semibold text-muted-foreground">Mode d'Évaluation</Label>
        <RadioGroup 
          defaultValue="complete"
          className="flex flex-col sm:flex-row gap-4 mt-2"
          value={evaluationMode}
          onValueChange={(value: EvaluationMode) => setEvaluationMode(value)}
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
      </Card>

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
                {studentData.map((student) => {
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
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </>
  )
}
