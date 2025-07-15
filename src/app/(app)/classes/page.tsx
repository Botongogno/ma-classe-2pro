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

const classes = [
  { name: 'Terminale A4 Espagnol', school: 'Lycée Bilingue de Mfou', students: 45, type: 'ESG', cycle: '2nd Cycle' },
  { name: 'Première C', school: 'Lycée de Mballa 2', students: 52, type: 'ESG', cycle: '2nd Cycle' },
  { name: 'Seconde', school: 'Lycée de Mballa 2', students: 78, type: 'ESG', cycle: '2nd Cycle' },
  { name: '3ème Espagnol', school: 'Lycée Bilingue de Mfou', students: 55, type: 'ESG', cycle: '1er Cycle' },
  { name: '4ème Année ESF', school: 'CETIC de Ngoas', students: 38, type: 'ESTP', cycle: '1er Cycle' },
  { name: 'Terminale CG', school: 'CETIC de Ngoas', students: 32, type: 'ESTP', cycle: '2nd Cycle' },
]

export default function ClassesPage() {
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
      <Card className="shadow-lg">
        <CardHeader>
            <CardTitle className="font-headline text-lg flex items-center gap-2"><BookCopy className="w-5 h-5 text-primary" /> Lycée Bilingue de Mfou</CardTitle>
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
              {classes.filter(c => c.school === 'Lycée Bilingue de Mfou').map((c) => (
                <TableRow key={c.name}>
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

      <Card className="shadow-lg mt-8">
        <CardHeader>
            <CardTitle className="font-headline text-lg flex items-center gap-2"><BookCopy className="w-5 h-5 text-primary" /> Lycée de Mballa 2</CardTitle>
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
              {classes.filter(c => c.school === 'Lycée de Mballa 2').map((c) => (
                <TableRow key={c.name}>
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

       <Card className="shadow-lg mt-8">
        <CardHeader>
            <CardTitle className="font-headline text-lg flex items-center gap-2"><BookCopy className="w-5 h-5 text-primary" /> CETIC de Ngoas</CardTitle>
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
              {classes.filter(c => c.school === 'CETIC de Ngoas').map((c) => (
                <TableRow key={c.name}>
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
    </>
  )
}
