
'use client'

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import React from "react"
import { useAppContext, Class } from "@/context/AppContext"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Info } from "lucide-react"
import Link from "next/link"

// Schémas pour la logique conditionnelle
const esgSchema = z.object({
  order: z.literal('esg'),
  cycle: z.enum(['1er-cycle-esg', '2nd-cycle-esg'], { required_error: "Veuillez sélectionner un cycle." }),
  level: z.string({ required_error: "Veuillez sélectionner un niveau." }),
  series: z.string().optional(),
  subSpecialty: z.string().optional(),
});

const estpSchema = z.object({
  order: z.literal('estp'),
  cycle: z.enum(['1er-cycle-estp', '2nd-cycle-estp'], { required_error: "Veuillez sélectionner un cycle." }),
  level: z.string({ required_error: "Veuillez sélectionner un niveau." }),
  category: z.enum(['stt', 'ind'], { required_error: "Veuillez sélectionner une catégorie." }),
  series: z.string({ required_error: "Veuillez sélectionner une série/spécialité." }),
  section: z.string().optional(),
});

const formSchema = z.discriminatedUnion("order", [
  esgSchema,
  estpSchema
]).and(z.object({
  section_libre: z.string().optional(),
}));

const levelsByCycle = {
  '1er-cycle-esg': ['6ème', '5ème', '4ème', '3ème'],
  '2nd-cycle-esg': ['Seconde', 'Première', 'Terminale'],
  '1er-cycle-estp': ['1ère année', '2ème année', '3ème année', '4ème année'],
  '2nd-cycle-estp': ['Seconde', 'Première', 'Terminale'],
};

const seriesByLevelEsg: { [key: string]: string[] } = {
  '4ème': ['Arabe', 'Allemand', 'Espagnol', 'Italien', 'Chinois'],
  '3ème': ['Arabe', 'Allemand', 'Espagnol', 'Italien', 'Chinois'],
  'Seconde': ['A4', 'A1', 'A2', 'A3', 'ABI', 'C', 'D', 'E', 'TI', 'SH'],
  'Première': ['A1', 'A2', 'A3', 'A4', 'ABI', 'C', 'D', 'E', 'TI', 'SH'],
  'Terminale': ['A1', 'A2', 'A3', 'A4', 'ABI', 'C', 'D', 'E', 'TI', 'SH'],
};

const subSpecialtiesForA4 = ['Arabe', 'Allemand', 'Espagnol', 'Italien', 'Chinois'];

const seriesByCycleCategoryEstp: { [key: string]: { [key: string]: string[] } } = {
  '1er-cycle-estp': {
    stt: ['ESCOM', 'ESF', 'ESFI', 'RE', 'SEBU', 'SEME', 'SH', 'VENTE'],
    ind: ['MA', 'MEB', 'CM', 'CF', 'EL', 'F', 'CH', 'BIO', 'BAT', 'BOI', 'TA', 'IH', 'Deco', 'CO', 'HA'],
  },
  '2nd-cycle-estp': {
    stt: ['AAT', 'ACA', 'ACC', 'AV', 'BPA', 'CG', 'CU', 'ESF', 'FIG', 'HE', 'HO', 'SES', 'TO'],
    ind: ['FAB', 'MEM', 'CMEC', 'F1', 'F2', 'F3', 'F4', 'F5', 'GT', 'IA', 'IH', 'MVT'],
  }
};

const sectionsForInd = [
  'Génie Mécanique',
  'Génie Électrique/Chimie Industrielle/Sciences Biomédicales',
  'Génie Civil/Génie du Bois/Techniques Agricoles',
  'Arts et Modes',
];

const cycleLabels: { [key: string]: string } = {
  '1er-cycle-esg': '1er Cycle (ESG)',
  '2nd-cycle-esg': '2nd Cycle (ESG)',
  '1er-cycle-estp': '1er Cycle (ESTP)',
  '2nd-cycle-estp': '2nd Cycle (ESTP)',
};

interface ClassFormProps {
    initialData?: Class;
}

