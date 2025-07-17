import PageHeader from '@/components/page-header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function ProfessionalReportsPage() {
  return (
    <>
      <PageHeader title="Rapports Professionnels" />
      <Card>
        <CardHeader>
          <CardTitle>Gestion des Rapports</CardTitle>
          <CardDescription>
            Cette section est en cours de construction. Vous pourrez bientôt y gérer vos rapports professionnels, pédagogiques et administratifs.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Les fonctionnalités à venir incluront :</p>
          <ul className="list-disc list-inside mt-2 text-sm text-muted-foreground">
            <li>Génération de rapports de fin de séquence</li>
            <li>Suivi pédagogique</li>
            <li>Rapports administratifs</li>
          </ul>
        </CardContent>
      </Card>
    </>
  )
}
