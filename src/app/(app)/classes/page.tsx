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
  { name: 'Seconde G1', school: 'Lycée Polyvalent Jean Moulin', students: 32, type: 'Générale' },
  { name: 'Terminale STMG2', school: 'Lycée Polyvalent Jean Moulin', students: 28, type: 'Technologique' },
  { name: '1ère Année CAP Cuisine', school: 'Lycée Professionnel Gustave Eiffel', students: 15, type: 'Professionnelle' },
  { name: 'Terminale Pro MELEC', school: 'Lycée Professionnel Gustave Eiffel', students: 18, type: 'Professionnelle' },
  { name: 'Troisième B', school: 'Collège Victor Hugo', students: 25, type: 'Collège' },
  { name: 'Quatrième C', school: 'Collège Victor Hugo', students: 27, type: 'Collège' },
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
                    <Badge variant={
                        c.type === 'Générale' ? 'default' : 
                        c.type === 'Technologique' ? 'secondary' : 
                        c.type === 'Professionnelle' ? 'outline' : 'destructive'
                    }>{c.type}</Badge>
                  </TableCell>
                  <TableCell className="text-center font-bold font-headline text-primary">{c.students}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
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
