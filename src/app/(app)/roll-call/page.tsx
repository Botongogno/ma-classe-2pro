
'use client'

import React, { useState, useEffect } from 'react'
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
import { Save } from 'lucide-react'

type StudentStatus = 'present' | 'absent' | 'late'

type Student = {
  id: string
  name: string
  status: StudentStatus
}

type ClassData = {
  name: string
  students: Student[]
}

const initialClasses: ClassData[] = [
  {
    name: 'Terminale G2',
    students: [
      { id: 'TGS2-01', name: 'Alice Martin', status: 'present' },
      { id: 'TGS2-02', name: 'Bob Dubois', status: 'present' },
      { id: 'TGS2-03', name: 'Charlie Bernard', status: 'absent' },
      { id: 'TGS2-04', name: 'Diana Petit', status: 'present' },
      { id: 'TGS2-05', name: 'Ethan Robert', status: 'late' },
    ]
  },
  {
    name: 'Seconde Pro MELEC',
    students: [
      { id: 'SPM-01', name: 'Fiona Garcia', status: 'present' },
      { id: 'SPM-02', name: 'Gabriel Rodrigues', status: 'present' },
      { id: 'SPM-03', name: 'Hélène Martinez', status: 'present' },
    ]
  },
   {
    name: 'Troisième B',
    students: [
      { id: '3B-01', name: 'Irene Lefevre', status: 'present' },
      { id: '3B-02', name: 'Jean Moreau', status: 'absent' },
      { id: '3B-03', name: 'Karine Durand', status: 'present' },
    ]
  }
]

export default function RollCallPage() {
  const [classes, setClasses] = useState<ClassData[]>(initialClasses)
  const [currentDate, setCurrentDate] = useState('')
  const { toast } = useToast()

  useEffect(() => {
    const today = new Date();
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    setCurrentDate(today.toLocaleDateString('fr-FR', options));
  }, []);

  const handleStatusChange = (className: string, studentId: string, newStatus: StudentStatus) => {
    setClasses(prevClasses => 
      prevClasses.map(c => {
        if (c.name === className) {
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
    console.log("Données d'appel à sauvegarder :", classes);
    toast({
      title: "Appel enregistré !",
      description: `L'appel pour le ${currentDate} a été sauvegardé avec succès.`,
    })
  }

  const pageTitle = `Appel consolidé - ${currentDate}`;

  return (
    <>
      <PageHeader title={pageTitle}>
        <Button onClick={handleSave}>
          <Save className="mr-2" />
          Enregistrer l'appel
        </Button>
      </PageHeader>
      <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
        {classes.map((c, index) => (
          <AccordionItem key={c.name} value={`item-${index}`} className="mb-4 border-b-0 rounded-lg bg-card shadow-md">
            <AccordionTrigger className="p-6 hover:no-underline font-headline text-xl text-primary">
              {c.name}
              <Badge className="ml-4" variant="secondary">{c.students.length} élèves</Badge>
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
                    {c.students.map((student) => (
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
                          onValueChange={(value) => handleStatusChange(c.name, student.id, value as StudentStatus)}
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
                    ))}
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

    