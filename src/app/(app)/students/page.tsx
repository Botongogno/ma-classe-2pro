import PageHeader from '@/components/page-header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function StudentsPage() {
  return (
    <>
      <PageHeader title="Gestion des Élèves" />
      <Card>
        <CardHeader>
          <CardTitle>Gestion des listes d'élèves</CardTitle>
          <CardDescription>
            Cette section est en cours de construction. Vous pourrez bientôt y gérer les élèves de chaque classe.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Les fonctionnalités à venir incluront :</p>
          <ul className="list-disc list-inside mt-2 text-sm text-muted-foreground">
            <li>Ajout d'élèves à une classe</li>
            <li>Import de listes d'élèves (CSV)</li>
            <li>Modification et suppression d'élèves</li>
            <li>Transfert d'élèves entre classes</li>
          </ul>
        </CardContent>
      </Card>
    </>
  )
}
