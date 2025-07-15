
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
import { Badge } from '@/components/ui/badge'

const days = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
const timeSlots: string[] = [];
for (let h = 7; h < 22; h++) {
  if (h === 7) {
    timeSlots.push(`07:30`);
  } else {
    timeSlots.push(`${h < 10 ? '0' : ''}${h}:00`);
    timeSlots.push(`${h < 10 ? '0' : ''}${h}:30`);
  }
}

const allEvents = [
  { day: 'Lundi', start: '07:30', end: '09:30', establishment: 'Lycée Bilingue de Mfou', class: 'Terminale A4', subject: 'Littérature', room: '12', color: 'bg-blue-100 border-blue-300 text-blue-800' },
  { day: 'Lundi', start: '10:00', end: '12:00', establishment: 'Lycée de Mballa 2', class: 'Seconde C', subject: 'Langue Française', room: '8', color: 'bg-red-100 border-red-300 text-red-800' },
  { day: 'Lundi', start: '14:30', end: '16:30', establishment: 'Lycée Bilingue de Mfou', class: 'Première D', subject: 'Méthodologie', room: '15', color: 'bg-green-100 border-green-300 text-green-800' },
  { day: 'Mardi', start: '07:30', end: '09:30', establishment: 'Lycée Bilingue de Mfou', class: 'Terminale A4', subject: 'Littérature', room: '12', color: 'bg-purple-100 border-purple-300 text-purple-800' },
  { day: 'Mardi', start: '13:30', end: '15:30', establishment: 'CETIC de Ngoas', class: '1ère Année ESF', subject: 'Grammaire', room: '3', color: 'bg-yellow-100 border-yellow-300 text-yellow-800' },
  { day: 'Mercredi', start: '07:30', end: '09:30', establishment: 'CETIC de Ngoas', class: '3ème Année MEB', subject: 'Expression Écrite', room: 'Labo 1', color: 'bg-indigo-100 border-indigo-300 text-indigo-800' },
  { day: 'Jeudi', start: '10:00', end: '12:00', establishment: 'Lycée de Mballa 2', class: 'Première A4', subject: 'Méthodologie', room: '23', color: 'bg-pink-100 border-pink-300 text-pink-800' },
  { day: 'Vendredi', start: '07:30', end: '09:30', establishment: 'Lycée de Mballa 2', class: 'Seconde C', subject: 'Langue Française', room: '8', color: 'bg-teal-100 border-teal-300 text-teal-800' },
  { day: 'Samedi', start: '07:30', end: '09:30', establishment: 'Lycée Bilingue de Mfou', class: 'Terminale A4', subject: 'Expression Écrite', room: 'Amphi', color: 'bg-gray-200 border-gray-400 text-gray-800' },
];


const establishments = [
    { value: 'all', label: 'Tous les établissements' },
    { value: 'Lycée Bilingue de Mfou', label: 'Lycée Bilingue de Mfou' },
    { value: 'Lycée de Mballa 2', label: 'Lycée de Mballa 2' },
    { value: 'CETIC de Ngoas', label: 'CETIC de Ngoas' },
]

const classes = [
    { value: 'all', label: 'Toutes les classes' },
    { value: 'Terminale A4', label: 'Terminale A4' },
    { value: 'Seconde C', label: 'Seconde C' },
    { value: 'Première D', label: 'Première D' },
    { value: '1ère Année ESF', label: '1ère Année ESF' },
    { value: '3ème Année MEB', label: '3ème Année MEB' },
]


function timeToMinutes(time: string) {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
}

export default function TimetablePage() {
  const [selectedEstablishment, setSelectedEstablishment] = useState('all');
  const [selectedClass, setSelectedClass] = useState('all');

  const startHour = 7;
  const hourHeight = 4; // rem, increased for more space

  const filteredEvents = useMemo(() => {
    return allEvents.filter(event => {
      const establishmentMatch = selectedEstablishment === 'all' || event.establishment === selectedEstablishment;
      const classMatch = selectedClass === 'all' || event.class === selectedClass;
      return establishmentMatch && classMatch;
    });
  }, [selectedEstablishment, selectedClass]);


  return (
    <>
      <PageHeader title="Emploi du temps (Français)">
        <div className="flex flex-col sm:flex-row gap-2">
            <Select value={selectedEstablishment} onValueChange={setSelectedEstablishment}>
                <SelectTrigger className="w-full sm:w-[220px]">
                    <SelectValue placeholder="Établissement" />
                </SelectTrigger>
                <SelectContent>
                    {establishments.map(e => <SelectItem key={e.value} value={e.value}>{e.label}</SelectItem>)}
                </SelectContent>
            </Select>
            <Select value={selectedClass} onValueChange={setSelectedClass}>
                <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="Classe" />
                </SelectTrigger>
                <SelectContent>
                     {classes.map(c => <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>)}
                </SelectContent>
            </Select>
        </div>
      </PageHeader>
      <div className="bg-card rounded-lg shadow-lg p-4 border border-border overflow-x-auto">
        <div className="grid grid-cols-[auto,repeat(6,minmax(180px,1fr))] text-center font-bold font-headline text-primary">
          <div className="p-2 sticky left-0 bg-card z-20"></div>
          {days.map(day => <div key={day} className="p-2 border-b-2 border-primary">{day}</div>)}
        </div>
        <div className="relative grid grid-cols-[auto,repeat(6,minmax(180px,1fr))]">
          <div className="col-start-1 sticky left-0 bg-card z-20">
             {timeSlots.filter((t, i) => i % 2 === 0).map(time => (
                <div key={time} className="h-[8rem] relative text-right text-sm text-muted-foreground border-r pr-2">
                    <span className="absolute -top-2 right-2">{time}</span>
                </div>
            ))}
          </div>
          
          <div className="col-start-2 col-span-6 grid grid-cols-6 h-full z-10">
            {days.map((day, dayIndex) => (
             <div key={day} className="relative col-start-auto border-r" style={{ gridColumn: dayIndex + 1 }}>
                 {filteredEvents.filter(e => e.day === day).map(event => {
                    const top = ((timeToMinutes(event.start) - timeToMinutes('07:30')) / 60) * (hourHeight * 2);
                    const height = ((timeToMinutes(event.end) - timeToMinutes(event.start)) / 60) * (hourHeight * 2);
                    return (
                        <div key={event.subject + event.start} className={`absolute w-[calc(100%-0.5rem)] p-3 rounded-lg border text-left flex flex-col justify-between ${event.color} overflow-hidden ml-1 shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-200`} style={{ top: `${top}rem`, height: `${height}rem` }}>
                           <div>
                                <p className="font-bold">{event.subject}</p>
                                <p className="text-sm font-medium">{event.class}</p>
                                <p className="text-xs opacity-75">{event.establishment}</p>
                           </div>
                           <div className="flex justify-between items-end mt-2">
                             <Badge variant="default" className="bg-white/70 backdrop-blur-sm text-gray-700 text-xs">Salle {event.room}</Badge>
                             <p className="text-xs font-mono font-semibold">{event.start}-{event.end}</p>
                           </div>
                        </div>
                    )
                 })}
             </div>
            ))}
          </div>

          {/* Grid lines */}
          <div className="col-start-2 col-span-6 grid grid-cols-6 h-full pointer-events-none">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className={`${i < 5 ? 'border-r' : ''}`}>
                {timeSlots.map((_, j) => (
                   <div key={j} className={`h-[4rem] ${j % 2 === 0 ? 'border-b' : 'border-b border-dashed'}`}></div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
