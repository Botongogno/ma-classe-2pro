
'use client'

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"

import PageHeader from '@/components/page-header'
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
import { useToast } from "@/hooks/use-toast"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import React from "react"
import { useAppContext } from "@/context/AppContext"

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
  school: z.string({ required_error: "Veuillez sélectionner un établissement." }),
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
  'Seconde': ['A4', 'A1', 'A2', 'A3', 'A5', 'ABI', 'AC', 'C', 'D', 'E', 'TI', 'SH'],
  'Première': ['A1', 'A2', 'A3', 'A4', 'A5', 'ABI', 'AC', 'C', 'D', 'E', 'TI', 'SH'],
  'Terminale': ['A1', 'A2', 'A3', 'A4', 'A5', 'ABI', 'AC', 'C', 'D', 'E', 'TI', 'SH'],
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


export default function NewClassPage() {
  const { toast } = useToast()
  const { schools, activeSchoolId, getSchoolById } = useAppContext();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      school: activeSchoolId || schools[0]?.id,
      order: getSchoolById(activeSchoolId || schools[0]?.id)?.orders[0] || 'esg',
    },
  })

  const watchOrder = form.watch('order');
  const watchSchool = form.watch('school');
  const watchCycle = form.watch('cycle');
  const watchLevel = form.watch('level');
  const watchSeriesEsg = form.watch('series');
  const watchCategoryEstp = form.watch('category');

  React.useEffect(() => {
    form.reset({
      school: form.getValues('school'),
      order: form.getValues('order'),
    });
  }, [watchOrder, form]);
  
  React.useEffect(() => {
    if (activeSchoolId) {
        form.setValue('school', activeSchoolId);
        const activeSchool = getSchoolById(activeSchoolId);
        if (activeSchool && activeSchool.orders.length > 0) {
            form.setValue('order', activeSchool.orders[0]);
        }
    }
  }, [activeSchoolId, form, getSchoolById]);

  const selectedEstablishment = getSchoolById(watchSchool);

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    let className = `${values.level}`;
    if ('series' in values && values.series) className += ` ${values.series}`;
    if ('subSpecialty' in values && values.subSpecialty) className += ` ${values.subSpecialty}`;
    
    // TODO: Connect this to AppContext to actually create a class
    toast({
      title: "Classe créée avec succès !",
      description: `La classe ${className} a été ajoutée à ${selectedEstablishment?.name}.`,
    })
  }

  return (
    <>
      <PageHeader title="Créer une nouvelle classe" />
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card className="max-w-4xl mx-auto shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-xl">1. Informations Générales</CardTitle>
              <CardDescription>Sélectionnez l'établissement et l'ordre d'enseignement.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="school"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Établissement</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionnez un établissement" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {schools.map(e => <SelectItem key={e.id} value={e.id}>{e.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="order"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Ordre d'enseignement</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger disabled={!selectedEstablishment}>
                          <SelectValue placeholder="Sélectionnez un ordre" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {selectedEstablishment?.orders.includes('esg') && <SelectItem value="esg">Enseignement Secondaire Général (ESG)</SelectItem>}
                        {selectedEstablishment?.orders.includes('estp') && <SelectItem value="estp">Enseignement Secondaire Technique et Pro. (ESTP)</SelectItem>}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <Separator />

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
            <Button type="submit" size="lg" className="bg-primary hover:bg-primary/90">Créer la classe</Button>
          </div>
        </form>
      </Form>
    </>
  )
}
