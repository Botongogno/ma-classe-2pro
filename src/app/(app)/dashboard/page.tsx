'use client'

import React from 'react'
import Link from 'next/link'
import {
  Users,
  GraduationCap,
  CalendarCheck,
  FileText,
  ClipboardCheck,
  UserPlus,
  FileStack,
  ArrowRight,
  RefreshCw,
  Plus,
  Pencil,
  ClipboardList,
} from 'lucide-react'

import PageHeader from '@/components/page-header'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const stats = [
  {
    title: 'Total Élèves',
    value: '1,247',
    icon: GraduationCap,
    change: '+12% depuis le mois dernier',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
  },
  {
    title: 'Classes Actives',
    value: '32',
    icon: Users,
    change: 'Réparties sur 3 cycles',
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
  },
  {
    title: 'Taux de Présence',
    value: '92.5%',
    icon: CalendarCheck,
    change: 'Séquence 1',
    iconBg: 'bg-yellow-100',
    iconColor: 'text-yellow-600',
  },
  {
    title: 'Bulletins Générés',
    value: '856',
    icon: FileText,
    change: 'Séquence 1 - Trimestre 1',
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
  },
]

const recentActivities = [
  {
    icon: ClipboardCheck,
    text: 'Notes saisies pour 6ème A - Mathématiques',
    details: 'Il y a 2 heures • Prof. Nguyen',
    iconBg: 'bg-green-100 text-green-600',
  },
  {
    icon: UserPlus,
    text: 'Nouvel élève inscrit en 3ème C',
    details: 'Il y a 4 heures • Secrétariat',
    iconBg: 'bg-blue-100 text-blue-600',
  },
  {
    icon: FileStack,
    text: 'Bulletins générés pour Terminale ES',
    details: 'Il y a 6 heures • Système',
    iconBg: 'bg-purple-100 text-purple-600',
  },
]

const quickActions = [
    { href: '/students/new', label: 'Nouvel Élève', icon: Plus, variant: 'default' as const, className: 'bg-blue-500 hover:bg-blue-600' },
    { href: '/notes', label: 'Saisir Notes', icon: Pencil, variant: 'default' as const, className: 'bg-green-600 hover:bg-green-700' },
    { href: '/roll-call', label: 'Prendre Présences', icon: ClipboardList, variant: 'default' as const, className: 'bg-yellow-500 hover:bg-yellow-600 text-black' },
    { href: '/bulletins', label: 'Générer Bulletins', icon: FileText, variant: 'default' as const, className: 'bg-purple-500 hover:bg-purple-600' },
]


export default function DashboardPage() {
  return (
    <>
      <PageHeader title="Tableau de Bord" subtitle="Lycée Bilingue de Yaoundé - Année Scolaire 2024-2025">
        <Button>
          <RefreshCw />
          Synchroniser
        </Button>
      </PageHeader>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        {stats.map((stat, index) => (
          <Card key={index} className="shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="pb-4">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.change}</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.iconBg}`}>
                <stat.icon className={`h-6 w-6 ${stat.iconColor}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Activité Récente</CardTitle>
              <Button variant="link" size="sm" asChild>
                <Link href="#">
                  Voir tout <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <li key={index} className="flex items-center gap-4">
                    <div className={`p-3 rounded-full ${activity.iconBg}`}>
                      <activity.icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{activity.text}</p>
                      <p className="text-sm text-muted-foreground">{activity.details}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-2">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Actions Rapides</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {quickActions.map((action) => (
                 <Link href={action.href} passHref key={action.label}>
                    <Button variant={action.variant} size="lg" className={`w-full justify-start text-base py-6 ${action.className}`}>
                        <action.icon className="h-5 w-5 mr-3" /> {action.label}
                    </Button>
                 </Link>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}
