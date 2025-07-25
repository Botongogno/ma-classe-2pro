
'use client'

import React, { useState, useMemo } from 'react'
import PageHeader from '@/components/page-header'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table'
import { PlusCircle, MoreHorizontal, Edit, Trash2, Users, FileUp, Info } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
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
import { useAppContext } from '@/context/AppContext'
import Link from 'next/link'

function AddStudentDialog({ classId, onAdd }: { classId: string, onAdd: (name: string, matricule?: string) => void }) {
  const [name, setName] = useState('')
  const [matricule, setMatricule] = useState('')
  const [open, setOpen] = useState(false)

  const handleAdd = () => {
    if (name.trim()) {
      onAdd(name.trim(), matricule.trim() || undefined)
      setName('')
      setMatricule('')
      setOpen(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle />
          Ajouter un élève
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Ajouter un nouvel élève</DialogTitle>
          <DialogDescription>
            Entrez les informations de l'élève. Le matricule est optionnel.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">Nom complet</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} className="col-span-3" placeholder="Ex: Jean Dupont"/>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="matricule" className="text-right">Matricule</Label>
            <Input id="matricule" value={matricule} onChange={(e) => setMatricule(e.target.value)} className="col-span-3" placeholder="Optionnel"/>
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild><Button variant="outline">Annuler</Button></DialogClose>
          <Button onClick={handleAdd} disabled={!name.trim()}>Ajouter l'élève</Button>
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
            Collez la liste des noms des élèves, un par ligne. Les matricules ne peuvent pas être importés par cette méthode.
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
  const { schools, classes, students, activeSchoolId, addStudent, deleteStudent } = useAppContext();
  
  const activeSchool = useMemo(() => schools.find(s => s.id === activeSchoolId), [schools, activeSchoolId]);
  const schoolClasses = useMemo(() => classes.filter(c => c.schoolId === activeSchoolId), [classes, activeSchoolId]);
  
  const [selectedClassId, setSelectedClassId] = useState<string | undefined>(schoolClasses[0]?.id);

  const filteredStudents = useMemo(() => {
    return selectedClassId ? students.filter(s => s.classId === selectedClassId) : [];
  }, [students, selectedClassId]);
  
  const handleAddStudent = (name: string, matricule?: string) => {
    if (selectedClassId) {
      addStudent({ name, matricule, classId: selectedClassId });
    }
  };

  const handleImportStudents = (studentData: { name: string, matricule?: string }[]) => {
      if (selectedClassId) {
          studentData.forEach(student => addStudent({ ...student, classId: selectedClassId }));
      }
  }

  // Effect to reset selected class when active school changes
  React.useEffect(() => {
    const newSchoolClasses = classes.filter(c => c.schoolId === activeSchoolId);
    setSelectedClassId(newSchoolClasses[0]?.id);
  }, [activeSchoolId, classes]);
  
  return (
    <>
      <PageHeader title="Gestion des Élèves" subtitle={activeSchool?.name || "Sélectionnez un établissement"}>
        {selectedClassId && (
            <div className="flex gap-2">
                <ImportStudentsDialog classId={selectedClassId} onImport={handleImportStudents} />
                <AddStudentDialog classId={selectedClassId} onAdd={handleAddStudent} />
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
                            <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredStudents.length > 0 ? (
                                filteredStudents.map((student) => (
                                <TableRow key={student.id}>
                                    <TableCell className="font-mono text-muted-foreground">{student.matricule || 'N/A'}</TableCell>
                                    <TableCell className="font-medium">{student.name}</TableCell>
                                    <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" className="h-8 w-8 p-0">
                                            <span className="sr-only">Ouvrir le menu</span>
                                            <MoreHorizontal className="h-4 w-4" />
                                        </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                        <DropdownMenuItem disabled>
                                            <Edit className="mr-2 h-4 w-4" />
                                            Modifier
                                        </DropdownMenuItem>
                                        <DeleteStudentDialog studentId={student.id} studentName={student.name} onDelete={deleteStudent} />
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={3} className="text-center h-24 text-muted-foreground">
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
