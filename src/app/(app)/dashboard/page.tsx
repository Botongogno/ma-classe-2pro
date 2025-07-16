
'use client'

import React, { useState } from 'react'
import PageHeader from '@/components/page-header'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Book, Briefcase, Calendar, Clock, Home, Users } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const upcomingClasses = [
  { time: '07:30 - 09:30', subject: 'Littérature', class: 'Terminale A4', school: 'Lycée Bilingue de Mfou', color: 'bg-blue-100 text-blue-800' },
  { time: '10:00 - 12:00', subject: 'Langue Française', class: 'Seconde C', school: 'Lycée de Mballa 2', color: 'bg-red-100 text-red-800' },
  { time: '14:30 - 16:30', subject: 'Méthodologie', class: 'Première D', school: 'Lycée Bilingue de Mfou', color: 'bg-green-100 text-green-800' },
]

const stats = [
  { title: 'Établissements', value: '3', icon: Home },
  { title: 'Classes', value: '6', icon: Users },
  { title: 'Matières enseignées', value: '8', icon: Book },
  { title: 'Heures/semaine', value: '18', icon: Clock },
]

const quickLinks = [
  { href: '/classes', label: 'Gérer les Classes', icon: Users },
  { href: '/notes', label: 'Saisir les Notes', icon: Briefcase },
  { href: '/timetable', label: 'Voir l\'Emploi du temps', icon: Calendar },
]

export default function DashboardPage() {
    const [currentDate, setCurrentDate] = useState('')

    React.useEffect(() => {
        const today = new Date();
        const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        setCurrentDate(today.toLocaleDateString('fr-FR', options));
    }, []);

  return (
    <>
      <PageHeader title="Tableau de Bord" subtitle="Bienvenue sur votre espace de gestion scolaire." />
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
        {stats.map((stat) => (
          <Card key={stat.title} className="shadow-md hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <stat.icon className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-headline">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="font-headline text-xl flex items-center gap-2">
                <Calendar className="w-6 h-6 text-primary" />
                Prochains cours de Français
              </CardTitle>
              <CardDescription>
                {currentDate}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {upcomingClasses.map((item, index) => (
                  <li key={index} className={`p-4 rounded-lg flex items-center justify-between ${item.color} border-l-4 border-current`}>
                    <div className="flex items-center gap-4">
                        <div className="font-bold font-headline text-lg w-28">{item.time}</div>
                        <div>
                            <p className="font-semibold">{item.subject}</p>
                            <p className="text-sm">{item.class} - <span className="opacity-70">{item.school}</span></p>
                        </div>
                    </div>
                    <Button variant="ghost" size="icon" asChild>
                      <Link href="/timetable">
                        <ArrowRight className="w-5 h-5" />
                      </Link>
                    </Button>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="shadow-md">
             <CardHeader>
              <CardTitle className="font-headline text-xl">Accès Rapide</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col gap-3">
                    {quickLinks.map(link => (
                        <Link href={link.href} key={link.href} passHref>
                            <Button variant="outline" size="lg" className="w-full justify-start text-base py-6 hover:bg-primary/10 hover:border-primary">
                                <link.icon className="mr-3 h-5 w-5 text-primary"/>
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
