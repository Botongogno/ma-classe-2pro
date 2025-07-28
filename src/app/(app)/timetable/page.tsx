
'use client'

import React, { useState, useMemo, useCallback, useEffect } from 'react'
import PageHeader from '@/components/page-header'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useAppContext, TimetableEvent, Class } from '@/context/AppContext'
import { PlusCircle, Info, Trash2, Edit } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger, DialogClose } from '@/components/ui/dialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { useToast } from '@/hooks/use-toast'


const days = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
const timeSlots: string[] = [];
for (let h = 7; h < 22; h++) {
    timeSlots.push(`${h < 10 ? '0' : ''}${h}:00`);
    timeSlots.push(`${h < 10 ? '0' : ''}${h}:30`);
}
const timeToMinutes = (time: string) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

const eventSchema = z.object({
  classIds: z.array(z.string()).min(1, "Veuillez sélectionner au moins une classe."),
  day: z.string().min(1, "Veuillez sélectionner un jour."),
  startTime: z.string().min(1, "Veuillez sélectionner une heure de début."),
  endTime: z.string().min(1, "Veuillez sélectionner une heure de fin."),
  label: z.string().min(1, "Veuillez entrer un libellé pour le cours."),
}).refine(data => timeToMinutes(data.startTime) < timeToMinutes(data.endTime), {
  message: "L'heure de fin doit être après l'heure de début.",
  path: ["endTime"],
});

type EventFormData = z.infer<typeof eventSchema>;


