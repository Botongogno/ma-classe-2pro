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
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { toast } from "@/hooks/use-toast"

const formSchema = z.object({
  className: z.string().min(2, "Le nom doit contenir au moins 2 caractères."),
  school: z.string({ required_error: "Veuillez sélectionner un établissement." }),
  schoolType: z.string({ required_error: "Veuillez sélectionner un type d'établissement." }),
  mainTeacher: z.string().min(2, "Le nom doit contenir au moins 2 caractères."),
})

export default function NewClassPage() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      className: "",
      mainTeacher: "",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    toast({
      title: "Classe créée avec succès !",
      description: `La classe ${values.className} a été ajoutée.`,
    })
  }

  return (
    <>
      <PageHeader title="Créer une nouvelle classe" />
      <Card className="max-w-2xl mx-auto shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline">Informations sur la classe</CardTitle>
          <CardDescription>Remplissez les détails ci-dessous pour créer une nouvelle classe.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="className"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nom de la classe</FormLabel>
                    <FormControl>
                      <Input placeholder="Ex: Seconde G1" {...field} />
                    </FormControl>
                    <FormDescription>
                      Le nom complet de la classe.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="school"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Établissement</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionnez un établissement" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="lycee-moulin">Lycée Polyvalent Jean Moulin</SelectItem>
                        <SelectItem value="lycee-eiffel">Lycée Professionnel Gustave Eiffel</SelectItem>
                        <SelectItem value="college-hugo">Collège Victor Hugo</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="schoolType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Type de classe</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionnez un type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="college">Collège</SelectItem>
                        <SelectItem value="generale">Générale</SelectItem>
                        <SelectItem value="technologique">Technologique</SelectItem>
                        <SelectItem value="professionnelle">Professionnelle</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="mainTeacher"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Professeur principal</FormLabel>
                    <FormControl>
                      <Input placeholder="Ex: M. Martin" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90">Créer la classe</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </>
  )
}