export default function ClassForm({ initialData }: ClassFormProps) {
  const { addClass, updateClass, activeSchoolId, getSchoolById } = useAppContext();
  const router = useRouter();
  const isEditMode = !!initialData;
  
  const activeSchool = getSchoolById(activeSchoolId);

  // This is a bit complex due to the form structure. We need to reverse engineer the
  // form values from the initialData if it exists. This is a simplification.
  // A real app might store all the individual fields (cycle, level, etc.) in the Class object.
  const getDefaultValues = () => {
    if (!initialData) {
        return {
          order: activeSchool?.orders[0] || undefined,
          section_libre: '',
        }
    }
    const order = initialData.type.toLowerCase() as 'esg' | 'estp';
    const cycleKey = Object.keys(cycleLabels).find(key => cycleLabels[key] === initialData.cycle);
    
    // Simplification: just prefill the basics for edit mode.
    // The select dropdowns won't be pre-selected as the logic is complex.
    return {
        order: order,
        // ... other fields would need to be extracted from the class name/type/cycle
    };
  }


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: getDefaultValues()
  })

  const watchOrder = form.watch('order');
  const watchCycle = form.watch('cycle');
  const watchLevel = form.watch('level');
  const watchSeriesEsg = form.watch('series');
  const watchCategoryEstp = form.watch('category');

  React.useEffect(() => {
    if (!isEditMode) {
      form.reset({
        order: form.getValues('order'),
        section_libre: '',
      });
    }
  }, [watchOrder, form, isEditMode]);

  if (!activeSchoolId || !activeSchool) {
    return (
      <Alert>
        <Info className="h-4 w-4" />
        <AlertTitle>Aucun établissement actif sélectionné</AlertTitle>
        <AlertDescription>
          Veuillez sélectionner un établissement sur la page des établissements avant de créer une classe.
          <Button asChild variant="link" className="p-0 h-auto ml-1">
            <Link href="/schools">Aller à la page des établissements</Link>
          </Button>
        </AlertDescription>
      </Alert>
    );
  }

  function onSubmit(values: z.infer<typeof formSchema>) {
    let classNameParts: (string | undefined)[] = [values.level];

    if (values.order === 'esg') {
        classNameParts.push(values.series);
        if (values.series === 'A4' && values.subSpecialty) {
            classNameParts.push(values.subSpecialty);
        }
    } else if (values.order === 'estp') {
        classNameParts.push(values.series);
    }
    if (values.section_libre) {
        classNameParts.push(values.section_libre);
    }

    const className = classNameParts.filter(Boolean).join(' ');
    const cycleLabel = values.cycle ? cycleLabels[values.cycle] : 'Cycle non défini';
    
    const classData = {
        name: className,
        type: values.order.toUpperCase() as 'ESG' | 'ESTP',
        cycle: cycleLabel
    };

    if (isEditMode && initialData) {
        updateClass(initialData.id, classData);
    } else {
        addClass({ ...classData, schoolId: activeSchoolId! });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card className="max-w-4xl mx-auto shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-xl">1. Ordre d'Enseignement</CardTitle>
            <CardDescription>
              {isEditMode ? `Modification de la classe pour` : `Création d'une classe pour l'établissement`} : <strong className="text-primary">{activeSchool.name}</strong>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FormField
              control={form.control}
              name="order"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Ordre d'enseignement</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez un ordre" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {activeSchool?.orders.includes('esg') && <SelectItem value="esg">Enseignement Secondaire Général (ESG)</SelectItem>}
                      {activeSchool?.orders.includes('estp') && <SelectItem value="estp">Enseignement Secondaire Technique et Pro. (ESTP)</SelectItem>}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        {watchOrder && <Separator />}

        {watchOrder === 'esg' && (
          <Card className="max-w-4xl mx-auto shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-xl">2. Détails de la classe (ESG)</CardTitle>
              <CardDescription>Précisez les informations pour l'Enseignement Secondaire Général.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="cycle"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Cycle</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Choisir un cycle" /></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="1er-cycle-esg">1er Cycle (ESG)</SelectItem>
                          <SelectItem value="2nd-cycle-esg">2nd Cycle (ESG)</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {watchCycle && (
                  <FormField
                    control={form.control}
                    name="level"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Niveau</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl><SelectTrigger><SelectValue placeholder="Choisir un niveau" /></SelectTrigger></FormControl>
                          <SelectContent>
                            {(levelsByCycle[watchCycle as keyof typeof levelsByCycle] || []).map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
              </div>
              {watchLevel && (seriesByLevelEsg[watchLevel] || [])?.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="series"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Série / Spécialité</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl><SelectTrigger><SelectValue placeholder="Choisir une série" /></SelectTrigger></FormControl>
                          <SelectContent>
                            {(seriesByLevelEsg[watchLevel] || []).map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {watchSeriesEsg === 'A4' && ['Seconde', 'Première', 'Terminale'].includes(watchLevel) && (
                     <FormField
                      control={form.control}
                      name="subSpecialty"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Sous-spécialité (pour A4)</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Choisir une sous-spécialité" /></SelectTrigger></FormControl>
                            <SelectContent>
                              {subSpecialtiesForA4.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {watchOrder === 'estp' && (
          <Card className="max-w-4xl mx-auto shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-xl">2. Détails de la classe (ESTP)</CardTitle>
              <CardDescription>Précisez les informations pour l'Enseignement Secondaire Technique et Professionnel.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 <FormField
                  control={form.control}
                  name="cycle"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Cycle</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Choisir un cycle" /></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="1er-cycle-estp">1er Cycle (ESTP)</SelectItem>
                          <SelectItem value="2nd-cycle-estp">2nd Cycle (ESTP)</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {watchCycle && (
                  <FormField
                    control={form.control}
                    name="level"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Niveau</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl><SelectTrigger><SelectValue placeholder="Choisir un niveau" /></SelectTrigger></FormControl>
                          <SelectContent>
                            {(levelsByCycle[watchCycle as keyof typeof levelsByCycle] || []).map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
                {watchLevel && (
                   <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Catégorie / Filière</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl><SelectTrigger><SelectValue placeholder="Choisir une catégorie" /></SelectTrigger></FormControl>
                          <SelectContent>
                            <SelectItem value="stt">Sciences et Technologies du Tertiaire (STT)</SelectItem>
                            <SelectItem value="ind">Sciences et Techniques Industrielles (IND)</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
              </div>
              {watchCategoryEstp && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {watchCategoryEstp === 'ind' && (
                          <FormField
                              control={form.control}
                              name="section"
                              render={({ field }) => (
                              <FormItem>
                                  <FormLabel>Section (pour IND)</FormLabel>
                                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl><SelectTrigger><SelectValue placeholder="Choisir une section" /></SelectTrigger></FormControl>
                                  <SelectContent>
                                      {sectionsForInd.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                                  </SelectContent>
                                  </Select>
                                  <FormMessage />
                              </FormItem>
                              )}
                          />
                      )}
                      <FormField
                          control={form.control}
                          name="series"
                          render={({ field }) => (
                          <FormItem>
                              <FormLabel>Série / Spécialité</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl><SelectTrigger><SelectValue placeholder="Choisir une série" /></SelectTrigger></FormControl>
                              <SelectContent>
                                  {((seriesByCycleCategoryEstp[watchCycle as keyof typeof seriesByCycleCategoryEstp] || {})[watchCategoryEstp as keyof seriesByCycleCategoryEstp[keyof typeof seriesByCycleCategoryEstp]] || []).map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                              </SelectContent>
                              </Select>
                              <FormMessage />
                          </FormItem>
                          )}
                      />
                  </div>
              )}
            </CardContent>
          </Card>
        )}
        
        <Card className="max-w-4xl mx-auto shadow-lg">
           <CardHeader>
              <CardTitle className="font-headline text-xl">3. Finalisation</CardTitle>
           </CardHeader>
          <CardContent>
               <FormField
                  control={form.control}
                  name="section_libre"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Section (Optionnel)</FormLabel>
                      <FormControl>
                        <Input placeholder="Ex: A, B, 1, 2..." {...field} />
                      </FormControl>
                       <FormDescription>
                        Pour des subdivisions internes non liées aux séries/filières standards.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
          </CardContent>
        </Card>

        <div className="max-w-4xl mx-auto flex justify-end">
          <Button type="submit" size="lg" className="bg-primary hover:bg-primary/90" disabled={!watchOrder}>
            {isEditMode ? "Enregistrer les modifications" : "Créer la classe"}
          </Button>
        </div>
      </form>
    </Form>
  )
}
