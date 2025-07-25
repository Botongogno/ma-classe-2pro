import PageHeader from '@/components/page-header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function ReportsPage() {
  return (
    <>
      <PageHeader title="Rapports & Statistiques" />
       <Card>
        <CardHeader>
          <CardTitle>Analyse des Données Pédagogiques</CardTitle>
          <CardDescription>
            Cette section est en cours de construction. Vous pourrez bientôt y visualiser des rapports détaillés et des statistiques sur les performances de vos élèves.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Les fonctionnalités à venir incluront :</p>
          <ul className="list-disc list-inside mt-2 text-sm text-muted-foreground">
            <li>Statistiques de réussite par classe et par épreuve</li>
            <li>Évolution des moyennes au cours de l'année</li>
            <li>Comparaison des performances entre les classes</li>
            <li>Rapports graphiques</li>
          </ul>
        </CardContent>
      </Card>
    </>
  )
}
