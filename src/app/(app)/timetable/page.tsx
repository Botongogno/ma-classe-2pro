
'use client'

import React, { useState, useMemo } from 'react'
import PageHeader from '@/components/page-header'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useAppContext } from '@/context/AppContext'
import { PlusCircle, Info } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'

const days = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
const timeSlots: string[] = [];
// Extend time slots from 7am to 10pm (22:00)
for (let h = 7; h < 22; h++) {
    timeSlots.push(`${h < 10 ? '0' : ''}${h}:00`);
    timeSlots.push(`${h < 10 ? '0' : ''}${h}:30`);
}

// TODO: Remplacer par une logique de gestion d'événements
const allEvents: any[] = []; 

export default function TimetablePage() {
  const { schools, classes, activeSchoolId } = useAppContext();
  
  const schoolClasses = useMemo(() => classes.filter(c => c.schoolId === activeSchoolId), [classes, activeSchoolId]);
  
  const [selectedClassId, setSelectedClassId] = useState<string>('all');
  
  const filteredEvents = useMemo(() => {
    return allEvents.filter(event => {
      const schoolMatch = activeSchoolId === null || event.schoolId === activeSchoolId;
      const classMatch = selectedClassId === 'all' || event.classId === selectedClassId;
      return schoolMatch && classMatch;
    });
  }, [activeSchoolId, selectedClassId]);

  if (!activeSchoolId) {
     return (
        <Card className="shadow-lg mt-8 text-center">
            <CardHeader>
                <CardTitle className="flex items-center justify-center gap-2"><Info className="w-6 h-6 text-primary"/> Aucun établissement actif</CardTitle>
            </CardHeader>
            <CardContent>
                <p>Veuillez vous rendre sur la page des établissements et en sélectionner un pour continuer.</p>
                <Button asChild className="mt-4">
                    <Link href="/schools">
                        Sélectionner un établissement
                    </Link>
                </Button>
            </CardContent>
        </Card>
      );
  }

  return (
    <>
      <PageHeader title="Emploi du temps (Français)">
        <div className="flex flex-col sm:flex-row gap-2">
            <Select value={selectedClassId} onValueChange={setSelectedClassId} disabled={schoolClasses.length === 0}>
                <SelectTrigger className="w-full sm:w-[220px]">
                    <SelectValue placeholder="Filtrer par classe" />
                </SelectTrigger>
                <SelectContent>
                     <SelectItem value="all">Toutes les classes</SelectItem>
                     {schoolClasses.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                </SelectContent>
            </Select>
            <Button disabled>
              <PlusCircle className="mr-2"/>
              Ajouter un cours
            </Button>
        </div>
      </PageHeader>
      <div className="bg-card rounded-lg shadow-lg border border-border h-[75vh] overflow-auto">
        <div className="grid grid-cols-[60px,repeat(6,minmax(180px,1fr))] relative">
          {/* Header row */}
          <div className="sticky top-0 left-0 bg-card z-30 border-b border-r border-border"></div>
          {days.map(day => (
            <div key={day} className="sticky top-0 p-2 text-center font-bold font-headline text-primary border-b border-r last:border-r-0 border-border bg-card z-20">
              {day}
            </div>
          ))}

          {/* Time column */}
          <div className="row-start-2 sticky left-0 bg-card z-20 border-r border-border">
             {timeSlots.map((time, i) => (
                <div key={time} className={`h-[2rem] relative text-right text-xs pr-2 text-muted-foreground ${i % 2 === 0 ? 'border-b border-border' : 'border-b border-border border-dashed'}`}>
                    {i % 2 === 0 && <span className="absolute -top-2 right-2">{time}</span>}
                </div>
            ))}
          </div>

          {/* Events grid */}
          <div className="row-start-2 col-start-2 col-span-6 grid grid-cols-6 relative">
            {/* Background grid lines */}
            {days.map((day) => (
              <div key={day} className="border-r last:border-r-0 border-border">
                {timeSlots.map((_, i) => (
                  <div key={i} className={`h-[2rem] ${i % 2 === 0 ? 'border-b border-border' : 'border-b border-border border-dashed'}`}></div>
                ))}
              </div>
            ))}
            
            {/* Message if no events */}
            {filteredEvents.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center col-span-6">
                <div className="text-center text-muted-foreground">
                  <p>Aucun cours programmé.</p>
                  <p className="text-sm">Cliquez sur "Ajouter un cours" pour commencer.</p>
                </div>
              </div>
            )}

            {/* TODO: Add event rendering logic here when data is available */}
          </div>
        </div>
      </div>
    </>
  )
}
