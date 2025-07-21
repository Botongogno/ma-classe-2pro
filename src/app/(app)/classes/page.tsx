
'use client'

import Link from 'next/link'
import PageHeader from '@/components/page-header'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table'
import { PlusCircle, MoreHorizontal, Edit, Trash2, BookCopy, Users } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useAppContext } from '@/context/AppContext'
import React from 'react'


export default function ClassesPage() {
  const { schools, classes } = useAppContext();

  const schoolsWithClasses = React.useMemo(() => {
    return schools.map(school => ({
      ...school,
      classes: classes.filter(c => c.schoolId === school.id)
    })).filter(school => school.classes.length > 0);
  }, [schools, classes]);

  return (
    <>
      <PageHeader title="Gestion des classes">
        <Button asChild>
          <Link href="/classes/new">
            <PlusCircle />
            Créer une classe
          </Link>
        </Button>
      </PageHeader>
      
      {schoolsWithClasses.map(school => (
        <Card key={school.id} className="shadow-lg mt-8 first:mt-0">
          <CardHeader>
              <CardTitle className="font-headline text-lg flex items-center gap-2"><BookCopy className="w-5 h-5 text-primary" /> {school.name}</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nom de la classe</TableHead>
                  <TableHead>Cycle</TableHead>
                  <TableHead>Ordre</TableHead>
                  <TableHead className="text-center">Élèves</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {school.classes.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-medium">{c.name}</TableCell>
                    <TableCell>{c.cycle}</TableCell>
                    <TableCell>
                      <Badge variant={c.type === 'ESG' ? 'secondary' : 'default'} className={c.type === 'ESTP' ? 'bg-accent text-accent-foreground' : ''}>{c.type}</Badge>
                    </TableCell>
                    <TableCell className="text-center font-bold font-headline text-primary flex items-center justify-center gap-2">
                      <Users className="w-4 h-4" />
                      {c.students}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Ouvrir le menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Edit className="mr-2 h-4 w-4" />
                            Modifier
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive focus:text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Supprimer
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      ))}

      {schoolsWithClasses.length === 0 && (
        <Card className="shadow-lg mt-8 text-center">
            <CardHeader>
                <CardTitle>Aucune classe à afficher</CardTitle>
            </CardHeader>
            <CardContent>
                <p>Commencez par créer une classe.</p>
                <Button asChild className="mt-4">
                    <Link href="/classes/new">
                        <PlusCircle />
                        Créer une classe
                    </Link>
                </Button>
            </CardContent>
        </Card>
      )}
    </>
  )
}
