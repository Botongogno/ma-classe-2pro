
'use client'

import React, { useState, useEffect, useMemo } from 'react'
import PageHeader from '@/components/page-header'
import { Button } from '@/components/ui/button'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table'
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { useToast } from "@/hooks/use-toast"
import { Save, Info } from 'lucide-react'
import { useAppContext } from '@/context/AppContext'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

type StudentStatus = 'present' | 'absent' | 'late'

type StudentWithStatus = {
  id: string
  name: string
  status: StudentStatus
}

type ClassData = {
  id: string
  name: string
  students: StudentWithStatus[]
}

export default function RollCallPage() {
  const { classes, students, activeSchoolId, getStudentCountForClass } = useAppContext();
  const { toast } = useToast();

  const [classData, setClassData] = useState<ClassData[]>([])
  const [currentDate, setCurrentDate] = useState('')
  
  const schoolClasses = useMemo(() => classes.filter(c => c.schoolId === activeSchoolId), [classes, activeSchoolId]);
  
  useEffect(() => {
    const today = new Date();
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    setCurrentDate(today.toLocaleDateString('fr-FR', options));
  }, []);

  useEffect(() => {
    const data = schoolClasses.map(c => {
      const classStudents = students.filter(s => s.classId === c.id);
      return {
        id: c.id,
        name: c.name,
        students: classStudents.map(s => ({
          id: s.id,
          name: s.name,
          status: 'present' as StudentStatus,
        }))
      }
    });
    setClassData(data);
  }, [schoolClasses, students]);

  const handleStatusChange = (classId: string, studentId: string, newStatus: StudentStatus) => {
    setClassData(prevData => 
      prevData.map(c => {
        if (c.id === classId) {
          return {
            ...c,
            students: c.students.map(student => 
              student.id === studentId ? { ...student, status: newStatus } : student
            )
          }
        }
        return c
      })
    )
  }

  const handleSave = () => {
    console.log("Données d'appel à sauvegarder :", classData);
    toast({
      title: "Appel enregistré !",
      description: `L'appel pour le ${currentDate} a été sauvegardé avec succès.`,
    })
  }
  
  const pageTitle = `Appel consolidé - ${currentDate}`;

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
      <PageHeader title={pageTitle}>
        <Button onClick={handleSave}>
          <Save className="mr-2" />
          Enregistrer l'appel
        </Button>
      </PageHeader>
      <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
        {classData.map((c, index) => (
          <AccordionItem key={c.id} value={`item-${index}`} className="mb-4 border-b-0 rounded-lg bg-card shadow-md">
            <AccordionTrigger className="p-6 hover:no-underline font-headline text-xl text-primary">
              {c.name}
              <Badge className="ml-4" variant="secondary">{getStudentCountForClass(c.id)} élèves</Badge>
            </AccordionTrigger>
            <AccordionContent>
              <div className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[100px]"></TableHead>
                      <TableHead>Nom de l'élève</TableHead>
                      <TableHead className="text-center">Présent(e)</TableHead>
                      <TableHead className="text-center">Absent(e)</TableHead>
                      <TableHead className="text-center">En retard</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {c.students.length > 0 ? c.students.map((student) => (
                      <TableRow key={student.id}>
                        <TableCell>
                          <Avatar>
                            <AvatarImage src={`https://placehold.co/40x40`} data-ai-hint="person portrait" />
                            <AvatarFallback>{student.name.substring(0, 2)}</AvatarFallback>
                          </Avatar>
                        </TableCell>
                        <TableCell className="font-medium">{student.name}</TableCell>
                        <RadioGroup
                          value={student.status}
                          onValueChange={(value) => handleStatusChange(c.id, student.id, value as StudentStatus)}
                          className="contents"
                        >
                          <TableCell className="text-center">
                            <RadioGroupItem value="present" id={`${student.id}-present`} />
                          </TableCell>
                          <TableCell className="text-center">
                            <RadioGroupItem value="absent" id={`${student.id}-absent`} />
                          </TableCell>
                          <TableCell className="text-center">
                            <RadioGroupItem value="late" id={`${student.id}-late`} />
                          </TableCell>
                        </RadioGroup>
                      </TableRow>
                    )) : (
                       <TableRow>
                          <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                              Aucun élève dans cette classe.
                          </TableCell>
                       </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </>
  )
}
