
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
  sectionInd: z.string().optional(), // Section pour la filière IND
  series: z.string({ required_error: "Veuillez sélectionner une série/spécialité." }),
});

const formSchema = z.discriminatedUnion("order", [
  esgSchema,
  estpSchema
]).and(z.object({
  section_libre: z.string().optional(),
}));

// --- DATA ---

const levelsByCycle = {
  '1er-cycle-esg': ['6ème', '5ème', '4ème', '3ème'],
  '2nd-cycle-esg': ['Seconde', 'Première', 'Terminale'],
  '1er-cycle-estp': ['1ère année', '2ème année', '3ème année', '4ème année'],
  '2nd-cycle-estp': ['Seconde', 'Première', 'Terminale'],
};

const seriesByLevelEsg: { [key: string]: string[] } = {
  '4ème': ['Arabe', 'Allemand', 'Espagnol', 'Italien', 'Chinois'],
  '3ème': ['Arabe', 'Allemand', 'Espagnol', 'Italien', 'Chinois'],
  'Seconde': ['A1', 'A2', 'A3', 'A4', 'A5', 'ABI', 'AC', 'C', 'D', 'E', 'TI', 'SH'],
  'Première': ['A1', 'A2', 'A3', 'A4', 'A5', 'ABI', 'AC', 'C', 'D', 'E', 'TI', 'SH'],
  'Terminale': ['A1', 'A2', 'A3', 'A4', 'A5', 'ABI', 'AC', 'C', 'D', 'E', 'TI', 'SH'],
};

const subSpecialtiesForA4 = ['Arabe', 'Allemand', 'Espagnol', 'Italien', 'Chinois'];

const seriesByCycleCategoryEstp: { [key: string]: string[] } = {
  '1er-cycle-stt': ['ESCOM', 'ESF', 'ESFI', 'RE', 'SEBU', 'SEME', 'SH', 'VENTE'],
  '2nd-cycle-stt': ['AAT', 'ACA', 'ACC', 'AV', 'BPA', 'CG', 'CU', 'ESF', 'FIG', 'HE', 'HO', 'SES', 'TO'],
};

const sectionsForInd = [
  'Génie Mécanique',
  'Génie Électrique, Chimie Industrielle et Sciences Biomédicales',
  'Génie Civil, Génie du Bois et Techniques Agricoles',
  'Arts et Modes',
];

