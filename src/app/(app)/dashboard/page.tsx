
'use client'

import React, { useState, useMemo } from 'react'
import PageHeader from '@/components/page-header'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { ArrowRight, Book, Briefcase, Calendar, Clock, Home, Info, Plus, Users, CheckSquare } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { useAppContext } from '@/context/AppContext'
import CoverageTracker from '@/components/coverage-tracker'

const quickLinks = [
  { href: '/classes/new', label: 'Créer une Classe', icon: Plus },
  { href: '/students', label: 'Gérer les Élèves', icon: Users },
  { href: '/notes', label: 'Saisir les Notes', icon: Briefcase },
  { href: '/timetable', label: 'Voir l\'Emploi du temps', icon: Calendar },
]

export default function DashboardPage() {
  const { schools, classes, students, activeSchoolId, events } = useAppContext();
  const [currentDate, setCurrentDate] = useState('')

  React.useEffect(() => {
      const today = new Date();
      const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
      setCurrentDate(today.toLocaleDateString('fr-FR', options));
  }, []);

  const totalWeeklyHours = useMemo(() => {
    if (!activeSchoolId) return 0;

    const timeToMinutes = (time: string) => {
        const [hours, minutes] = time.split(':').map(Number);
        return hours * 60 + minutes;
    };

    const totalMinutes = events
      .filter(event => event.schoolId === activeSchoolId)
      .reduce((acc, event) => {
        const duration = timeToMinutes(event.endTime) - timeToMinutes(event.startTime);
        return acc + duration;
      }, 0);

    return (totalMinutes / 60).toFixed(1);
  }, [events, activeSchoolId]);

  const stats = useMemo(() => [
    { title: 'Établissements', value: schools.length, icon: Home, href: '/schools' },
    { title: 'Classes', value: classes.filter(c => c.schoolId === activeSchoolId).length, icon: Users, href: '/classes' },
    { title: 'Total Élèves', value: students.filter(s => classes.some(c => c.id === s.classId && c.schoolId === activeSchoolId)).length, icon: Book, href: '/students' },
    { title: 'Heures/semaine', value: totalWeeklyHours, icon: Clock, href: '/timetable' },
  ], [schools, classes, students, activeSchoolId, totalWeeklyHours]);

  return (
    <>
      <PageHeader title="Tableau de Bord" subtitle="Bienvenue sur votre espace de gestion scolaire.">
          <div className="text-sm text-muted-foreground font-semibold border-l-2 pl-2 border-primary">
              Département de Français
          </div>
      </PageHeader>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
        {stats.map((stat) => (
          <Link href={stat.href} key={stat.title}>
            <Card className="shadow-sm hover:bg-muted/50 transition-colors">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                <stat.icon className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold font-headline">{stat.value}</div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

       <Card className="shadow-sm mb-6">
        <CardHeader>
          <CardTitle className="font-headline text-lg flex items-center gap-2">
            <CheckSquare className="w-5 h-5 text-primary" />
            Taux de Couverture du Programme Annuel
          </CardTitle>
          <CardDescription>
            Suivez votre avancement dans le programme pour chaque classe de l'établissement actif.
          </CardDescription>
        </CardHeader>
        <CardContent>
            {activeSchoolId ? <CoverageTracker /> : (
                <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-full py-8">
                    <Info className="w-8 h-8 mb-4"/>
                    <p className="font-semibold">Aucun établissement actif sélectionné.</p>
                    <p className="text-sm">Veuillez sélectionner un établissement pour voir le suivi du programme.</p>
                     <Button asChild variant="secondary" className="mt-4">
                        <Link href="/schools">
                            Sélectionner un établissement
                        </Link>
                    </Button>
                </div>
            )}
        </CardContent>
      </Card>


      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <Card className="shadow-sm h-full">
            <CardHeader>
              <CardTitle className="font-headline text-lg flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Prochains cours
              </CardTitle>
              <CardDescription>
                Aujourd'hui, {currentDate}
              </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-full py-8">
                    <Info className="w-8 h-8 mb-4"/>
                    <p className="font-semibold">Aucun cours programmé pour aujourd'hui.</p>
                    <p className="text-sm">Configurez votre emploi du temps pour voir vos prochains cours ici.</p>
                     <Button asChild variant="secondary" className="mt-4">
                        <Link href="/timetable">
                            Aller à l'emploi du temps
                        </Link>
                    </Button>
                </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card className="shadow-sm">
             <CardHeader>
              <CardTitle className="font-headline text-lg">Accès Rapide</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col gap-3">
                    {quickLinks.map(link => (
                        <Link href={link.href} key={link.href} passHref>
                            <Button variant="outline" size="lg" className="w-full justify-start text-sm py-5 hover:bg-muted/50">
                                <link.icon className="mr-3 h-4 w-4 text-primary"/>
                                {link.label}
                            </Button>
                        </Link>
                    ))}
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}
