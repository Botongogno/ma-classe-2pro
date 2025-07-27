

'use client'

import React, { useState, useMemo } from 'react'
import PageHeader from '@/components/page-header'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table'
import { PlusCircle, MoreHorizontal, Edit, Trash2, Users, FileUp, Info, FileText } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useAppContext, Student, Note } from '@/context/AppContext'
import Link from 'next/link'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'

type StudentFormData = Omit<Student, 'id' | 'classId'>;

const calculateSequentialNote = (note: Note): number | null => {
    const { cc, ds } = note;
    if (cc !== null && ds !== null) return (cc * 0.3) + (ds * 0.7);
    if (cc !== null) return cc;
    if (ds !== null) return ds;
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

function StudentReportCardDialog({ student, trigger }: { student: Student, trigger: React.ReactNode }) {
    const { notes, getClassById } = useAppContext();
    const [open, setOpen] = useState(false);
    const studentClass = getClassById(student.classId);

    const studentNotesByPeriod = useMemo(() => {
        const filteredNotes = notes.filter(n => n.studentId === student.id);
        
        return filteredNotes.reduce((acc, note) => {
            const { trimestre, sequence } = note;
            if (!acc[trimestre]) {
                acc[trimestre] = {};
            }
            if (!acc[trimestre][sequence]) {
                acc[trimestre][sequence] = [];
            }
            acc[trimestre][sequence].push({ ...note, finalNote: calculateSequentialNote(note) });
            return acc;
        }, {} as Record<string, Record<string, (Note & { finalNote: number | null })[]>>);

    }, [notes, student.id]);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>{trigger}</DialogTrigger>
            <DialogContent className="max-w-4xl">
                <DialogHeader>
                    <DialogTitle>Relevé de Notes</DialogTitle>
                    <DialogDescription>
                        Consultez l'historique des notes pour <strong className="text-primary">{student.name}</strong> - Classe: {studentClass?.name}
                    </DialogDescription>
                </DialogHeader>
                <div className="max-h-[60vh] overflow-y-auto p-1">
                    {Object.keys(studentNotesByPeriod).length > 0 ? Object.entries(studentNotesByPeriod).map(([trimestre, sequences]) => (
                        <div key={trimestre} className="mb-6">
                            <h3 className="text-lg font-semibold text-primary capitalize mb-2">{trimestre.replace('-', ' ')}</h3>
                            {Object.entries(sequences).map(([sequence, notesList]) => (
                                <Card key={sequence} className="mb-4">
                                    <CardHeader className="p-4">
                                        <CardTitle className="text-base capitalize">{sequence.replace('-', ' ')}</CardTitle>
                                    </CardHeader>
                                    <CardContent className="p-0">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Épreuve</TableHead>
                                                    <TableHead className="text-center">CC</TableHead>
                                                    <TableHead className="text-center">DS</TableHead>
                                                    <TableHead className="text-center font-bold text-primary">Note Séq.</TableHead>
                                                    <TableHead className="text-center font-bold text-primary">Appréciation</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {notesList.map((note, index) => {
                                                    const appreciation = getAppreciation(note.finalNote)
                                                    return (
                                                        <TableRow key={index}>
                                                            <TableCell className="font-medium">{note.epreuve}</TableCell>
                                                            <TableCell className="text-center">{note.cc ?? '-'}</TableCell>
                                                            <TableCell className="text-center">{note.ds ?? '-'}</TableCell>
                                                            <TableCell className="text-center font-bold">{note.finalNote?.toFixed(2) ?? '-'}</TableCell>
                                                            <TableCell className="text-center">
                                                                {appreciation.text && (
                                                                    <Badge className={`text-white ${appreciation.color}`}>{appreciation.text}</Badge>
                                                                )}
                                                            </TableCell>
                                                        </TableRow>
                                                    )
                                                })}
                                            </TableBody>
                                        </Table>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )) : (
                        <div className="text-center text-muted-foreground py-10">
                            Aucune note n'a été trouvée pour cet élève.
                        </div>
                    )}
                </div>
                 <DialogFooter>
                    <Button variant="outline" onClick={() => setOpen(false)}>Fermer</Button>
                    <Button disabled>Imprimer le relevé</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}


function StudentFormDialog({
  classId,
  student,
  onSave,
  trigger
}: {
  classId: string,
  student?: Student,
  onSave: (data: Student) => void,
  trigger: React.ReactNode,
}) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState<StudentFormData>({
    name: student?.name || '',
    matricule: student?.matricule || '',
    gender: student?.gender || 'male',
    dateOfBirth: student?.dateOfBirth || '',
    parentContact: student?.parentContact || '',
  });

  const handleSave = () => {
    if (formData.name.trim()) {
      const studentData: Student = {
        id: student?.id || '', // Will be set in context if new
        classId: student?.classId || classId,
        ...formData
      };
      onSave(studentData);
      setOpen(false);
    }
  };
  
  React.useEffect(() => {
    if(open) {
        setFormData({
            name: student?.name || '',
            matricule: student?.matricule || '',
            gender: student?.gender || 'male',
            dateOfBirth: student?.dateOfBirth || '',
            parentContact: student?.parentContact || '',
        })
    }
  }, [open, student])

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{student ? "Modifier l'élève" : "Ajouter un nouvel élève"}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">Nom complet</Label>
            <Input id="name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="col-span-3" placeholder="Ex: Jean Dupont"/>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="matricule" className="text-right">Matricule</Label>
            <Input id="matricule" value={formData.matricule} onChange={(e) => setFormData({...formData, matricule: e.target.value})} className="col-span-3" placeholder="Optionnel"/>
          </div>
           <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="dob" className="text-right">Date de naiss.</Label>
            <Input id="dob" type="date" value={formData.dateOfBirth} onChange={(e) => setFormData({...formData, dateOfBirth: e.target.value})} className="col-span-3"/>
          </div>
           <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Sexe</Label>
            <RadioGroup
              value={formData.gender}
              onValueChange={(value: 'male' | 'female') => setFormData({...formData, gender: value})}
              className="col-span-3 flex gap-4"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="male" id="g-male" />
                <Label htmlFor="g-male">Masculin</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="female" id="g-female" />
                <Label htmlFor="g-female">Féminin</Label>
              </div>
            </RadioGroup>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="parentContact" className="text-right">Contact parent</Label>
            <Input id="parentContact" value={formData.parentContact} onChange={(e) => setFormData({...formData, parentContact: e.target.value})} className="col-span-3" placeholder="Numéro de téléphone"/>
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild><Button variant="outline">Annuler</Button></DialogClose>
          <Button onClick={handleSave} disabled={!formData.name.trim()}>Enregistrer</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function ImportStudentsDialog({ classId, onImport }: { classId: string, onImport: (students: { name: string, matricule?: string }[]) => void }) {
    const [list, setList] = useState('')
    const [open, setOpen] = useState(false)

    const handleImport = () => {
        const students = list.split('\n')
            .map(line => line.trim())
            .filter(line => line)
            .map(name => ({ name }));
        
        if(students.length > 0) {
            onImport(students);
            setList('');
            setOpen(false);
        }
    }

    return (
     <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="secondary">
          <FileUp />
          Importer une liste
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Importer une liste d'élèves</DialogTitle>
          <DialogDescription>
            Collez la liste des noms des élèves, un par ligne. Les autres informations ne peuvent pas être importées par cette méthode.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
            <Textarea 
                placeholder="Abena, Marie Claire&#10;Bouba, Adama&#10;Choupo, Eric"
                className="h-48"
                value={list}
                onChange={(e) => setList(e.target.value)}
            />
        </div>
        <DialogFooter>
          <DialogClose asChild><Button variant="outline">Annuler</Button></DialogClose>
          <Button onClick={handleImport} disabled={!list.trim()}>Importer les élèves</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
    )
}

function DeleteStudentDialog({ studentId, studentName, onDelete }: { studentId: string, studentName: string, onDelete: (id: string) => void }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <button className="relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 w-full text-destructive focus:text-destructive">
          <Trash2 className="mr-2 h-4 w-4" />
          Supprimer
        </button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Êtes-vous sûr ?</AlertDialogTitle>
          <AlertDialogDescription>
            Cette action est irréversible et supprimera l'élève <strong className="text-primary">{studentName}</strong> de la classe.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Annuler</AlertDialogCancel>
          <AlertDialogAction onClick={() => onDelete(studentId)} className="bg-destructive hover:bg-destructive/90">
            Confirmer la suppression
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}


export default function StudentsPage() {
  const { schools, classes, students, activeSchoolId, addStudent, updateStudent, deleteStudent } = useAppContext();
  
  const activeSchool = useMemo(() => schools.find(s => s.id === activeSchoolId), [schools, activeSchoolId]);
  const schoolClasses = useMemo(() => classes.filter(c => c.schoolId === activeSchoolId), [classes, activeSchoolId]);
  
  const [selectedClassId, setSelectedClassId] = useState<string | undefined>(schoolClasses[0]?.id);

  const filteredStudents = useMemo(() => {
    return selectedClassId ? students.filter(s => s.classId === selectedClassId) : [];
  }, [students, selectedClassId]);
  
  const handleSaveStudent = (studentData: Student) => {
    if (studentData.id) { // Existing student
      updateStudent(studentData.id, studentData);
    } else { // New student
      addStudent(studentData);
    }
  };

  const handleImportStudents = (studentData: { name: string, matricule?: string }[]) => {
      if (selectedClassId) {
          studentData.forEach(s => addStudent({ 
              name: s.name, 
              matricule: s.matricule, 
              classId: selectedClassId,
              gender: 'male',
              dateOfBirth: '',
              parentContact: ''
          }));
      }
  }

  // Effect to reset selected class when active school changes
  React.useEffect(() => {
    const newSchoolClasses = classes.filter(c => c.schoolId === activeSchoolId);
    if (newSchoolClasses.length > 0 && !newSchoolClasses.find(c => c.id === selectedClassId)) {
        setSelectedClassId(newSchoolClasses[0].id);
    } else if (newSchoolClasses.length === 0) {
        setSelectedClassId(undefined);
    }
  }, [activeSchoolId, classes, selectedClassId]);
  
  return (
    <>
      <PageHeader title="Gestion des Élèves" subtitle={activeSchool?.name || "Sélectionnez un établissement"}>
        {selectedClassId && (
            <div className="flex gap-2">
                <ImportStudentsDialog classId={selectedClassId} onImport={handleImportStudents} />
                <StudentFormDialog
                    classId={selectedClassId}
                    onSave={handleSaveStudent}
                    trigger={
                        <Button>
                          <PlusCircle />
                          Ajouter un élève
                        </Button>
                    }
                />
            </div>
        )}
      </PageHeader>
      
      {!activeSchool ? (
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
      ) : schoolClasses.length === 0 ? (
         <Card className="shadow-lg mt-8 text-center">
            <CardHeader>
                <CardTitle>Aucune classe disponible</CardTitle>
            </CardHeader>
            <CardContent>
                <p>Veuillez d'abord créer une classe pour l'établissement <strong className="text-primary">{activeSchool.name}</strong>.</p>
                <Button asChild className="mt-4">
                    <Link href="/classes/new">
                        Créer une classe
                    </Link>
                </Button>
            </CardContent>
        </Card>
      ) : (
        <>
            <div className="mb-6">
                <Label>Sélectionner une classe</Label>
                <Select value={selectedClassId} onValueChange={setSelectedClassId}>
                    <SelectTrigger className="w-full md:w-72 mt-1">
                        <SelectValue placeholder="Choisir une classe pour voir les élèves" />
                    </SelectTrigger>
                    <SelectContent>
                        {schoolClasses.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>

            {selectedClassId ? (
                 <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle className="flex justify-between items-center">
                            <span>Liste des élèves</span>
                            <span className="flex items-center gap-2 text-primary font-bold font-headline">
                                <Users className="w-5 h-5"/>
                                {filteredStudents.length}
                            </span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead className="w-[100px]">Matricule</TableHead>
                            <TableHead>Nom complet</TableHead>
                            <TableHead>Sexe</TableHead>
                            <TableHead>Date de naissance</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredStudents.length > 0 ? (
                                filteredStudents.map((student) => (
                                <TableRow key={student.id}>
                                    <TableCell className="font-mono text-muted-foreground">{student.matricule || 'N/A'}</TableCell>
                                    <TableCell className="font-medium">{student.name}</TableCell>
                                    <TableCell>{student.gender === 'male' ? 'Masculin' : 'Féminin'}</TableCell>
                                    <TableCell>{student.dateOfBirth || 'N/A'}</TableCell>
                                    <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" className="h-8 w-8 p-0">
                                            <span className="sr-only">Ouvrir le menu</span>
                                            <MoreHorizontal className="h-4 w-4" />
                                        </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <StudentFormDialog
                                                classId={selectedClassId}
                                                student={student}
                                                onSave={handleSaveStudent}
                                                trigger={
                                                    <button className="relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 w-full">
                                                        <Edit className="mr-2 h-4 w-4" />
                                                        Modifier
                                                    </button>
                                                }
                                            />
                                            <StudentReportCardDialog
                                                student={student}
                                                trigger={
                                                    <button className="relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 w-full">
                                                        <FileText className="mr-2 h-4 w-4" />
                                                        Relevé de notes
                                                    </button>
                                                }
                                            />
                                            <DropdownMenuSeparator />
                                            <DeleteStudentDialog studentId={student.id} studentName={student.name} onDelete={deleteStudent} />
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center h-24 text-muted-foreground">
                                        Aucun élève dans cette classe.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            ) : (
                <Card className="shadow-lg text-center">
                    <CardHeader>
                        <CardTitle>Veuillez sélectionner une classe</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>Choisissez une classe dans le menu déroulant ci-dessus pour afficher et gérer les élèves.</p>
                    </CardContent>
                </Card>
            )}
        </>
      )}
    </>
  )
}

    