const seriesByIndSection: { [key: string]: { [key: string]: string[] } } = {
  'Génie Mécanique': {
    '1er-cycle': ['AFSCI', 'AJUS', 'CAPA', 'COOM', 'MAEL', 'MAIN', 'MARE', 'MEFA', 'MEFE', 'RECA'],
    '2nd-cycle': ['BIJO', 'CM', 'CMA-MVPL', 'CMA-MVT', 'E', 'F1', 'MA', 'MEM', 'MF/CM'],
  },
  'Génie Électrique, Chimie Industrielle et Sciences Biomédicales': {
    '1er-cycle': ['AICB', 'AICI', 'ELAU', 'ELBA', 'ELEQ', 'ELME', 'ELNI', 'FRCL'],
    '2nd-cycle': ['CI', 'F2', 'F3', 'F5', 'F6-BIPE', 'F6-COPH', 'F6-MIPE', 'F7', 'F8', 'MAV', 'MEHB', 'MISE'],
  },
  'Génie Civil, Génie du Bois et Techniques Agricoles': {
    '1er-cycle': ['CARR', 'CERAM', 'DEBA', 'INSA', 'MACO', 'MENU', 'PA', 'PA-PPO', 'PA-PV', 'PV', 'PV-PC', 'PV-PM'],
    '2nd-cycle': ['CERAM', 'CH', 'CH-TI', 'EF', 'F4-BA', 'F4-BE', 'F4-TP', 'GTTO', 'IB', 'IS', 'MEA', 'MEB', 'PA', 'PA-AQ', 'PA-PM', 'PA-PP', 'PV', 'PV-PCGC', 'PV-PCP', 'PV-PMF', 'PV-PS', 'TC-PA', 'TGF', 'TP'],
  },
  'Arts et Modes': {
    '1er-cycle': ['COME', 'DÉCOR', 'ESCO', 'PEINT', 'SCULP'],
    '2nd-cycle': ['BP CF', 'IH', 'PEINT', 'SCULP'],
  }
};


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
  const { addClass, updateClass, activeSchoolId, getSchoolById, classes } = useAppContext();
  const router = useRouter();
  const isEditMode = !!initialData;
  
  const activeSchool = getSchoolById(activeSchoolId);

  const getDefaultValues = () => {
    if (!initialData) {
        return {
          order: activeSchool?.orders[0] || undefined,
          section_libre: '',
        }
    }
    const order = initialData.type.toLowerCase() as 'esg' | 'estp';
    // This part is complex due to the data structure. For now, we only pre-fill the order.
    // A full pre-fill would require reverse-engineering the class name into form fields.
    return {
        order: order,
        // TODO: Populate other fields based on initialData for a complete edit experience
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
  const watchSectionInd = form.watch('sectionInd');

  React.useEffect(() => {
    if (!isEditMode) {
      form.reset({
        order: form.getValues('order'),
        cycle: undefined,
        level: undefined,
        series: undefined,
        subSpecialty: undefined,
        category: undefined,
        sectionInd: undefined,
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
    
    let baseClassName = classNameParts.filter(Boolean).join(' ');

    if (values.section_libre) {
        baseClassName += ` ${values.section_libre}`;
    }

    const schoolClasses = classes.filter(c => c.schoolId === activeSchoolId);
    const existingClassesWithName = schoolClasses.filter(c => c.name.startsWith(baseClassName));

    let finalClassName = baseClassName;
    if (existingClassesWithName.length > 0) {
      // Find the next available letter (A, B, C...)
      const existingSuffixes = existingClassesWithName
        .map(c => c.name.substring(baseClassName.length).trim())
        .filter(s => s.length === 1 && s >= 'A' && s <= 'Z');
      
      let nextSuffixCharCode = 'A'.charCodeAt(0);
      while (existingSuffixes.includes(String.fromCharCode(nextSuffixCharCode))) {
        nextSuffixCharCode++;
      }
      finalClassName = `${baseClassName} ${String.fromCharCode(nextSuffixCharCode)}`;
    }
    
    const cycleLabel = values.cycle ? cycleLabels[values.cycle] : 'Cycle non défini';
    
    const classData = {
        name: finalClassName,
        type: values.order.toUpperCase() as 'ESG' | 'ESTP',
        cycle: cycleLabel
    };

    if (isEditMode && initialData) {
        updateClass(initialData.id, classData);
    } else {
        addClass({ ...classData, schoolId: activeSchoolId! });
    }
  }

  const getEstpSeries = () => {
    if (!watchCycle || !watchCategoryEstp) return [];
    if (watchCategoryEstp === 'stt') {
        const key = `${watchCycle.split('-')[0]}-cycle-stt`;
        return seriesByCycleCategoryEstp[key.replace('-cycle', '')] || [];
    }
    if (watchCategoryEstp === 'ind') {
        if (!watchSectionInd) return [];
        const cycleKey = watchCycle.split('-')[0] + '-cycle';
        return seriesByIndSection[watchSectionInd]?.[cycleKey] || [];
    }
    return [];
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
                  <Select onValueChange={field.onChange} value={field.value} defaultValue={field.value} disabled={isEditMode}>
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
                      <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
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
                        <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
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
                        <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                          <FormControl><SelectTrigger><SelectValue placeholder="Choisir une série" /></SelectTrigger></FormControl>
                          <SelectContent>
                            {(seriesByLevelEsg[watchLevel] || []).map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {watchSeriesEsg === 'A4' && (
                     <FormField
                      control={form.control}
                      name="subSpecialty"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Sous-spécialité (pour A4)</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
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
                      <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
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
                        <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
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
                        <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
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
                              name="sectionInd"
                              render={({ field }) => (
                              <FormItem>
                                  <FormLabel>Section (pour IND)</FormLabel>
                                  <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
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
                              <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value} disabled={getEstpSeries().length === 0}>
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Choisir une série/spécialité" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {getEstpSeries().map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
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
                        <Input placeholder="Ex: A, B, 1, 2... (sera ajouté automatiquement si le nom de classe existe déjà)" {...field} />
                      </FormControl>
                       <FormDescription>
                        Pour des subdivisions internes. Si vous créez une classe qui existe déjà (ex: 6ème), une lettre sera ajoutée (ex: 6ème B).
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
