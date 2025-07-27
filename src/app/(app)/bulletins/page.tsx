
'use client'

import React, { useState, useMemo } from 'react'
import PageHeader from '@/components/page-header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAppContext } from '@/context/AppContext'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Printer, Info, BookOpen, Users } from 'lucide-react'
import Link from 'next/link'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

export default function BulletinsPage() {
  const { classes, activeSchoolId, students: allStudents } = useAppContext();
  const schoolClasses = useMemo(() => classes.filter(c => c.schoolId === activeSchoolId), [classes, activeSchoolId]);
  
  const [selectedClassId, setSelectedClassId] = useState<string | undefined>(schoolClasses[0]?.id);
  const [selectedTrimestre, setSelectedTrimestre] = useState<string>('trimestre-1');

  const studentsInClass = useMemo(() => {
    if (!selectedClassId) return [];
    return allStudents.filter(s => s.classId === selectedClassId);
  }, [selectedClassId, allStudents])

  // Effect to select the first class of a new school
  React.useEffect(() => {
    if (schoolClasses.length > 0 && !schoolClasses.find(c => c.id === selectedClassId)) {
        setSelectedClassId(schoolClasses[0].id);
    } else if (schoolClasses.length === 0) {
        setSelectedClassId(undefined);
    }
  }, [activeSchoolId, schoolClasses, selectedClassId]);

  if (!activeSchoolId) {
    return (
      <>
        <PageHeader title="Gestion des Bulletins" />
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
      <PageHeader title="Génération des Bulletins" subtitle="Générez les bulletins de notes pour vos classes." />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
            <Card className="shadow-lg sticky top-8">
                <CardHeader>
                <CardTitle>Configuration</CardTitle>
                <CardDescription>
                    Sélectionnez les options pour générer les bulletins.
                </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {schoolClasses.length > 0 ? (
                        <>
                            <div className="space-y-1">
                                <label className="text-sm font-medium">Classe</label>
                                <Select value={selectedClassId} onValueChange={setSelectedClassId}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Sélectionner une classe" />
                                </SelectTrigger>
                                <SelectContent>
                                    {schoolClasses.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                                </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm font-medium">Trimestre</label>
                                <Select value={selectedTrimestre} onValueChange={setSelectedTrimestre}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Sélectionner un trimestre" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="trimestre-1">Trimestre 1</SelectItem>
                                    <SelectItem value="trimestre-2">Trimestre 2</SelectItem>
                                    <SelectItem value="trimestre-3">Trimestre 3</SelectItem>
                                </SelectContent>
                                </Select>
                            </div>
                            <Button disabled={!selectedClassId || !selectedTrimestre || studentsInClass.length === 0} className="w-full">
                                <Printer className="mr-2" />
                                Générer et Imprimer
                            </Button>
                        </>
                    ) : (
                         <div className="text-center text-muted-foreground p-4 border-2 border-dashed rounded-lg">
                            <Info className="mx-auto h-8 w-8 mb-2" />
                            <p className="font-semibold">Aucune classe disponible</p>
                            <p className="text-sm">Veuillez d'abord créer une classe pour cet établissement.</p>
                            <Button asChild className="mt-4" variant="secondary">
                                <Link href="/classes/new">
                                    Créer une classe
                                </Link>
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>

        <div className="lg:col-span-2">
            <Card className="shadow-lg min-h-[600px]">
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle>Aperçu des résultats</CardTitle>
                            <CardDescription>
                                Voici la liste des élèves de la classe sélectionnée.
                            </CardDescription>
                        </div>
                         <div className="flex items-center gap-2 text-primary font-bold font-headline">
                            <Users className="w-5 h-5"/>
                            {studentsInClass.length} Élèves
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    {studentsInClass.length > 0 ? (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Élève</TableHead>
                                    <TableHead className="text-center">Moyenne Trim. (Français)</TableHead>
                                    <TableHead className="text-center">Rang</TableHead>
                                    <TableHead className="text-center">Appréciation</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {studentsInClass.map(student => (
                                    <TableRow key={student.id}>
                                        <TableCell className="flex items-center gap-2">
                                            <Avatar className="h-8 w-8">
                                                <AvatarImage src={`https://placehold.co/40x40`} data-ai-hint="person portrait" />
                                                <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <span className="font-medium">{student.name}</span>
                                        </TableCell>
                                        <TableCell className="text-center text-muted-foreground">N/A</TableCell>
                                        <TableCell className="text-center text-muted-foreground">N/A</TableCell>
                                        <TableCell className="text-center text-muted-foreground">N/A</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    ) : (
                         <div className="text-center text-muted-foreground h-[400px] flex flex-col justify-center items-center">
                            <BookOpen className="mx-auto h-12 w-12 mb-4" />
                            {selectedClassId ? (
                                <>
                                    <p className="font-semibold">Aucun élève dans cette classe</p>
                                    <p className="text-sm">Veuillez ajouter des élèves à cette classe pour continuer.</p>
                                     <Button asChild className="mt-4" variant="secondary">
                                        <Link href="/students">
                                            Gérer les élèves
                                        </Link>
                                    </Button>
                                </>
                            ) : (
                                <>
                                    <p className="font-semibold">Aperçu indisponible</p>
                                    <p className="text-sm">Sélectionnez une classe et un trimestre pour commencer.</p>
                                </>
                            )}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
      </div>
    </>
  )
}
