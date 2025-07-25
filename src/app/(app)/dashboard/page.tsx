
'use client'

import React, { useState, useMemo } from 'react'
import PageHeader from '@/components/page-header'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { ArrowRight, Book, Briefcase, Calendar, Clock, Home, Plus, Users } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { useAppContext } from '@/context/AppContext'

const upcomingClasses = [
  { time: '07:30 - 09:30', subject: 'Littérature', class: 'Terminale A4', school: 'Lycée Bilingue de Mfou', color: 'bg-blue-100 text-blue-800 border-blue-500' },
  { time: '10:00 - 12:00', subject: 'Langue Française', class: 'Seconde C', school: 'Lycée de Mballa 2', color: 'bg-red-100 text-red-800 border-red-500' },
  { time: '14:30 - 16:30', subject: 'Méthodologie', class: 'Première D', school: 'Lycée Bilingue de Mfou', color: 'bg-green-100 text-green-800 border-green-500' },
]

const quickLinks = [
  { href: '/classes', label: 'Gérer les Classes', icon: Users },
  { href: '/notes', label: 'Saisir les Notes', icon: Briefcase },
  { href: '/timetable', label: 'Voir l\'Emploi du temps', icon: Calendar },
]

export default function DashboardPage() {
  const { schools, classes, students } = useAppContext();
  const [currentDate, setCurrentDate] = useState('')

  React.useEffect(() => {
      const today = new Date();
      const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
      setCurrentDate(today.toLocaleDateString('fr-FR', options));
  }, []);

  const stats = useMemo(() => [
    { title: 'Établissements', value: schools.length, icon: Home },
    { title: 'Classes', value: classes.length, icon: Users },
    { title: 'Total Élèves', value: students.length, icon: Book },
    { title: 'Heures/semaine', value: '18', icon: Clock },
  ], [schools, classes, students]);

  return (
    <>
      <PageHeader title="Tableau de Bord" subtitle="Bienvenue sur votre espace de gestion scolaire." />
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
        {stats.map((stat) => (
          <Card key={stat.title} className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-headline">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <Card className="shadow-sm">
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
              <ul className="space-y-3">
                {upcomingClasses.map((item, index) => (
                  <li key={index} className={`p-3 rounded-lg flex items-center justify-between ${item.color} border-l-4`}>
                    <div className="flex items-center gap-4">
                        <div className="font-semibold font-headline text-md w-28">{item.time}</div>
                        <div>
                            <p className="font-semibold">{item.subject}</p>
                            <p className="text-sm">{item.class} - <span className="opacity-70">{item.school}</span></p>
                        </div>
                    </div>
                    <Button variant="ghost" size="icon" asChild className="text-muted-foreground">
                      <Link href="/timetable">
                        <Plus className="w-5 h-5" />
                      </Link>
                    </Button>
                  </li>
                ))}
              </ul>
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
