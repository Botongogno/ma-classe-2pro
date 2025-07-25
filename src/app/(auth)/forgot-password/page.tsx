
'use client';

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import Link from "next/link"
import React, { useState } from "react"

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
import { useAuth } from "@/context/AuthContext"
import { GraduationCap, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { sendPasswordResetEmail } from "firebase/auth";
import { getAuth } from "firebase/auth";

const formSchema = z.object({
  email: z.string().email({ message: "Veuillez entrer une adresse email valide." }),
})

export default function ForgotPasswordPage() {
    const { loading } = useAuth();
    const { toast } = useToast();
    const [sent, setSent] = useState(false);
    const auth = getAuth();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
        },
    })

    async function onSubmit(values: z.infer<typeof formSchema>) {
        try {
            await sendPasswordResetEmail(auth, values.email);
            setSent(true);
            toast({
                title: "E-mail envoyé !",
                description: "Veuillez consulter votre boîte de réception pour réinitialiser votre mot de passe.",
            });
        } catch (error: any) {
            toast({
                variant: "destructive",
                title: "Erreur",
                description: "Cette adresse e-mail n'a pas été trouvée. Veuillez vérifier et réessayer.",
            });
        }
    }

    return (
        <Card className="w-full max-w-md shadow-2xl">
             <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 rounded-lg bg-primary w-fit">
                    <GraduationCap className="text-primary-foreground h-8 w-8" />
                </div>
                <CardTitle className="font-headline text-3xl">Mot de passe oublié</CardTitle>
                <CardDescription>
                    {sent 
                        ? "Un lien de réinitialisation vous a été envoyé."
                        : "Entrez votre e-mail pour recevoir un lien de réinitialisation."
                    }
                </CardDescription>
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
                                        <Input type="email" placeholder="professeur@academie.fr" {...field} disabled={sent} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit" className="w-full" size="lg" disabled={loading || sent}>
                          {loading ? <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" /> : <> <Send className="mr-2"/> Envoyer le lien </>}
                        </Button>
                    </form>
                </Form>
                 <p className="mt-6 text-center text-sm text-muted-foreground">
                    Vous vous souvenez de votre mot de passe ?{' '}
                    <Button variant="link" className="p-0 h-auto" asChild>
                         <Link href="/login">Se connecter</Link>
                    </Button>
                </p>
            </CardContent>
        </Card>
    )
}
