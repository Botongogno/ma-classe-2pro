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
import { useToast } from "@/hooks/use-toast"

const formSchema = z.object({
  className: z.string().min(2, "Le nom doit contenir au moins 2 caractères."),
  school: z.string({ required_error: "Veuillez sélectionner un établissement." }),
  schoolType: z.string({ required_error: "Veuillez sélectionner un type d'établissement." }),
  mainTeacher: z.string().min(2, "Le nom doit contenir au moins 2 caractères."),
})

export default function NewClassPage() {
  const { toast } = useToast()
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
                      <Input placeholder="Ex: Terminale A4" {...field} />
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
                        <SelectItem value="lycee-bilingue-yaounde">Lycée Bilingue de Yaoundé</SelectItem>
                        <SelectItem value="lycee-leclerc">Lycée Leclerc</SelectItem>
                        <SelectItem value="college-vogt">Collège Vogt</SelectItem>
                        <SelectItem value="college-libermann">Collège Libermann</SelectItem>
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
                    <FormLabel>Type d'enseignement</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionnez un type" />
                        </Trigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="general">Enseignement Général</SelectItem>
                        <SelectItem value="technique">Enseignement Technique</SelectItem>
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
                      <Input placeholder="Ex: M. Onana" {...field} />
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
