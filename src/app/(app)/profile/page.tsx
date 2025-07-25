
'use client'

import PageHeader from "@/components/page-header"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/context/AuthContext"
import { KeyRound, LogOut } from "lucide-react"

export default function ProfilePage() {
    const { user, logout } = useAuth()

    if (!user) {
        return null // ou un spinner de chargement
    }

    return (
        <>
            <PageHeader title="Mon Profil" subtitle="Gérez les informations de votre compte." />

            <div className="grid gap-8 md:grid-cols-3">
                <div className="md:col-span-1">
                    <Card>
                        <CardHeader className="items-center text-center">
                            <Avatar className="h-24 w-24 mb-4">
                                <AvatarImage src={user.photoURL || `https://placehold.co/96x96?text=${user.displayName?.charAt(0)}`} data-ai-hint="person" />
                                <AvatarFallback>{user.displayName?.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <CardTitle className="font-headline">{user.displayName}</CardTitle>
                            <CardDescription>{user.email}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-2">
                             <Button variant="outline" disabled>
                                <KeyRound className="mr-2 h-4 w-4" />
                                Changer le mot de passe
                            </Button>
                            <Button variant="destructive" onClick={logout}>
                                <LogOut className="mr-2 h-4 w-4" />
                                Déconnexion
                            </Button>
                        </CardContent>
                    </Card>
                </div>
                <div className="md:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Informations Personnelles</CardTitle>
                            <CardDescription>Ces informations ne sont pas modifiables pour le moment.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="displayName">Nom complet</Label>
                                <Input id="displayName" value={user.displayName || ''} disabled />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Adresse e-mail</Label>
                                <Input id="email" type="email" value={user.email || ''} disabled />
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    )
}