function EventFormDialog({ trigger, eventToEdit, onSave }: { trigger: React.ReactNode, eventToEdit?: TimetableEvent, onSave: (id: string | null, data: EventFormData) => boolean }) {
  const { classes, activeSchoolId } = useAppContext();
  const schoolClasses = useMemo(() => classes.filter(c => c.schoolId === activeSchoolId), [classes, activeSchoolId]);
  const [open, setOpen] = useState(false);

  const { control, handleSubmit, register, formState: { errors }, reset } = useForm<EventFormData>({
    resolver: zodResolver(eventSchema),
    defaultValues: eventToEdit ? {
        ...eventToEdit
    } : {
      classIds: [],
      day: '',
      startTime: '',
      endTime: '',
      label: ''
    }
  });

  useEffect(() => {
    if (open) {
      reset(eventToEdit ? {
        ...eventToEdit
      } : {
        classIds: [],
        day: '',
        startTime: '',
        endTime: '',
        label: ''
      });
    }
  }, [open, eventToEdit, reset]);

  const onSubmit = (data: EventFormData) => {
    const success = onSave(eventToEdit?.id || null, data);
    if (success) {
      setOpen(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{eventToEdit ? 'Modifier le cours' : 'Ajouter un nouveau cours'}</DialogTitle>
          <DialogDescription>
            Sélectionnez les classes, l'horaire et le libellé du cours.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label>Classe(s)</Label>
            <Controller
              name="classIds"
              control={control}
              render={({ field }) => (
                <MultiSelect
                  options={schoolClasses.map(c => ({ value: c.id, label: c.name }))}
                  selected={field.value}
                  onChange={field.onChange}
                  className="w-full"
                />
              )}
            />
            {errors.classIds && <p className="text-sm text-destructive mt-1">{errors.classIds.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="day">Jour</Label>
              <Controller
                name="day"
                control={control}
                render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger id="day"><SelectValue placeholder="Choisir un jour" /></SelectTrigger>
                    <SelectContent>
                      {days.map(day => <SelectItem key={day} value={day}>{day}</SelectItem>)}
                    </SelectContent>
                  </Select>
                )}
               />
              {errors.day && <p className="text-sm text-destructive mt-1">{errors.day.message}</p>}
            </div>
             <div>
              <Label htmlFor="label">Libellé</Label>
              <Input id="label" {...register('label')} placeholder="Ex: Grammaire" />
              {errors.label && <p className="text-sm text-destructive mt-1">{errors.label.message}</p>}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="startTime">Début</Label>
              <Controller
                name="startTime"
                control={control}
                render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger id="startTime"><SelectValue placeholder="Choisir" /></SelectTrigger>
                    <SelectContent>{timeSlots.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                  </Select>
                )}
              />
              {errors.startTime && <p className="text-sm text-destructive mt-1">{errors.startTime.message}</p>}
            </div>
            <div>
              <Label htmlFor="endTime">Fin</Label>
               <Controller
                name="endTime"
                control={control}
                render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger id="endTime"><SelectValue placeholder="Choisir" /></SelectTrigger>
                    <SelectContent>{timeSlots.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                  </Select>
                )}
              />
               {errors.endTime && <p className="text-sm text-destructive mt-1">{errors.endTime.message}</p>}
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Annuler</Button></DialogClose>
            <Button type="submit">Enregistrer</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

function MultiSelect({ options, selected, onChange, className }: {
  options: { value: string, label: string }[],
  selected: string[],
  onChange: (selected: string[]) => void,
  className?: string
}) {
  const [open, setOpen] = useState(false)
  const selectedLabels = options.filter(opt => selected.includes(opt.value)).map(opt => opt.label).join(', ')

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn(`w-full justify-between ${selected.length > 0 ? '' : 'text-muted-foreground'}`)}
        >
          <span className="truncate">{selected.length > 0 ? selectedLabels : "Sélectionner une ou plusieurs classes"}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
        <Command>
          <CommandInput placeholder="Rechercher une classe..." />
          <CommandList>
            <CommandEmpty>Aucune classe trouvée.</CommandEmpty>
            <CommandGroup>
              {options.map((option) => (
                <CommandItem
                  key={option.value}
                  onSelect={() => {
                    const newSelected = selected.includes(option.value)
                      ? selected.filter((item) => item !== option.value)
                      : [...selected, option.value];
                    onChange(newSelected);
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      selected.includes(option.value) ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {option.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}


export default function TimetablePage() {
  const { classes, activeSchoolId, events, addEvent, updateEvent, deleteEvent, hasConflict } = useAppContext();
  const { toast } = useToast();
  
  const schoolClasses = useMemo(() => classes.filter(c => c.schoolId === activeSchoolId), [classes, activeSchoolId]);
  
  const [selectedClassId, setSelectedClassId] = useState<string>('all');
  
  const filteredEvents = useMemo(() => {
    return events.filter(event => {
      if (activeSchoolId === null) return false;
      const schoolMatch = event.schoolId === activeSchoolId;
      if (!schoolMatch) return false;
      const classMatch = selectedClassId === 'all' || event.classIds.includes(selectedClassId);
      return classMatch;
    });
  }, [activeSchoolId, selectedClassId, events]);

  const handleSaveEvent = (id: string | null, data: EventFormData) => {
    if (activeSchoolId && hasConflict({ ...data, schoolId: activeSchoolId, id: id || ''})) {
        toast({
            variant: 'destructive',
            title: 'Conflit d\'horaire détecté',
            description: 'Un autre cours est déjà programmé sur ce créneau. Veuillez choisir un autre horaire.',
        });
        return false;
    }
    
    if (id) {
      updateEvent(id, data);
    } else if (activeSchoolId) {
      addEvent({ ...data, schoolId: activeSchoolId });
    }
    return true;
  }
  
  const eventColors = ['bg-blue-200/80', 'bg-green-200/80', 'bg-yellow-200/80', 'bg-purple-200/80', 'bg-pink-200/80'];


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
             <EventFormDialog
              trigger={
                <Button disabled={schoolClasses.length === 0}>
                  <PlusCircle className="mr-2"/>
                  Ajouter un cours
                </Button>
              }
              onSave={handleSaveEvent}
            />
        </div>
      </PageHeader>
      <div className="bg-card rounded-lg shadow-lg border border-border h-[75vh] overflow-auto relative">
        <div className="grid grid-cols-[60px,repeat(6,1fr)] min-w-[900px]">
          {/* Header row */}
          <div className="sticky top-0 left-0 bg-card z-30 border-b border-r border-border"></div>
          {days.map(day => (
            <div key={day} className="sticky top-0 p-2 text-center font-bold font-headline text-primary border-b border-r last:border-r-0 border-border bg-card z-20">
              {day}
            </div>
          ))}

          {/* Time column and Grid body */}
          <div className="row-start-2 sticky left-0 bg-card z-20 border-r border-border">
             {timeSlots.map((time, i) => (
                <div key={time} className={`h-8 relative text-right text-xs pr-2 text-muted-foreground ${i % 2 === 0 ? 'border-b' : 'border-b border-dashed'}`}>
                    {i % 2 === 0 && <span className="absolute -top-2 right-2">{time}</span>}
                </div>
            ))}
          </div>
          
           <div className="row-start-2 col-start-2 col-span-6 grid grid-cols-6 relative">
              {days.map((day, dayIndex) => (
                <div key={day} className="border-r last:border-r-0 border-border relative">
                  {/* Background time slots */}
                  {timeSlots.map((_, i) => (
                    <div key={i} className={`h-8 ${i % 2 === 0 ? 'border-b' : 'border-b border-dashed'}`}></div>
                  ))}

                  {/* Placed events for this day */}
                  {filteredEvents.filter(e => e.day === day).map((event, index) => {
                      const startTimeInMinutes = timeToMinutes(event.startTime);
                      const endTimeInMinutes = timeToMinutes(event.endTime);
                      const startOffsetMinutes = startTimeInMinutes - timeToMinutes('07:00');
                      
                      const top = (startOffsetMinutes / 30) * 2; // 2rem per 30 mins
                      const height = ((endTimeInMinutes - startTimeInMinutes) / 30) * 2;
                      
                      const eventClassNames = "absolute w-[calc(100%-4px)] m-[2px] p-2 rounded-md border text-sm flex flex-col overflow-hidden group/event";
                      const colorClass = eventColors[index % eventColors.length];

                      return (
                          <div 
                              key={event.id} 
                              style={{
                                top: `${top}rem`,
                                height: `${height}rem`,
                              }} 
                              className={cn(eventClassNames, colorClass, 'border-gray-400')}
                          >
                            <div className="absolute top-1 right-1 flex gap-1 opacity-0 group-hover/event:opacity-100 transition-opacity">
                                <EventFormDialog 
                                eventToEdit={event}
                                onSave={handleSaveEvent}
                                trigger={
                                    <Button variant="ghost" size="icon" className="h-6 w-6"><Edit className="h-3 w-3"/></Button>
                                }
                                />
                                <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                        <Button variant="ghost" size="icon" className="h-6 w-6 bg-red-500/50 hover:bg-red-500/80 text-white"><Trash2 className="h-3 w-3"/></Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                        <AlertDialogHeader>
                                            <AlertDialogTitle>Supprimer ce cours ?</AlertDialogTitle>
                                            <AlertDialogDescription>
                                                Êtes-vous sûr de vouloir supprimer le cours "{event.label}" ? Cette action est irréversible.
                                            </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                            <AlertDialogCancel>Annuler</AlertDialogCancel>
                                            <AlertDialogAction onClick={() => deleteEvent(event.id)} className="bg-destructive hover:bg-destructive/90">Supprimer</AlertDialogAction>
                                        </AlertDialogFooter>
                                    </AlertDialogContent>
                                </AlertDialog>
                            </div>

                            <p className="font-bold truncate">{event.label}</p>
                            <p className="text-xs">{event.startTime} - {event.endTime}</p>
                            <div className="flex flex-wrap gap-1 mt-1 overflow-y-auto">
                                {event.classIds.map(id => {
                                    const c = classes.find(cl => cl.id === id);
                                    return c ? <Badge key={id} variant="secondary" className="text-xs">{c.name}</Badge> : null;
                                })}
                            </div>
                        </div>
                      )
                  })}
                </div>
              ))}
              
              {filteredEvents.length === 0 && (
                <div className="absolute inset-0 flex items-center justify-center col-span-6 pointer-events-none">
                  <div className="text-center text-muted-foreground">
                    <p>Aucun cours programmé.</p>
                    <p className="text-sm">Cliquez sur "Ajouter un cours" pour commencer.</p>
                  </div>
                </div>
              )}
           </div>
        </div>
      </div>
    </>
  )
}
