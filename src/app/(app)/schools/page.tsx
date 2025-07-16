import PageHeader from '@/components/page-header'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { PlusCircle, Edit, Trash2, Users, Building, MapPin } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const schools = [
  {
    name: 'Lycée Bilingue de Yaoundé',
    type: 'Lycée public',
    address: 'BP 10, Yaoundé, Cameroun',
    students: 2500,
    classes: 60,
    image: 'https://placehold.co/600x400',
    hint: 'school campus'
  },
  {
    name: 'Collège Vogt',
    type: 'Collège privé catholique',
    address: 'BP 765, Yaoundé, Cameroun',
    students: 1800,
    classes: 50,
    image: 'https://placehold.co/600x400',
    hint: 'classic building'
  },
  {
    name: 'Lycée Leclerc',
    type: 'Lycée public',
    address: 'BP 101, Yaoundé, Cameroun',
    students: 3000,
    classes: 70,
    image: 'https://placehold.co/600x400',
    hint: 'modern building'
  }
]

export default function SchoolsPage() {
  return (
    <>
      <PageHeader title="Établissements">
        <Button asChild>
          <Link href="/schools/new">
            <PlusCircle className="mr-2" />
            Ajouter un établissement
          </Link>
        </Button>
      </PageHeader>

      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
        {schools.map((school) => (
          <Card key={school.name} className="flex flex-col overflow-hidden shadow-lg hover:scale-[1.02] transition-transform duration-300">
            <div className="relative h-48 w-full">
              <Image src={school.image} alt={`Photo de ${school.name}`} layout="fill" objectFit="cover" data-ai-hint={school.hint} />
            </div>
            <CardHeader>
              <CardTitle className="font-headline text-2xl text-primary">{school.name}</CardTitle>
              <CardDescription className="flex items-center gap-2 pt-1">
                <Building className="h-4 w-4"/>{school.type}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="flex items-center text-sm text-muted-foreground mb-4 gap-2">
                <MapPin className="h-4 w-4" /> 
                {school.address}
              </div>
              <Separator />
              <div className="flex justify-around pt-4">
                <div className="text-center">
                  <p className="font-bold font-headline text-2xl text-primary">{school.students}</p>
                  <p className="text-xs text-muted-foreground">ÉLÈVES</p>
                </div>
                <div className="text-center">
                  <p className="font-bold font-headline text-2xl text-primary">{school.classes}</p>
                  <p className="text-xs text-muted-foreground">CLASSES</p>
                </div>
              </div>
            </CardContent>
            <CardFooter className="bg-muted/50 p-3 flex justify-end gap-2">
              <Button variant="ghost" size="sm">
                <Edit className="h-4 w-4 mr-1" />
                Modifier
              </Button>
              <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive hover:bg-destructive/10">
                <Trash2 className="h-4 w-4 mr-1" />
                Supprimer
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </>
  )
}
