
'use client';

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import { GraduationCap } from "lucide-react";

const formSchema = z.object({
  email: z.string().email({ message: "Veuillez entrer une adresse email valide." }),
  password: z.string().min(1, { message: "Le mot de passe ne peut pas être vide." }),
})

export default function LoginPage() {
    const { toast } = useToast()

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    })

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log("Tentative de connexion avec:", values)
        // TODO: Implémenter la logique de connexion Firebase
        toast({
            title: "Connexion en cours...",
            description: "Cette fonctionnalité est en cours de développement.",
        })
    }

    return (
        <Card className="w-full max-w-md shadow-2xl">
             <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 rounded-lg bg-primary w-fit">
                    <GraduationCap className="text-primary-foreground h-8 w-8" />
                </div>
                <CardTitle className="font-headline text-3xl">Connexion</CardTitle>
                <CardDescription>Accédez à votre tableau de bord MaClasse 2Pro</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Adresse Email</FormLabel>
                                    <FormControl>
                                        <Input type="email" placeholder="professeur@academie.fr" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Mot de passe</FormLabel>
                                    <FormControl>
                                        <Input type="password" placeholder="********" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit" className="w-full" size="lg">Se connecter</Button>
                    </form>
                </Form>
                 <p className="mt-6 text-center text-sm text-muted-foreground">
                    Pas encore de compte ?{' '}
                    <Button variant="link" className="p-0 h-auto" asChild>
                         <Link href="/register">Inscrivez-vous ici</Link>
                    </Button>
                </p>
            </CardContent>
        </Card>
    )
}
