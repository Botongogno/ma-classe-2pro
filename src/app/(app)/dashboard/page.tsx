
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowRight, Building, Users, UserCheck, BookOpen, Presentation, Calendar } from 'lucide-react'
import PageHeader from '@/components/page-header'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'

const stats = [
  { title: 'Établissements', value: '3', icon: Building },
  { title: 'Classes', value: '6', icon: Users },
  { title: 'Élèves', value: '300+', icon: UserCheck },
];

const upcomingEvents = [
    { time: '07:30 - 09:30', class: 'Terminale A4 Esp', subject: 'Littérature', room: 'Salle 12' },
    { time: '10:00 - 12:00', class: 'Première C', subject: 'Langue Française', room: 'Salle 10' },
    { time: '13:00 - 15:00', class: '6ème', subject: 'Grammaire', room: 'Salle 8' },
    { time: '15:30 - 16:30', class: '3ème Espagnol', subject: 'Expression Écrite', room: 'Salle 12' },
]

export default function DashboardPage() {
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const today = new Date();
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    setCurrentDate(today.toLocaleDateString('fr-FR', options));
  }, []);

  return (
    <>
      <PageHeader title="Tableau de bord" />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
        {stats.map((stat) => (
          <Card key={stat.title} className="shadow-md hover:shadow-lg transition-shadow duration-300 border-l-4 border-primary">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <stat.icon className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold font-headline text-primary">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
            <Card className="shadow-md">
                <CardHeader>
                    <CardTitle className="font-headline">Prochains cours de Français</CardTitle>
                    <CardDescription>
                      {currentDate ? `Votre emploi du temps pour le ${currentDate}` : "Votre emploi du temps pour aujourd'hui."}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Heure</TableHead>
                                <TableHead>Classe</TableHead>
                                <TableHead>Matière</TableHead>
                                <TableHead>Salle</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {upcomingEvents.map((event, index) => (
                                <TableRow key={index}>
                                    <TableCell className="font-medium">{event.time}</TableCell>
                                    <TableCell>{event.class}</TableCell>
                                    <TableCell><Badge variant="secondary">{event.subject}</Badge></TableCell>
                                    <TableCell>{event.room}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-2">
            <Card className="shadow-md bg-accent/20 border-accent">
                <CardHeader>
                    <CardTitle className="font-headline text-accent-foreground">Accès rapide</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                     <Link href="/notes" passHref>
                        <Button variant="outline" className="w-full justify-start gap-4 text-lg py-6 bg-background hover:bg-secondary">
                            <BookOpen className="h-6 w-6 text-primary" /> Saisir des notes
                        </Button>
                     </Link>
                     <Link href="/roll-call" passHref>
                        <Button variant="outline" className="w-full justify-start gap-4 text-lg py-6 bg-background hover:bg-secondary">
                            <Presentation className="h-6 w-6 text-primary" /> Faire l'appel
                        </Button>
                     </Link>
                     <Link href="/timetable" passHref>
                        <Button variant="outline" className="w-full justify-start gap-4 text-lg py-6 bg-background hover:bg-secondary">
                            <Calendar className="h-6 w-6 text-primary" /> Voir l'emploi du temps
                        </Button>
                    </Link>
                </CardContent>
            </Card>
        </div>
      </div>
    </>
  )
}
