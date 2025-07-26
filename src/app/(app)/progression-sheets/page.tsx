
'use client'

import React from 'react'
import PageHeader from "@/components/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { PlusCircle, Info } from 'lucide-react'
import { useAppContext } from '@/context/AppContext'
import SequenceSheet from './sequence-sheet'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"


export default function ProgressionSheetsPage() {
    const { activeSchoolId, classes } = useAppContext();
    const schoolClasses = classes.filter(c => c.schoolId === activeSchoolId);

    // Pour l'instant, nous allons afficher un exemple statique de séquence
    // en attendant de mettre en place la logique de création de projets.
    const hasContent = true; 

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
            <PageHeader title="Projets Pédagogiques">
                <Button disabled>
                    <PlusCircle className="mr-2" />
                    Nouveau Projet Pédagogique
                </Button>
            </PageHeader>
            
            {hasContent ? (
                <Tabs defaultValue="sequence-1" className="w-full">
                    <div className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 -mx-8 px-8 mb-4 border-b">
                        <TabsList className="bg-transparent p-0 h-12">
                            <TabsTrigger value="sequence-1" className="text-muted-foreground data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">Séquence 1</TabsTrigger>
                            <TabsTrigger value="sequence-2" className="text-muted-foreground data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">Séquence 2</TabsTrigger>
                            <TabsTrigger value="sequence-3" className="text-muted-foreground data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">Séquence 3</TabsTrigger>
                            <TabsTrigger value="sequence-4" className="text-muted-foreground data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">Séquence 4</TabsTrigger>
                            <TabsTrigger value="sequence-5" className="text-muted-foreground data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">Séquence 5</TabsTrigger>
                            <TabsTrigger value="sequence-6" className="text-muted-foreground data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">Séquence 6</TabsTrigger>
                        </TabsList>
                    </div>
                    <TabsContent value="sequence-1">
                        <SequenceSheet sequenceNumber={1} />
                    </TabsContent>
                    <TabsContent value="sequence-2">
                         <Card className="p-8 text-center text-muted-foreground">Contenu de la Séquence 2 à venir...</Card>
                    </TabsContent>
                     <TabsContent value="sequence-3">
                        <Card className="p-8 text-center text-muted-foreground">Contenu de la Séquence 3 à venir...</Card>
                    </TabsContent>
                     <TabsContent value="sequence-4">
                        <Card className="p-8 text-center text-muted-foreground">Contenu de la Séquence 4 à venir...</Card>
                    </TabsContent>
                     <TabsContent value="sequence-5">
                        <Card className="p-8 text-center text-muted-foreground">Contenu de la Séquence 5 à venir...</Card>
                    </TabsContent>
                     <TabsContent value="sequence-6">
                        <Card className="p-8 text-center text-muted-foreground">Contenu de la Séquence 6 à venir...</Card>
                    </TabsContent>
                </Tabs>
            ) : (
                 <Card className="shadow-lg mt-8 text-center">
                    <CardHeader>
                        <CardTitle>Aucun Projet Pédagogique</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>Commencez par créer un projet pédagogique pour une classe.</p>
                        <Button className="mt-4" disabled>
                            <PlusCircle />
                            Créer un projet
                        </Button>
                    </CardContent>
                </Card>
            )}

        </>
    )
}
