
'use client'

import React, { useState, useMemo } from 'react'
import PageHeader from '@/components/page-header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAppContext } from '@/context/AppContext'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Printer, Info } from 'lucide-react'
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
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Configuration</CardTitle>
          <CardDescription>
            Sélectionnez une classe et un trimestre pour générer les bulletins.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
             <Select value={selectedClassId} onValueChange={setSelectedClassId} disabled={schoolClasses.length === 0}>
              <SelectTrigger className="w-full md:w-[240px]">
                <SelectValue placeholder="Sélectionner une classe" />
              </SelectTrigger>
              <SelectContent>
                {schoolClasses.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={selectedTrimestre} onValueChange={setSelectedTrimestre}>
              <SelectTrigger className="w-full md:w-[240px]">
                <SelectValue placeholder="Sélectionner un trimestre" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="trimestre-1">Trimestre 1</SelectItem>
                <SelectItem value="trimestre-2">Trimestre 2</SelectItem>
                <SelectItem value="trimestre-3">Trimestre 3</SelectItem>
              </SelectContent>
            </Select>
             <Button disabled={!selectedClassId || !selectedTrimestre}>
              <Printer className="mr-2" />
              Générer et Imprimer
            </Button>
          </div>
          
          {schoolClasses.length === 0 && (
             <div className="mt-6 text-center text-muted-foreground p-8 border-2 border-dashed rounded-lg">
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

       <Card className="mt-8">
        <CardHeader>
          <CardTitle>Aperçu</CardTitle>
          <CardDescription>
            L'aperçu du bulletin généré s'affichera ici. Cette fonctionnalité est en cours de construction.
          </CardDescription>
        </CardHeader>
        <CardContent className="min-h-[200px] flex items-center justify-center bg-muted/50 rounded-lg">
          <p className="text-muted-foreground">L'aperçu du bulletin apparaîtra ici.</p>
        </CardContent>
      </Card>
    </>
  )
}
