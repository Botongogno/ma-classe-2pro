'use client'

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import Link from 'next/link'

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
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const formSchema = z.object({
  name: z.string().min(3, { message: "Le nom doit contenir au moins 3 caractères." }),
  type: z.string().min(3, { message: "Le type doit contenir au moins 3 caractères." }),
  address: z.string().min(5, { message: "L'adresse doit contenir au moins 5 caractères." }),
});

export default function NewSchoolPage() {
  const { toast } = useToast()
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      type: "",
      address: "",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values)
    toast({
      title: "Établissement ajouté !",
      description: `L'établissement ${values.name} a été créé avec succès.`,
    })
    // Here you would typically redirect the user or clear the form
    // For now, we just log the data and show a toast.
  }

  return (
    <>
      <PageHeader title="Ajouter un nouvel établissement" />
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card className="max-w-4xl mx-auto shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-xl">Informations de l'établissement</CardTitle>
              <CardDescription>Remplissez les champs ci-dessous pour ajouter un nouvel établissement scolaire.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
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
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Type d'établissement</FormLabel>
                    <FormControl>
                      <Input placeholder="Ex: Lycée public, Collège privé..." {...field} />
                    </FormControl>
                    <FormDescription>
                      Indiquez s'il s'agit d'un lycée, collège, public, privé, etc.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Adresse</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Ex: BP 123, Yaoundé, Cameroun" {...field} />
                    </FormControl>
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
            <Button type="submit" size="lg">Ajouter l'établissement</Button>
          </div>
        </form>
      </Form>
    </>
  )
}
