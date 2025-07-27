
'use client'

import React, { useState, useMemo } from 'react'
import PageHeader from '@/components/page-header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAppContext } from '@/context/AppContext'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Printer, Info, BookOpen } from 'lucide-react'
import Link from 'next/link'

export default function BulletinsPage() {
  const { classes, activeSchoolId } = useAppContext();
  const schoolClasses = useMemo(() => classes.filter(c => c.schoolId === activeSchoolId), [classes, activeSchoolId]);
  
  const [selectedClassId, setSelectedClassId] = useState<string | undefined>(schoolClasses[0]?.id);
  const [selectedTrimestre, setSelectedTrimestre] = useState<string>('trimestre-1');

  // Effect to select the first class of a new school
  React.useEffect(() => {
    if (schoolClasses.length > 0 && !schoolClasses.find(c => c.id === selectedClassId)) {
        setSelectedClassId(schoolClasses[0].id);
    } else if (schoolClasses.length === 0) {
        setSelectedClassId(undefined);
    }
  }, [activeSchoolId, schoolClasses, selectedClassId]);

  if (!activeSchoolId) {
    return (
      <>
        <PageHeader title="Gestion des Bulletins" />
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
      </>
    );
  }

  return (
    <>
      <PageHeader title="Génération des Bulletins" subtitle="Générez les bulletins de notes pour vos classes." />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
            <Card className="shadow-lg sticky top-8">
                <CardHeader>
                <CardTitle>Configuration</CardTitle>
                <CardDescription>
                    Sélectionnez les options pour générer les bulletins.
                </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {schoolClasses.length > 0 ? (
                        <>
                            <div className="space-y-1">
                                <label className="text-sm font-medium">Classe</label>
                                <Select value={selectedClassId} onValueChange={setSelectedClassId}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Sélectionner une classe" />
                                </SelectTrigger>
                                <SelectContent>
                                    {schoolClasses.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                                </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm font-medium">Trimestre</label>
                                <Select value={selectedTrimestre} onValueChange={setSelectedTrimestre}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Sélectionner un trimestre" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="trimestre-1">Trimestre 1</SelectItem>
                                    <SelectItem value="trimestre-2">Trimestre 2</SelectItem>
                                    <SelectItem value="trimestre-3">Trimestre 3</SelectItem>
                                </SelectContent>
                                </Select>
                            </div>
                            <Button disabled={!selectedClassId || !selectedTrimestre} className="w-full">
                                <Printer className="mr-2" />
                                Générer et Imprimer
                            </Button>
                        </>
                    ) : (
                         <div className="text-center text-muted-foreground p-4 border-2 border-dashed rounded-lg">
                            <Info className="mx-auto h-8 w-8 mb-2" />
                            <p className="font-semibold">Aucune classe disponible</p>
                            <p className="text-sm">Veuillez d'abord créer une classe pour cet établissement.</p>
                            <Button asChild className="mt-4" variant="secondary">
                                <Link href="/classes/new">
                                    Créer une classe
                                </Link>
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>

        <div className="lg:col-span-2">
            <Card className="shadow-lg min-h-[600px]">
                <CardHeader>
                <CardTitle>Aperçu du bulletin</CardTitle>
                <CardDescription>
                    L'aperçu du bulletin généré s'affichera ici.
                </CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-center bg-muted/50 rounded-lg h-[500px]">
                    <div className="text-center text-muted-foreground">
                        <BookOpen className="mx-auto h-12 w-12 mb-4" />
                        <p className="font-semibold">Aperçu indisponible</p>
                        <p className="text-sm">Sélectionnez une classe et un trimestre puis cliquez sur "Générer".</p>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </>
  )
}
