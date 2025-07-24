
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
import { GraduationCap, Eye, EyeOff } from "lucide-react";
import { Separator } from "@/components/ui/separator"


const formSchema = z.object({
  fullName: z.string().min(3, { message: "Le nom complet doit contenir au moins 3 caractères." }),
  email: z.string().email({ message: "Veuillez entrer une adresse email valide." }),
  password: z.string().min(6, { message: "Le mot de passe doit contenir au moins 6 caractères." }),
})

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 48 48" {...props}>
        <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" />
        <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" />
        <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.222,0-9.657-3.356-11.303-8H6.306C9.656,39.663,16.318,44,24,44z" />
        <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C39.901,36.626,44,30.638,44,24C44,22.659,43.862,21.35,43.611,20.083z" />
    </svg>
);

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 48 48" {...props}>
        <path fill="#039be5" d="M24 5A19 19 0 1 0 24 43A19 19 0 1 0 24 5Z" />
        <path fill="#fff" d="M26.572 29.036V21.426h2.515l.376-2.918h-2.891v-1.86c0-.845.235-1.42.94-1.42l1.007-.001v-2.607c-.175-.023-.774-.075-1.472-.075c-1.487 0-2.505.907-2.505 2.572v2.152H23.5v2.918h1.986v7.61H26.572z" />
    </svg>
);

const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16" {...props}>
        <path fill="currentColor" d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.602.75Zm-.81 12.95h1.237L3.993 1.85H2.685l9.108 11.85Z"/>
    </svg>
);

export default function RegisterPage() {
    const { register, loginWithProvider, loading } = useAuth();
    const [showPassword, setShowPassword] = useState(false);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            fullName: "",
            email: "",
            password: "",
        },
    })

    async function onSubmit(values: z.infer<typeof formSchema>) {
        await register(values.email, values.password, values.fullName);
    }

    return (
        <Card className="w-full max-w-md shadow-2xl">
             <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 rounded-lg bg-primary w-fit">
                    <GraduationCap className="text-primary-foreground h-8 w-8" />
                </div>
                <CardTitle className="font-headline text-3xl">Créer un compte</CardTitle>
                <CardDescription>Rejoignez la communauté MaClasse 2Pro</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                         <FormField
                            control={form.control}
                            name="fullName"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Nom Complet</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Jean Dupont" {...field} />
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
                                     <div className="relative">
                                        <FormControl>
                                            <Input 
                                                type={showPassword ? "text" : "password"}
                                                placeholder="********" 
                                                {...field} 
                                            />
                                        </FormControl>
                                        <Button 
                                            type="button"
                                            variant="ghost" 
                                            size="icon" 
                                            className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
                                            onClick={() => setShowPassword(!showPassword)}
                                        >
                                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                        </Button>
                                    </div>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit" className="w-full" size="lg" disabled={loading}>
                           {loading ? <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" /> : "S'inscrire"}
                        </Button>
                    </form>
                </Form>

                <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                        <Separator />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-card px-2 text-muted-foreground">OU S'INSCRIRE AVEC</span>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                    <Button variant="outline" onClick={() => loginWithProvider('google')} disabled={loading}><GoogleIcon className="mr-2 h-5 w-5" /> Google</Button>
                    <Button variant="outline" onClick={() => loginWithProvider('facebook')} disabled={loading}><FacebookIcon className="mr-2 h-5 w-5" /> Facebook</Button>
                    <Button variant="outline" onClick={() => loginWithProvider('x')} disabled={loading}><XIcon className="mr-2 h-5 w-5" /> X</Button>
                </div>

                 <p className="mt-6 text-center text-sm text-muted-foreground">
                    Déjà un compte ?{' '}
                     <Button variant="link" className="p-0 h-auto" asChild>
                        <Link href="/login">Connectez-vous</Link>
                    </Button>
                </p>
            </CardContent>
        </Card>
    )
}
