import PageHeader from '@/components/page-header'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from '@/components/ui/badge'

const days = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"];
const timeSlots = [
  "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00",
];

const events = [
  { day: 'Lundi', start: '09:00', end: '11:00', class: 'Terminale G2', subject: 'Mathématiques', room: '101', color: 'bg-blue-200 border-blue-400' },
  { day: 'Lundi', start: '11:00', end: '12:00', class: 'Seconde 1', subject: 'Français', room: '102', color: 'bg-red-200 border-red-400' },
  { day: 'Lundi', start: '14:00', end: '16:00', class: 'Première STMG', subject: 'Éco-Droit', room: '203', color: 'bg-green-200 border-green-400' },
  { day: 'Mardi', start: '08:00', end: '10:00', class: 'Terminale G2', subject: 'Philosophie', room: '101', color: 'bg-purple-200 border-purple-400' },
  { day: 'Mardi', start: '10:00', end: '12:00', class: 'Seconde 1', subject: 'Histoire-Géo', room: '102', color: 'bg-yellow-200 border-yellow-400' },
  { day: 'Mercredi', start: '09:00', end: '11:00', class: 'Terminale G2', subject: 'Physique', room: 'Labo 1', color: 'bg-indigo-200 border-indigo-400' },
  { day: 'Jeudi', start: '10:00', end: '12:00', class: 'Première STMG', subject: 'Management', room: '203', color: 'bg-pink-200 border-pink-400' },
  { day: 'Jeudi', start: '14:00', end: '17:00', class: 'Terminale G2', subject: 'Tronc Commun', room: 'Amphi', color: 'bg-gray-300 border-gray-500' },
  { day: 'Vendredi', start: '08:00', end: '10:00', class: 'Seconde 1', subject: 'Anglais', room: '105', color: 'bg-teal-200 border-teal-400' },
];

export default function TimetablePage() {
  return (
    <>
      <PageHeader title="Emploi du temps">
        <div className="flex gap-2">
            <Select defaultValue="terminale-g2">
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Classe" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="terminale-g2">Terminale G2</SelectItem>
                    <SelectItem value="seconde-1">Seconde 1</SelectItem>
                    <SelectItem value="premiere-stmg">Première STMG</SelectItem>
                </SelectContent>
            </Select>
        </div>
      </PageHeader>
      <div className="bg-card rounded-lg shadow-lg p-4 border border-border">
        <div className="grid grid-cols-[auto,1fr,1fr,1fr,1fr,1fr] text-center font-bold font-headline text-primary">
          <div className="p-2"></div>
          {days.map(day => <div key={day} className="p-2 border-b-2 border-primary">{day}</div>)}
        </div>
        <div className="grid grid-cols-[auto,1fr,1fr,1fr,1fr,1fr] grid-rows-10">
          {timeSlots.map(time => (
            <div key={time} className="col-start-1 row-start-auto p-2 text-right text-sm text-muted-foreground border-r">{time}</div>
          ))}
          {days.map((day, dayIndex) => (
             <div key={day} className="relative" style={{ gridColumn: dayIndex + 2, gridRow: '1 / span 10' }}>
                 {events.filter(e => e.day === day).map(event => {
                    const startRow = timeSlots.indexOf(event.start) + 1;
                    const endRow = timeSlots.indexOf(event.end) + 1;
                    return (
                        <div key={event.subject + event.start} className={`absolute w-full p-2 rounded-lg border text-left flex flex-col justify-between ${event.color} overflow-hidden`} style={{ top: `calc(${startRow-1} * 3.5rem)`, height: `calc(${(endRow - startRow)} * 3.5rem)` }}>
                           <div>
                                <p className="font-bold text-sm text-gray-800">{event.subject}</p>
                                <p className="text-xs text-gray-600">{event.class}</p>
                           </div>
                           <div className="flex justify-between items-end">
                             <Badge variant="default" className="bg-white text-gray-700">{event.room}</Badge>
                             <p className="text-xs font-mono text-gray-600">{event.start}-{event.end}</p>
                           </div>
                        </div>
                    )
                 })}
             </div>
          ))}
          {Array.from({ length: 5 * 10 }).map((_, i) => (
            <div key={i} className="border-r border-b h-14"></div>
          ))}
        </div>
      </div>
    </>
  )
}
