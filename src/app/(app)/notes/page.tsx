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
  { name: 'Abena, Marie Claire' },
  { name: 'Bouba, Adama' },
  { name: 'Choupo, Eric' },
  { name: 'Djemba, Solange' },
  { name: 'Eto\'o, Samuel' },
]

export default function NotesPage() {
  return (
    <>
      <PageHeader title="Saisie des notes de Français">
        <Button>Enregistrer les modifications</Button>
      </PageHeader>
      
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <Select defaultValue="terminale-a4">
          <SelectTrigger className="w-full md:w-[200px]">
            <SelectValue placeholder="Classe" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="terminale-a4">Terminale A4</SelectItem>
            <SelectItem value="premiere-c">Première C</SelectItem>
            <SelectItem value="troisieme-esp">Troisième Espagnol</SelectItem>
          </SelectContent>
        </Select>
        <Select defaultValue="sequence-1">
          <SelectTrigger className="w-full md:w-[200px]">
            <SelectValue placeholder="Séquence" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sequence-1">Séquence 1</SelectItem>
            <SelectItem value="sequence-2">Séquence 2</SelectItem>
            <SelectItem value="sequence-3">Séquence 3</SelectItem>
            <SelectItem value="sequence-4">Séquence 4</SelectItem>
            <SelectItem value="sequence-5">Séquence 5</SelectItem>
            <SelectItem value="sequence-6">Séquence 6</SelectItem>
          </SelectContent>
        </Select>
         <Select defaultValue="trimestre-1">
          <SelectTrigger className="w-full md:w-[200px]">
            <SelectValue placeholder="Trimestre" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="trimestre-1">Trimestre 1</SelectItem>
            <SelectItem value="trimestre-2">Trimestre 2</SelectItem>
            <SelectItem value="trimestre-3">Trimestre 3</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card className="shadow-lg">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[250px]">Élève</TableHead>
                <TableHead className="text-center">Évaluation 1</TableHead>
                <TableHead className="text-center">Évaluation 2</TableHead>
                <TableHead className="text-center">Évaluation 3</TableHead>
                <TableHead className="w-[120px] text-center font-bold">Moyenne Séquence</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.map((student) => (
                <TableRow key={student.name}>
                  <TableCell className="font-medium">{student.name}</TableCell>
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
