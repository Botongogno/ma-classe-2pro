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
  timeSlots.push(`${h < 10 ? '0' : ''}${h}:00`);
  timeSlots.push(`${h < 10 ? '0' : ''}${h}:30`);
}


const events = [
  { day: 'Lundi', start: '07:30', end: '09:30', class: 'Terminale A4', subject: 'Littérature', room: '12', color: 'bg-blue-200 border-blue-400' },
  { day: 'Lundi', start: '10:00', end: '12:00', class: 'Seconde C', subject: 'Langue Française', room: '8', color: 'bg-red-200 border-red-400' },
  { day: 'Lundi', start: '14:30', end: '16:30', class: 'Première D', subject: 'Méthodologie', room: '15', color: 'bg-green-200 border-green-400' },
  { day: 'Mardi', start: '07:30', end: '09:30', class: 'Terminale A4', subject: 'Littérature', room: '12', color: 'bg-purple-200 border-purple-400' },
  { day: 'Mardi', start: '13:30', end: '15:30', class: '6ème Bilingue', subject: 'Lecture expliquée', room: '3', color: 'bg-yellow-200 border-yellow-400' },
  { day: 'Mercredi', start: '07:30', end: '09:30', class: '3ème Espagnol', subject: 'Grammaire', room: 'Labo 1', color: 'bg-indigo-200 border-indigo-400' },
  { day: 'Jeudi', start: '10:00', end: '12:00', class: 'Première A4', subject: 'Méthodologie', room: '23', color: 'bg-pink-200 border-pink-400' },
  { day: 'Vendredi', start: '07:30', end: '09:30', class: 'Seconde C', subject: 'Langue Française', room: '8', color: 'bg-teal-200 border-teal-400' },
  { day: 'Samedi', start: '07:30', end: '09:30', class: 'Terminale A4', subject: 'Expression Écrite', room: 'Amphi', color: 'bg-gray-300 border-gray-500' },
];

function timeToMinutes(time: string) {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
}

export default function TimetablePage() {
  const startHour = 7;
  const endHour = 22;
  const hourHeight = 3.5; // rem

  return (
    <>
      <PageHeader title="Emploi du temps (Français)">
        <div className="flex gap-2">
            <Select defaultValue="terminale-a4">
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Classe" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="terminale-a4">Terminale A4</SelectItem>
                    <SelectItem value="seconde-c">Seconde C</SelectItem>
                    <SelectItem value="premiere-d">Première D</SelectItem>
                </SelectContent>
            </Select>
        </div>
      </PageHeader>
      <div className="bg-card rounded-lg shadow-lg p-4 border border-border overflow-x-auto">
        <div className="grid grid-cols-[auto,repeat(6,minmax(150px,1fr))] text-center font-bold font-headline text-primary">
          <div className="p-2 sticky left-0 bg-card z-10"></div>
          {days.map(day => <div key={day} className="p-2 border-b-2 border-primary">{day}</div>)}
        </div>
        <div className="relative grid grid-cols-[auto,repeat(6,minmax(150px,1fr))]">
          <div className="col-start-1 sticky left-0 bg-card z-10">
            {timeSlots.filter(t => t.endsWith(':00')).map(time => (
                <div key={time} className="h-[7rem] text-right text-sm text-muted-foreground border-r pr-2 pt-[-0.5rem] -mt-2">
                    {time}
                </div>
            ))}
          </div>
          
          {days.map((day, dayIndex) => (
             <div key={day} className="relative col-start-auto" style={{ gridColumn: dayIndex + 2 }}>
                 {events.filter(e => e.day === day).map(event => {
                    const top = ((timeToMinutes(event.start) - timeToMinutes('07:00')) / 60) * (hourHeight * 2);
                    const height = ((timeToMinutes(event.end) - timeToMinutes(event.start)) / 60) * (hourHeight * 2);
                    return (
                        <div key={event.subject + event.start} className={`absolute w-[calc(100%-0.5rem)] p-2 rounded-lg border text-left flex flex-col justify-between ${event.color} overflow-hidden ml-1`} style={{ top: `${top}rem`, height: `${height}rem` }}>
                           <div>
                                <p className="font-bold text-sm text-gray-800">{event.subject}</p>
                                <p className="text-xs text-gray-600">{event.class}</p>
                           </div>
                           <div className="flex justify-between items-end">
                             <Badge variant="default" className="bg-white text-gray-700">S. {event.room}</Badge>
                             <p className="text-xs font-mono text-gray-600">{event.start}-{event.end}</p>
                           </div>
                        </div>
                    )
                 })}
             </div>
          ))}

          {/* Grid lines */}
          <div className="col-start-2 col-span-6 grid grid-cols-6 h-full">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="border-r h-full">
                {timeSlots.map((_, j) => (
                   <div key={j} className={`h-[3.5rem] ${j % 2 === 0 ? 'border-b' : 'border-b border-dashed'}`}></div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
