import PageHeader from '@/components/page-header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function BulletinsPage() {
  return (
    <>
      <PageHeader title="Gestion des Bulletins" />
      <Card>
        <CardHeader>
          <CardTitle>Génération des Bulletins de Notes</CardTitle>
          <CardDescription>
            Cette section est en cours de construction. Vous pourrez bientôt y générer les bulletins de notes trimestriels pour vos élèves.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Les fonctionnalités à venir incluront :</p>
          <ul className="list-disc list-inside mt-2 text-sm text-muted-foreground">
            <li>Génération automatique des bulletins par classe</li>
            <li>Calcul des moyennes et des rangs</li>
            <li>Appréciations et commentaires des enseignants</li>
            <li>Export en PDF</li>
          </ul>
        </CardContent>
      </Card>
    </>
  )
}
