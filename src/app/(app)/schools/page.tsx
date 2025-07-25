
'use client'

import * as React from 'react'
import PageHeader from '@/components/page-header'
import { Button, buttonVariants } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { PlusCircle, Edit, Trash2, Building, MapPin, Archive, CheckCircle, Phone, Mail } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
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
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { useAppContext, School } from '@/context/AppContext'

function DeleteSchoolDialog({ school, onDelete }: { school: School, onDelete: (id: string) => void }) {
  const [open, setOpen] = React.useState(false);
  const [confirmationText, setConfirmationText] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [archive, setArchive] = React.useState(false);

  const isConfirmationMatching = confirmationText === school.name;
  const isPasswordEntered = password.length > 0;

  const handleDelete = () => {
    if (isConfirmationMatching && isPasswordEntered) {
      onDelete(school.id);
      setOpen(false); 
    }
  }
  
  React.useEffect(() => {
    if (!open) {
      setConfirmationText('');
      setPassword('');
      setArchive(false);
    }
  }, [open]);

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive hover:bg-destructive/10">
          <Trash2 className="h-4 w-4 mr-1" />
          Supprimer
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Êtes-vous absolument sûr ?</AlertDialogTitle>
          <AlertDialogDescription>
            Cette action est irréversible et supprimera l'établissement et toutes les données associées.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="space-y-4 py-2">
            <div className="flex items-center space-x-2 p-3 bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800 rounded-md">
                <Archive className="h-5 w-5" />
                <div className="flex-1">
                    <Label htmlFor="archive-checkbox" className="font-semibold cursor-pointer">Sauvegarder sur Google Drive</Label>
                    <p className="text-xs">Nous vous recommandons d'archiver les données avant la suppression.</p>
                </div>
                <Checkbox id="archive-checkbox" checked={archive} onCheckedChange={(checked) => setArchive(!!checked)} />
            </div>

            <div className="space-y-2">
                <Label htmlFor="confirmation">Pour confirmer, tapez <strong className="text-primary">{school.name}</strong> ci-dessous.</Label>
                <Input 
                    id="confirmation"
                    value={confirmationText}
                    onChange={(e) => setConfirmationText(e.target.value)}
                    placeholder="Nom de l'établissement"
                    autoComplete="off"
                />
            </div>
             <div className="space-y-2">
                <Label htmlFor="password">Entrez votre mot de passe pour continuer</Label>
                <Input 
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Votre mot de passe"
                    autoComplete="off"
                />
            </div>
        </div>
        <AlertDialogFooter>
          <AlertDialogCancel>Annuler</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            disabled={!isConfirmationMatching || !isPasswordEntered}
            className={cn(buttonVariants({ variant: "destructive" }))}
          >
            Je comprends, supprimer cet établissement
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}


export default function SchoolsPage() {
  const { schools, activeSchoolId, setActiveSchoolId, deleteSchool, getSchoolStats } = useAppContext();

  return (
    <>
      <PageHeader title="Établissements">
        <Button asChild>
          <Link href="/schools/new">
            <PlusCircle className="mr-2" />
            Ajouter un établissement
          </Link>
        </Button>
      </PageHeader>

      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
        {schools.map((school) => {
          const isActive = school.id === activeSchoolId;
          const stats = getSchoolStats(school.id);
          return (
            <Card key={school.id} className={cn(
                "flex flex-col overflow-hidden shadow-lg hover:scale-[1.02] transition-transform duration-300",
                isActive && "border-2 border-primary ring-2 ring-primary/30"
            )}>
                <div className="relative h-48 w-full">
                <Image src={school.image} alt={`Photo de ${school.name}`} layout="fill" objectFit="cover" data-ai-hint={school.hint} />
                {isActive && (
                    <Badge className="absolute top-2 right-2 bg-primary text-primary-foreground">
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Actif
                    </Badge>
                )}
                </div>
                <CardHeader>
                <CardTitle className="font-headline text-2xl text-primary">{school.name}</CardTitle>
                <CardDescription className="flex items-center gap-2 pt-1">
                    <Building className="h-4 w-4"/>{school.type}
                </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                <div className="flex items-start text-sm text-muted-foreground mb-4 gap-2">
                    <MapPin className="h-4 w-4 mt-1 shrink-0" /> 
                    <span>{school.address}</span>
                </div>
                {school.phone && (
                    <div className="flex items-center text-sm text-muted-foreground mb-2 gap-2">
                        <Phone className="h-4 w-4" /> 
                        {school.phone}
                    </div>
                )}
                 {school.email && (
                    <div className="flex items-center text-sm text-muted-foreground mb-4 gap-2">
                        <Mail className="h-4 w-4" /> 
                        {school.email}
                    </div>
                )}
                <Separator />
                <div className="flex justify-around pt-4">
                    <div className="text-center">
                    <p className="font-bold font-headline text-2xl text-primary">{stats.students}</p>
                    <p className="text-xs text-muted-foreground">ÉLÈVES</p>
                    </div>
                    <div className="text-center">
                    <p className="font-bold font-headline text-2xl text-primary">{stats.classes}</p>
                    <p className="text-xs text-muted-foreground">CLASSES</p>
                    </div>
                </div>
                </CardContent>
                <CardFooter className="bg-muted/50 p-2 flex justify-between items-center">
                    <Button onClick={() => setActiveSchoolId(school.id)} disabled={isActive} variant="secondary">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        {isActive ? 'Actif' : 'Sélectionner'}
                    </Button>
                    <div className="flex gap-1">
                        <Button variant="ghost" size="sm" asChild>
                            <Link href={`/schools/edit/${school.id}`}>
                               <Edit className="h-4 w-4 mr-1" />
                               Modifier
                            </Link>
                        </Button>
                        <DeleteSchoolDialog school={school} onDelete={deleteSchool} />
                    </div>
                </CardFooter>
            </Card>
          )
        })}
      </div>
    </>
  )
}

    