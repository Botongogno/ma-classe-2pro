import Link from 'next/link'
import PageHeader from '@/components/page-header'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table'
import { PlusCircle, MoreHorizontal, Edit, Trash2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const classes = [
  { name: 'Terminale A4', school: 'Lycée Bilingue de Yaoundé', students: 45, type: 'Enseignement Général' },
  { name: 'Première C', school: 'Lycée Leclerc', students: 52, type: 'Enseignement Général' },
  { name: 'Seconde A4', school: 'Collège Vogt', students: 60, type: 'Enseignement Général' },
  { name: 'Troisième Espagnol', school: 'Lycée Bilingue de Yaoundé', students: 55, type: 'Enseignement Général' },
  { name: 'Quatrième', school: 'Collège Libermann', students: 65, type: 'Enseignement Général' },
  { name: 'Sixième', school: 'Collège Vogt', students: 70, type: 'Enseignement Général' },
]

export default function ClassesPage() {
  return (
    <>
      <PageHeader title="Classes">
        <Button asChild>
          <Link href="/classes/new">
            <PlusCircle className="mr-2" />
            Créer une classe
          </Link>
        </Button>
      </PageHeader>
      <Card className="shadow-lg">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nom de la classe</TableHead>
                <TableHead>Établissement</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="text-center">Nombre d'élèves</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {classes.map((c) => (
                <TableRow key={c.name}>
                  <TableCell className="font-medium">{c.name}</TableCell>
                  <TableCell>{c.school}</TableCell>
                  <TableCell>
                    <Badge variant='secondary'>{c.type}</Badge>
                  </TableCell>
                  <TableCell className="text-center font-bold font-headline text-primary">{c.students}</TableCell>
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
    </>
  )
}
