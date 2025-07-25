
'use client'

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import Link from 'next/link'
import React from 'react'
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
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { regions } from "@/lib/cameroon-data"
import { useAppContext, School } from "@/context/AppContext"
import { Separator } from "@/components/ui/separator"

const formSchema = z.object({
  name: z.string().min(3, { message: "Le nom doit contenir au moins 3 caractères." }),
  establishmentType: z.string({ required_error: "Veuillez sélectionner un type d'établissement." }),
  region: z.string({ required_error: "Veuillez sélectionner une région." }),
  department: z.string({ required_error: "Veuillez sélectionner un département." }),
  arrondissement: z.string({ required_error: "Veuillez sélectionner un arrondissement." }),
  address: z.string().min(3, { message: "L'adresse doit contenir au moins 3 caractères." }),
  phone: z.string().optional(),
  whatsapp: z.string().optional(),
  email: z.string().email({ message: "Veuillez entrer une adresse email valide." }).optional().or(z.literal('')),
  nationalRanking: z.string().optional(),
  orders: z.array(z.string()).refine((value): value is ('esg' | 'estp')[] => value.some((item) => item), {
    message: "Vous devez sélectionner au moins un ordre d'enseignement.",
  }),
  status: z.string({ required_error: "Veuillez sélectionner un statut." }),
  otherDenomination: z.string().optional(),
  regime: z.string({ required_error: "Veuillez sélectionner un régime." }),
}).refine(data => {
    if (data.status === 'Autre Confessionnel') {
        return !!data.otherDenomination && data.otherDenomination.length > 0;
    }
    return true;
}, {
    message: "Veuillez préciser l'autre confession.",
    path: ['otherDenomination'],
});

const establishmentTypes = [
    "Lycée classique", 
    "Lycée d’Enseignement Général", 
    "Collège d'Enseignement Général",
    "Lycée Technique", 
    "Collège d'Enseignement Technique Industriel et Commercial (CETIC)", 
    "Collège d'Enseignement Technique Industriel pour Fille (CETIF)"
];

const statuses = [
    "Public", "Privé Laïc", "Privé Islamique", "Privé Catholique", 
    "Privé Protestant", "Privé Adventiste", "Autre Confessionnel"
];

const regimes = ["Cours du jour", "Cours du soir"];

const teachingOrders = [
    { id: 'esg', label: 'Enseignement Secondaire Général (ESG)' },
    { id: 'estp', label: 'Enseignement Secondaire Technique et Professionnel (ESTP)' },
];

interface SchoolFormProps {
    initialData?: School;
}

