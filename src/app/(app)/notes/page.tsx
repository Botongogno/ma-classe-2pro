import PageHeader from '@/components/page-header'
import { Card, CardContent } from '@/components/ui/card'
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const students = [
  { name: 'Alice Martin' },
  { name: 'Bob Dubois' },
  { name: 'Charlie Bernard' },
  { name: 'Diana Petit' },
  { name: 'Ethan Robert' },
]

export default function NotesPage() {
  return (
    <>
      <PageHeader title="Saisie des notes">
        <Button>Enregistrer les modifications</Button>
      </PageHeader>
      
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <Select defaultValue="terminale-g2">
          <SelectTrigger className="w-full md:w-[200px]">
            <SelectValue placeholder="Classe" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="terminale-g2">Terminale G2</SelectItem>
            <SelectItem value="seconde-pro">Seconde Pro MELEC</SelectItem>
            <SelectItem value="troisieme-b">Troisième B</SelectItem>
          </SelectContent>
        </Select>
        <Select defaultValue="maths">
          <SelectTrigger className="w-full md:w-[200px]">
            <SelectValue placeholder="Matière" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="maths">Mathématiques</SelectItem>
            <SelectItem value="francais">Français</SelectItem>
            <SelectItem value="histoire">Histoire-Géographie</SelectItem>
          </SelectContent>
        </Select>
         <Select defaultValue="t1">
          <SelectTrigger className="w-full md:w-[200px]">
            <SelectValue placeholder="Trimestre" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="t1">Trimestre 1</SelectItem>
            <SelectItem value="t2">Trimestre 2</SelectItem>
            <SelectItem value="t3">Trimestre 3</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card className="shadow-lg">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[250px]">Élève</TableHead>
                <TableHead className="text-center">Devoir 1 (12/09)</TableHead>
                <TableHead className="text-center">Interro (25/09)</TableHead>
                <TableHead className="text-center">Devoir 2 (05/10)</TableHead>
                <TableHead className="text-center">Contrôle (18/10)</TableHead>
                <TableHead className="w-[120px] text-center font-bold">Moyenne</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.map((student) => (
                <TableRow key={student.name}>
                  <TableCell className="font-medium">{student.name}</TableCell>
                  <TableCell><Input type="number" className="min-w-[80px] text-center" placeholder=" / 20" /></TableCell>
                  <TableCell><Input type="number" className="min-w-[80px] text-center" placeholder=" / 20" /></TableCell>
                  <TableCell><Input type="number" className="min-w-[80px] text-center" placeholder=" / 20" /></TableCell>
                  <TableCell><Input type="number" className="min-w-[80px] text-center" placeholder=" / 20" /></TableCell>
                  <TableCell className="text-center font-bold font-headline text-lg text-primary">--.--</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  )
}
