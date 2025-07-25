
'use client'

import Link from 'next/link'
import PageHeader from '@/components/page-header'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table'
import { PlusCircle, MoreHorizontal, Edit, Trash2, BookCopy, Users, Info } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useAppContext } from '@/context/AppContext'
import React from 'react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

function DeleteClassDialog({ classId, className, onDelete }: { classId: string, className: string, onDelete: (id: string) => void }) {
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
          <AlertDialogTitle>Êtes-vous sûr de vouloir supprimer cette classe ?</AlertDialogTitle>
          <AlertDialogDescription>
            Cette action est irréversible et supprimera la classe <strong className="text-primary">{className}</strong> et tous ses élèves.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Annuler</AlertDialogCancel>
          <AlertDialogAction onClick={() => onDelete(classId)} className="bg-destructive hover:bg-destructive/90">
            Confirmer la suppression
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}


export default function ClassesPage() {
  const { classes, getSchoolById, activeSchoolId, deleteClass, getStudentCountForClass } = useAppContext();

  const activeSchool = getSchoolById(activeSchoolId);
  const filteredClasses = activeSchoolId ? classes.filter(c => c.schoolId === activeSchoolId) : [];

  const pageTitle = activeSchool ? `Classes de ${activeSchool.name}` : "Gestion des classes";
  const pageSubtitle = activeSchool ? "Gérez les classes de votre établissement actif." : "Veuillez sélectionner un établissement actif pour voir ses classes.";

  return (
    <>
      <PageHeader title={pageTitle} subtitle={pageSubtitle}>
        <Button asChild disabled={!activeSchool}>
          <Link href="/classes/new">
            <PlusCircle />
            Créer une classe
          </Link>
        </Button>
      </PageHeader>
      
      {activeSchool && filteredClasses.length > 0 && (
        <Card className="shadow-lg mt-8">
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
                {filteredClasses.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-medium">{c.name}</TableCell>
                    <TableCell>{c.cycle}</TableCell>
                    <TableCell>
                      <Badge variant={c.type === 'ESG' ? 'secondary' : 'default'} className={c.type === 'ESTP' ? 'bg-accent text-accent-foreground' : ''}>{c.type}</Badge>
                    </TableCell>
                    <TableCell className="text-center font-bold font-headline text-primary flex items-center justify-center gap-2">
                      <Users className="w-4 h-4" />
                      {getStudentCountForClass(c.id)}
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
                           <DropdownMenuItem asChild>
                              <Link href={`/classes/edit/${c.id}`} className="flex items-center gap-2 cursor-pointer">
                                  <Edit className="mr-2 h-4 w-4" />
                                  Modifier
                              </Link>
                          </DropdownMenuItem>
                          <DeleteClassDialog classId={c.id} className={c.name} onDelete={deleteClass} />
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {activeSchool && filteredClasses.length === 0 && (
        <Card className="shadow-lg mt-8 text-center">
            <CardHeader>
                <CardTitle>Aucune classe à afficher</CardTitle>
            </CardHeader>
            <CardContent>
                <p>Commencez par créer une classe pour l'établissement {activeSchool.name}.</p>
                <Button asChild className="mt-4">
                    <Link href="/classes/new">
                        <PlusCircle />
                        Créer une classe
                    </Link>
                </Button>
            </CardContent>
        </Card>
      )}

      {!activeSchool && (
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
      )}
    </>
  )
}