export default function SchoolForm({ initialData }: SchoolFormProps) {
  const { addSchool, updateSchool } = useAppContext();
  const router = useRouter();
  const isEditMode = !!initialData;

  const getDefaultValues = () => {
    if (!isEditMode || !initialData) {
      return {
        name: "",
        establishmentType: "",
        orders: [],
        address: "",
        phone: "",
        whatsapp: "",
        email: "",
        nationalRanking: "",
        region: "",
        department: "",
        arrondissement: "",
        status: "",
        otherDenomination: "",
        regime: "",
      };
    }
    
    // Deconstruct fullAddress if it exists
    const addressParts = initialData.fullAddress?.split(', ').reverse() || [];
    const [region, department, arrondissement] = addressParts;

    return {
      name: initialData.name,
      establishmentType: initialData.type,
      orders: initialData.orders,
      address: initialData.address,
      phone: initialData.phone,
      whatsapp: initialData.whatsapp,
      email: initialData.email,
      nationalRanking: initialData.nationalRanking,
      region: region || '',
      department: department || '',
      arrondissement: arrondissement || '',
      status: initialData.status || '',
      otherDenomination: initialData.otherDenomination || '',
      regime: initialData.regime || '',
    };
  };

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: getDefaultValues(),
  })

  const watchRegion = form.watch('region');
  const watchDepartment = form.watch('department');
  const watchStatus = form.watch('status');

  const selectedRegionData = regions.find(r => r.name === watchRegion);
  const selectedDepartmentData = selectedRegionData?.departments.find(d => d.name === watchDepartment);

  React.useEffect(() => {
    if (!isEditMode) {
      form.resetField('department');
      form.resetField('arrondissement');
    }
  }, [watchRegion, form, isEditMode]);

  React.useEffect(() => {
     if (!isEditMode) {
      form.resetField('arrondissement');
    }
  }, [watchDepartment, form, isEditMode]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    const fullAddress = `${values.arrondissement}, ${values.department}, ${values.region}`;
    
    const schoolData = {
        name: values.name,
        type: values.establishmentType,
        orders: values.orders,
        address: values.address,
        fullAddress: fullAddress,
        phone: values.phone,
        whatsapp: values.whatsapp,
        email: values.email,
        nationalRanking: values.nationalRanking,
        status: values.status,
        otherDenomination: values.otherDenomination,
        regime: values.regime,
    };

    if (isEditMode && initialData) {
        updateSchool(initialData.id, schoolData);
    } else {
        addSchool(schoolData);
    }
     router.push('/schools');
  }

  return (
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card className="max-w-4xl mx-auto shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-xl">Informations de base</CardTitle>
              <CardDescription>Remplissez les champs ci-dessous pour {isEditMode ? "modifier" : "ajouter"} un établissement.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Nom de l'établissement</FormLabel>
                        <FormControl>
                        <Input placeholder="Ex: Lycée Bilingue de Mfou" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="establishmentType"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Type d'établissement</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Sélectionnez un type" /></SelectTrigger></FormControl>
                            <SelectContent>
                                {establishmentTypes.map(type => <SelectItem key={type} value={type}>{type}</SelectItem>)}
                            </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                    )}
                />
              </div>

               <Separator className="my-6"/>

               <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Adresse Physique</FormLabel>
                        <FormControl>
                        <Input placeholder="Ex: BP 1234, Mfou Centre" {...field} />
                        </FormControl>
                        <FormDescription>Boîte postale, quartier, ville, etc.</FormDescription>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Téléphone</FormLabel>
                            <FormControl>
                            <Input placeholder="+237 6XX XXX XXX" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="whatsapp"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>WhatsApp</FormLabel>
                            <FormControl>
                            <Input placeholder="+237 6XX XXX XXX" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                            <Input type="email" placeholder="contact@etablissement.com" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                 </div>
                 <FormField
                    control={form.control}
                    name="nationalRanking"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Rang National (Classement OBC de l'année)</FormLabel>
                        <FormControl>
                        <Input type="number" placeholder="Ex: 5" {...field} />
                        </FormControl>
                         <FormDescription>Remplir manuellement le rang obtenu au classement national.</FormDescription>
                        <FormMessage />
                    </FormItem>
                    )}
                />
            </CardContent>
          </Card>
          
          <Card className="max-w-4xl mx-auto shadow-lg">
             <CardHeader>
                <CardTitle className="font-headline text-xl">Informations Administratives</CardTitle>
                <CardDescription>Pour l'en-tête des documents officiels.</CardDescription>
             </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <FormItem>
                        <FormLabel>Pays</FormLabel>
                        <Input value="Cameroun" disabled />
                    </FormItem>
                    <FormItem>
                        <FormLabel>Tutelle</FormLabel>
                        <Input value="MINESEC" disabled />
                    </FormItem>
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FormField
                        control={form.control}
                        name="region"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Région</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl><SelectTrigger><SelectValue placeholder="Sélectionnez une région" /></SelectTrigger></FormControl>
                                <SelectContent>
                                    {regions.map(region => <SelectItem key={region.name} value={region.name}>{region.name}</SelectItem>)}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="department"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Département</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value} disabled={!watchRegion}>
                                <FormControl><SelectTrigger><SelectValue placeholder="Sélectionnez un département" /></SelectTrigger></FormControl>
                                <SelectContent>
                                    {selectedRegionData?.departments.map(dept => <SelectItem key={dept.name} value={dept.name}>{dept.name}</SelectItem>)}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="arrondissement"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Arrondissement</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value} disabled={!watchDepartment}>
                                <FormControl><SelectTrigger><SelectValue placeholder="Sélectionnez un arrondissement" /></SelectTrigger></FormControl>
                                <SelectContent>
                                    {selectedDepartmentData?.arrondissements.map(arr => <SelectItem key={arr} value={arr}>{arr}</SelectItem>)}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                 </div>
            </CardContent>
          </Card>

           <Card className="max-w-4xl mx-auto shadow-lg">
             <CardHeader>
                <CardTitle className="font-headline text-xl">Configuration Pédagogique</CardTitle>
             </CardHeader>
            <CardContent className="space-y-6">
                 <FormField
                    control={form.control}
                    name="orders"
                    render={() => (
                        <FormItem>
                        <div className="mb-4">
                            <FormLabel className="text-base">Ordre(s) d'enseignement présents</FormLabel>
                            <FormDescription>Cochez les ordres d'enseignement disponibles dans cet établissement.</FormDescription>
                        </div>
                        {teachingOrders.map((item) => (
                            <FormField
                            key={item.id}
                            control={form.control}
                            name="orders"
                            render={({ field }) => {
                                return (
                                <FormItem key={item.id} className="flex flex-row items-start space-x-3 space-y-0">
                                    <FormControl>
                                    <Checkbox
                                        checked={field.value?.includes(item.id)}
                                        onCheckedChange={(checked) => {
                                        return checked
                                            ? field.onChange([...(field.value || []), item.id])
                                            : field.onChange(
                                                (field.value || []).filter(
                                                (value) => value !== item.id
                                                )
                                            )
                                        }}
                                    />
                                    </FormControl>
                                    <FormLabel className="font-normal">{item.label}</FormLabel>
                                </FormItem>
                                )
                            }}
                            />
                        ))}
                        <FormMessage />
                        </FormItem>
                    )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                        control={form.control}
                        name="status"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Statut / Type d'établissement</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl><SelectTrigger><SelectValue placeholder="Sélectionnez un statut" /></SelectTrigger></FormControl>
                                <SelectContent>
                                    {statuses.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    {watchStatus === 'Autre Confessionnel' && (
                         <FormField
                            control={form.control}
                            name="otherDenomination"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Précisez l'autre confession</FormLabel>
                                <FormControl>
                                    <Input placeholder="Nom de la confession" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                    )}
                </div>

                 <FormField
                    control={form.control}
                    name="regime"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Régime</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Sélectionnez un régime" /></SelectTrigger></FormControl>
                            <SelectContent>
                                {regimes.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                            </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                    )}
                />
            </CardContent>
          </Card>


          <div className="max-w-4xl mx-auto flex justify-end gap-4">
            <Button variant="outline" asChild>
                <Link href="/schools">Annuler</Link>
            </Button>
            <Button type="submit" size="lg">{isEditMode ? "Enregistrer les modifications" : "Ajouter l'établissement"}</Button>
          </div>
        </form>
      </Form>
  )
}
