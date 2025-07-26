
'use client'

import PageHeader from "@/components/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { cn } from "@/lib/utils"

const headerStyles = "text-center font-bold p-1 border-r"
const subHeaderStyles = "text-center font-semibold p-1 border-r text-sm"
const cellStyles = "p-2 border-r align-top text-xs leading-tight"
const phaseCellStyles = "p-2 border-r align-middle text-center font-bold text-sm"

export default function ProgressionSheetsPage() {
    // Année scolaire 2025-2026 commence le lundi 1er septembre 2025
    const schoolYear = "2025-2026"
    const startDate = new Date('2025-09-01T00:00:00')

    const getWeekDateRange = (startDate: Date, weekNumber: number) => {
        const weekStart = new Date(startDate)
        weekStart.setDate(weekStart.getDate() + (weekNumber - 1) * 7)
        const weekEnd = new Date(weekStart)
        weekEnd.setDate(weekEnd.getDate() + 5) // Samedi inclus
        const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' }
        return `Du ${weekStart.toLocaleDateString('fr-FR', options)} au ${weekEnd.toLocaleDateString('fr-FR', options)}`
    }

    return (
        <>
            <PageHeader title="Fiche de Progression Pédagogique" />
            <Card className="shadow-lg overflow-hidden">
                <CardHeader className="p-4">
                    <CardTitle className="text-center font-headline text-2xl uppercase">
                        Titre de la séquence didactique n°1
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-4">
                    <div className="grid grid-cols-5 gap-x-4 gap-y-2 text-sm mb-4">
                        <div className="font-bold">TITRE DU MODULE :</div>
                        <div className="col-span-4">La vie quotidienne</div>
                        <div className="font-bold">PÉRIODE :</div>
                        <div>{getWeekDateRange(startDate, 1)} - {getWeekDateRange(startDate, 6)}</div>
                        <div className="font-bold text-right">ANNÉE SCOLAIRE :</div>
                        <div>{schoolYear}</div>
                        <div className="font-bold text-right">CLASSE :</div>
                        <div>6ème</div>
                        <div className="font-bold">ÉTABLISSEMENT :</div>
                        <div className="col-span-4">International Bilingual Academy</div>
                    </div>

                    <div className="space-y-2 text-sm mb-4">
                        <p><strong className="font-bold">COMPÉTENCE ATTENDUE :</strong> A la fin de cette séquence, l'élève sera capable d'utiliser le vocabulaire approprié pour décrire sa famille et son environnement scolaire.</p>
                        <p><strong className="font-bold">VOLUME HORAIRE TOTAL :</strong> 32H : 18H Notionnels | 6H Intégration | 6H Évaluation | 2H Remédiation</p>
                        <p><strong className="font-bold">FAMILLE DE SITUATIONS :</strong> Communication dans le cadre familial et scolaire.</p>
                        <p><strong className="font-bold">SITUATIONS POSSIBLES :</strong> Présenter sa famille, décrire son école, parler de son emploi du temps.</p>
                    </div>

                    <Separator className="my-4"/>

                    <div className="overflow-x-auto">
                        <Table className="border-collapse border w-full table-fixed">
                            <TableHeader>
                                <TableRow className="bg-muted/50">
                                    <TableHead className={cn(headerStyles, "w-[10%]")} rowSpan={2}>Semaines</TableHead>
                                    <TableHead className={cn(headerStyles, "w-[12%]")} rowSpan={2}>Activités à mener</TableHead>
                                    <TableHead className={cn(headerStyles, "w-[13%]")} rowSpan={2}>Situations de vie</TableHead>
                                    <TableHead className={cn(headerStyles, "w-[15%]")} colSpan={2}>Réception des textes</TableHead>
                                    <TableHead className={cn(headerStyles, "w-[35%]")} colSpan={4}>Outils de la langue</TableHead>
                                    <TableHead className={cn(headerStyles, "w-[15%]")} colSpan={2}>Production des textes</TableHead>
                                </TableRow>
                                <TableRow className="bg-muted/50">
                                    <TableHead className={subHeaderStyles}>Lecture Méthodique</TableHead>
                                    <TableHead className={subHeaderStyles}>Lecture suivie</TableHead>
                                    <TableHead className={subHeaderStyles}>Grammaire</TableHead>
                                    <TableHead className={subHeaderStyles}>Conjugaison</TableHead>
                                    <TableHead className={subHeaderStyles}>Orthographe</TableHead>
                                    <TableHead className={subHeaderStyles}>Vocabulaire</TableHead>
                                    <TableHead className={subHeaderStyles}>Oral</TableHead>
                                    <TableHead className={cn(subHeaderStyles, "border-r-0")}>Écrit</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <TableRow>
                                    <TableCell className={cellStyles}>{getWeekDateRange(startDate, 1)}</TableCell>
                                    <TableCell className={phaseCellStyles} rowSpan={4}>Enseignement des savoirs notionnels</TableCell>
                                    <TableCell className={cellStyles} rowSpan={4}>L'élève dans son environnement familial et scolaire.</TableCell>
                                    <TableCell className={cellStyles}>Lecture méthodique N°1 (1H)</TableCell>
                                    <TableCell className={cellStyles}>Lecture de l'extrait du texte N°1 (1H)</TableCell>
                                    <TableCell className={cellStyles}>La phrase simple (1H)</TableCell>
                                    <TableCell className={cellStyles}></TableCell>
                                    <TableCell className={cellStyles}></TableCell>
                                    <TableCell className={cellStyles}>Champs lexicaux (famille, école) (1H)</TableCell>
                                    <TableCell className={cellStyles}></TableCell>
                                    <TableCell className={cn(cellStyles, "border-r-0")}>La description (1H)</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell className={cellStyles}>{getWeekDateRange(startDate, 2)}</TableCell>
                                    <TableCell className={cellStyles}>Le commentaire de l'image (1H)</TableCell>
                                    <TableCell className={cellStyles}>Lecture de l'extrait du texte N°2 (1H)</TableCell>
                                    <TableCell className={cellStyles}></TableCell>
                                    <TableCell className={cellStyles}>Présent de l'indicatif (1H)</TableCell>
                                    <TableCell className={cellStyles}>L'accord sujet-verbe (1H)</TableCell>
                                    <TableCell className={cellStyles}></TableCell>
                                    <TableCell className={cellStyles}>Le compte rendu oral (1H)</TableCell>
                                    <TableCell className={cn(cellStyles, "border-r-0")}></TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell className={cellStyles}>{getWeekDateRange(startDate, 3)}</TableCell>
                                    <TableCell className={cellStyles}>Lecture méthodique N°2 (1H)</TableCell>
                                    <TableCell className={cellStyles}>Lecture de l'extrait du texte N°3 (1H)</TableCell>
                                    <TableCell className={cellStyles}>La phrase complexe (1H)</TableCell>
                                    <TableCell className={cellStyles}>Imparfait de l'indicatif (1H)</TableCell>
                                    <TableCell className={cellStyles}></TableCell>
                                    <TableCell className={cellStyles}></TableCell>
                                    <TableCell className={cellStyles}></TableCell>
                                    <TableCell className={cn(cellStyles, "border-r-0")}>La narration (1H)</TableCell>
                                </TableRow>
                                 <TableRow>
                                    <TableCell className={cellStyles}>{getWeekDateRange(startDate, 4)}</TableCell>
                                    <TableCell className={cellStyles}></TableCell>
                                    <TableCell className={cellStyles}></TableCell>
                                    <TableCell className={cellStyles}>Le style direct et indirect (1H)</TableCell>
                                    <TableCell className={cellStyles}>Les temps du récit (1H)</TableCell>
                                    <TableCell className={cellStyles}>Technique de dictée (1H)</TableCell>
                                    <TableCell className={cellStyles}></TableCell>
                                    <TableCell className={cellStyles}></TableCell>
                                    <TableCell className={cn(cellStyles, "border-r-0")}>Description associée au récit (1H)</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell className={cellStyles}>{getWeekDateRange(startDate, 5)}</TableCell>
                                    <TableCell className={phaseCellStyles}>Intégration</TableCell>
                                    <TableCell className={cellStyles} colSpan={9}>
                                        <p className="font-semibold">Activité d'intégration</p>
                                        <p>En vue de la rédaction d'un portrait, l'élève sera amené à mobiliser les connaissances acquises sur la description, la narration et les outils de la langue pour présenter un membre de sa famille à ses camarades.</p>
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell className={cellStyles}>{getWeekDateRange(startDate, 6)}</TableCell>
                                    <TableCell className={phaseCellStyles}>Évaluations</TableCell>
                                    <TableCell className={cellStyles} colSpan={9}>
                                        <p className="font-semibold">Épreuves d'évaluation (6H)</p>
                                        <ul className="list-disc list-inside">
                                            <li>Correction orthographique/dictée : 1H</li>
                                            <li>Étude de texte : 1H</li>
                                            <li>Expression écrite : 2H</li>
                                            <li>Expression orale : 2H</li>
                                        </ul>
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell className={cellStyles}>{getWeekDateRange(startDate, 7)}</TableCell>
                                    <TableCell className={phaseCellStyles}>Compte rendu et remédiations</TableCell>
                                    <TableCell className={cellStyles} colSpan={9}>
                                        <p className="font-semibold">Correction et remédiation (2H)</p>
                                        <p>Correction des épreuves, identification des lacunes et exercices de renforcement.</p>
                                    </TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </div>

                </CardContent>
            </Card>
        </>
    )
}
