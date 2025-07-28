
'use client'

import React from 'react'
import PageHeader from "@/components/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { PlusCircle, Info, BookOpen, Printer } from 'lucide-react'
import { useAppContext } from '@/context/AppContext'
import SequenceSheet from './sequence-sheet'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'


export default function ProgressionSheetsPage() {
    const { activeSchoolId, classes } = useAppContext();
    const schoolClasses = classes.filter(c => c.schoolId === activeSchoolId);
    const [selectedClassId, setSelectedClassId] = React.useState<string | undefined>(schoolClasses[0]?.id);

    const selectedClass = React.useMemo(() => {
        return classes.find(c => c.id === selectedClassId)
    }, [selectedClassId, classes])

    // Effect to select the first class of a new school
    React.useEffect(() => {
        if (schoolClasses.length > 0 && !schoolClasses.find(c => c.id === selectedClassId)) {
            setSelectedClassId(schoolClasses[0].id);
        } else if (schoolClasses.length === 0) {
            setSelectedClassId(undefined);
        }
    }, [activeSchoolId, schoolClasses, selectedClassId]);

    const handlePrint = () => {
        window.print();
    }
    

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
    
    if (schoolClasses.length === 0) {
      return (
         <Card className="shadow-lg mt-8 text-center">
            <CardHeader>
                <CardTitle>Aucune classe disponible</CardTitle>
            </CardHeader>
            <CardContent>
                <p>Veuillez d'abord créer une classe pour cet établissement.</p>
                <Button asChild className="mt-4">
                    <Link href="/classes/new">
                        Créer une classe
                    </Link>
                </Button>
            </CardContent>
        </Card>
      );
  }

    return (
        <>
            <PageHeader title="Projets Pédagogiques">
                <Button onClick={handlePrint} variant="outline" disabled={!selectedClass}>
                    <Printer className="mr-2" />
                    Imprimer
                </Button>
            </PageHeader>
            
            <div className="mb-6 max-w-sm print-hidden">
                <Label htmlFor="class-select">Voir le projet de la classe</Label>
                <Select value={selectedClassId} onValueChange={setSelectedClassId}>
                    <SelectTrigger id="class-select" className="mt-1">
                        <SelectValue placeholder="Sélectionner une classe" />
                    </SelectTrigger>
                    <SelectContent>
                        {schoolClasses.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>
            
            {selectedClass ? (
                <Tabs defaultValue="sequence-1" className="w-full">
                    <div className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 -mx-8 px-8 mb-4 border-b print-hidden">
                        <TabsList className="bg-transparent p-0 h-12">
                            {[1, 2, 3, 4, 5, 6].map(seq => (
                                <TabsTrigger 
                                    key={seq} 
                                    value={`sequence-${seq}`} 
                                    className="text-muted-foreground data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"
                                >
                                    Séquence {seq}
                                </TabsTrigger>
                            ))}
                        </TabsList>
                    </div>
                    {[1, 2, 3, 4, 5, 6].map(seq => (
                        <TabsContent key={seq} value={`sequence-${seq}`} className="print:block">
                            <SequenceSheet sequenceNumber={seq} forClass={selectedClass} />
                        </TabsContent>
                    ))}
                </Tabs>
            ) : (
                 <Card className="shadow-lg mt-8 text-center min-h-[400px] flex flex-col justify-center items-center print-hidden">
                    <CardHeader>
                        <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4"/>
                        <CardTitle>Sélectionnez une classe</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">Choisissez une classe ci-dessus pour afficher son projet pédagogique.</p>
                    </CardContent>
                </Card>
            )}

        </>
    )
}
