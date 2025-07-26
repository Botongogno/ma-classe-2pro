

'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Class, useAppContext } from "@/context/AppContext"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Edit } from "lucide-react"
import React, { useState } from "react"
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

const headerStyles = "text-center font-bold p-1 border-r"
const subHeaderStyles = "text-center font-semibold p-1 border-r text-sm"
const cellStyles = "p-2 border-r align-top text-xs leading-tight"
const phaseCellStyles = "p-2 border-r align-middle text-center font-bold text-sm"

interface EditableFieldProps {
    label: string;
    value: string;
    onSave: (newValue: string) => void;
}

function EditableField({ label, value, onSave }: EditableFieldProps) {
    const [open, setOpen] = useState(false);
    const [currentValue, setCurrentValue] = useState(value);

    React.useEffect(() => {
        setCurrentValue(value);
    }, [value, open]);

    const handleSave = () => {
        onSave(currentValue);
        setOpen(false);
    }

    return (
        <div className="flex items-start gap-2">
            <div className="flex-grow">
                <strong className="font-semibold">{label} :</strong> {value}
            </div>
             <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-6 w-6 shrink-0">
                        <Edit className="h-4 w-4" />
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Modifier: {label}</DialogTitle>
                        <DialogDescription>
                            Modifiez la valeur ci-dessous.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="py-4">
                        <Label htmlFor="editable-textarea" className="sr-only">{label}</Label>
                        <Textarea 
                            id="editable-textarea"
                            value={currentValue}
                            onChange={(e) => setCurrentValue(e.target.value)}
                            className="h-32"
                        />
                    </div>
                    <DialogFooter>
                        <DialogClose asChild><Button variant="outline">Annuler</Button></DialogClose>
                        <Button onClick={handleSave}>Enregistrer</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}

interface EditableCellProps {
    cellId: string;
    classId: string;
    sequenceNumber: number;
    defaultValue: string;
    className?: string;
    rowSpan?: number;
    colSpan?: number;
}

function EditableCell({ cellId, classId, sequenceNumber, defaultValue, className, rowSpan, colSpan }: EditableCellProps) {
    const { getPedagogicalData, updatePedagogicalData } = useAppContext();
    const data = getPedagogicalData(classId, sequenceNumber);
    const value = data?.cellData?.[cellId] ?? defaultValue;
    
    const [open, setOpen] = useState(false);
    const [currentValue, setCurrentValue] = useState(value);

    React.useEffect(() => {
        // Update local state when value from context changes or when dialog is opened
        setCurrentValue(value);
    }, [value, open]);

    const handleSave = () => {
        const currentCellData = data?.cellData || {};
        const newCellData = { ...currentCellData, [cellId]: currentValue };
        updatePedagogicalData(classId, sequenceNumber, { ...data, cellData: newCellData });
        setOpen(false);
    }

    return (
        <TableCell className={cn(cellStyles, "relative group hover:bg-muted/30", className)} rowSpan={rowSpan} colSpan={colSpan}>
            <div className="min-h-[4rem]">
                {value || <span className="text-muted-foreground italic">Vide</span>}
            </div>
             <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                    <Button variant="outline" size="icon" className="h-6 w-6 shrink-0 absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Edit className="h-3 w-3" />
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Modifier la cellule</DialogTitle>
                        <DialogDescription>Entrez le nouveau contenu pour cette partie de la leçon.</DialogDescription>
                    </DialogHeader>
                    <div className="py-4">
                        <Label htmlFor="cell-content" className="sr-only">Contenu</Label>
                        <Textarea 
                            id="cell-content"
                            value={currentValue}
                            onChange={(e) => setCurrentValue(e.target.value)}
                            className="h-32 mt-1"
                            placeholder="Ex: Titre de la leçon (1H)"
                        />
                    </div>
                    <DialogFooter>
                        <DialogClose asChild><Button variant="outline">Annuler</Button></DialogClose>
                        <Button onClick={handleSave}>Enregistrer</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </TableCell>
    )
}


interface SequenceSheetProps {
    sequenceNumber: number;
    forClass: Class;
}

const modules = [
    "Vie quotidienne",
    "Vie socioculturelle",
    "Citoyenneté et environnement",
    "Vie économique",
    "Bien-être et santé",
    "Médias et communication"
];

const defaultCompetences = [
    "À la fin de cette séquence, l'élève sera capable d'utiliser le vocabulaire approprié pour décrire sa famille et son environnement scolaire.",
    "Compétence par défaut pour la séquence 2.",
    "Compétence par défaut pour la séquence 3.",
    "Compétence par défaut pour la séquence 4.",
    "Compétence par défaut pour la séquence 5.",
    "Compétence par défaut pour la séquence 6.",
]

export default function SequenceSheet({ sequenceNumber, forClass }: SequenceSheetProps) {
    const { getPedagogicalData, updatePedagogicalData } = useAppContext();
    const pedagogicalData = getPedagogicalData(forClass.id, sequenceNumber);

    const schoolYear = "2025-2026"
    // Rentrée scolaire 2025-2026 est le Lundi 8 Septembre 2025
    const schoolStartDate = new Date('2025-09-08T00:00:00')

    const getSequenceStartDate = (schoolStart: Date, sequenceNum: number) => {
        const startDate = new Date(schoolStart);
        // Chaque séquence dure 6 semaines
        const weeksOffset = (sequenceNum - 1) * 6;
        startDate.setDate(startDate.getDate() + weeksOffset * 7);
        return startDate;
    };

    const sequenceStartDate = getSequenceStartDate(schoolStartDate, sequenceNumber);

    const getWeekDateRange = (startDate: Date, weekNumber: number) => {
        const weekStart = new Date(startDate)
        // Les semaines commencent le Lundi, donc l'offset est bon
        weekStart.setDate(weekStart.getDate() + (weekNumber - 1) * 7)
        // La semaine se termine le Vendredi (4 jours après Lundi)
        const weekEnd = new Date(weekStart)
        weekEnd.setDate(weekEnd.getDate() + 4)
        const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' }
        return `${weekStart.toLocaleDateString('fr-FR', options)} au ${weekEnd.toLocaleDateString('fr-FR', options)}`
    }
    
    const sequenceEndDate = new Date(sequenceStartDate)
    sequenceEndDate.setDate(sequenceStartDate.getDate() + (6 * 7) - 3); // 6 semaines, terminant un vendredi
    const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }
    const periodString = `Du ${sequenceStartDate.toLocaleDateString('fr-FR', options)} au ${sequenceEndDate.toLocaleDateString('fr-FR', options)}`

    // Logique pour le volume horaire
    const group1Classes = ['6ème', '5ème', '1ère année', '2ème année'];
    const isInGroup1 = group1Classes.some(className => forClass.name.includes(className));
    
    const weeklyHours = isInGroup1 ? 6 : 4;
    // 3 semaines de savoirs notionnels, 1 d'intégration, 1 d'évaluation, 1 de remédiation
    const notionnelHours = weeklyHours * 3;
    const integrationHours = weeklyHours;
    const evaluationHours = weeklyHours;
    const remediationHours = weeklyHours;
    const totalHours = notionnelHours + integrationHours + evaluationHours + remediationHours;
    const volumeHoraireString = `${totalHours}H (${notionnelHours}H Notionnels | ${integrationHours}H Intégration | ${evaluationHours}H Évaluation | ${remediationHours}H Remédiation)`

    const competenceAttendue = pedagogicalData?.competenceAttendue ?? defaultCompetences[sequenceNumber - 1];
    const familleDeSituations = pedagogicalData?.familleDeSituations ?? "L'élève est confronté à des situations de communication liées à son environnement proche.";
    
    const handleSaveField = (fieldName: 'competenceAttendue' | 'familleDeSituations', newValue: string) => {
        updatePedagogicalData(forClass.id, sequenceNumber, { ...pedagogicalData, [fieldName]: newValue });
    }

    return (
        <Card className="shadow-lg overflow-hidden">
            <CardHeader className="p-4">
                <CardTitle className="text-center font-headline text-2xl uppercase">
                    Séquence Didactique N°{sequenceNumber}
                </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-2 text-sm mb-4">
                    <div><strong className="font-semibold">PÉRIODE :</strong> {periodString}</div>
                    <div><strong className="font-semibold">MODULE :</strong> {modules[sequenceNumber - 1]}</div>
                    <div className="md:col-span-2 lg:col-span-3">
                       <EditableField 
                            label="COMPÉTENCE ATTENDUE"
                            value={competenceAttendue}
                            onSave={(v) => handleSaveField('competenceAttendue', v)}
                       />
                    </div>
                    <div className="lg:col-span-3"><strong className="font-semibold">VOLUME HORAIRE :</strong> {volumeHoraireString}</div>
                    <div className="lg:col-span-3">
                         <EditableField 
                            label="FAMILLE DE SITUATIONS"
                            value={familleDeSituations}
                            onSave={(v) => handleSaveField('familleDeSituations', v)}
                       />
                    </div>
                </div>

                <Separator className="my-4"/>

                <div className="overflow-x-auto">
                    <Table className="border-collapse border w-full table-fixed">
                        <TableHeader>
                            <TableRow className="bg-muted/50 hover:bg-muted/50">
                                <TableHead className={cn(headerStyles, "w-[12%]")} rowSpan={2}>Semaines</TableHead>
                                <TableHead className={cn(headerStyles, "w-[10%]")} rowSpan={2}>Activités à mener</TableHead>
                                <TableHead className={cn(headerStyles, "w-[13%]")} rowSpan={2}>Situations de vie</TableHead>
                                <TableHead className={cn(headerStyles, "w-[15%]")} colSpan={2}>Réception des textes</TableHead>
                                <TableHead className={cn(headerStyles, "w-[35%]")} colSpan={4}>Outils de la langue</TableHead>
                                <TableHead className={cn(headerStyles, "w-[15%]")} colSpan={2}>Production des textes</TableHead>
                            </TableRow>
                            <TableRow className="bg-muted/50 hover:bg-muted/50">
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
                                <TableCell className={cn(cellStyles, 'border-b-0')}>{getWeekDateRange(sequenceStartDate, 1)}</TableCell>
                                <EditableCell cellId="w1-activite" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="Enseignement des savoirs notionnels" className={cn(phaseCellStyles, 'border-b-0')} />
                                <EditableCell cellId="w1-situation" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="L'élève dans son environnement familial et scolaire." className="border-b-0" />
                                <EditableCell cellId="w1-lec-meth" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="Lecture méthodique N°1 (1H)" />
                                <EditableCell cellId="w1-lec-suiv" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="Lecture de l'extrait du texte N°1 (1H)" />
                                <EditableCell cellId="w1-gram" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="La phrase simple (1H)" />
                                <EditableCell cellId="w1-conj" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="" />
                                <EditableCell cellId="w1-orth" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="" />
                                <EditableCell cellId="w1-vocab" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="Champs lexicaux (famille, école) (1H)" />
                                <EditableCell cellId="w1-oral" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="" />
                                <EditableCell cellId="w1-ecrit" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="La description (1H)" className="border-r-0" />
                            </TableRow>
                            <TableRow>
                                <TableCell className={cn(cellStyles, 'border-b-0 border-t-0')}>{getWeekDateRange(sequenceStartDate, 2)}</TableCell>
                                <EditableCell cellId="w2-activite" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="Enseignement des savoirs notionnels" className={cn(phaseCellStyles, 'border-b-0 border-t-0')} />
                                <EditableCell cellId="w2-situation" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="L'élève dans son environnement familial et scolaire." className="border-b-0 border-t-0" />
                                <EditableCell cellId="w2-lec-meth" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="Le commentaire de l'image (1H)" />
                                <EditableCell cellId="w2-lec-suiv" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="Lecture de l'extrait du texte N°2 (1H)" />
                                <EditableCell cellId="w2-gram" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="" />
                                <EditableCell cellId="w2-conj" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="Présent de l'indicatif (1H)" />
                                <EditableCell cellId="w2-orth" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="L'accord sujet-verbe (1H)" />
                                <EditableCell cellId="w2-vocab" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="" />
                                <EditableCell cellId="w2-oral" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="Le compte rendu oral (1H)" />
                                <EditableCell cellId="w2-ecrit" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="" className="border-r-0" />
                            </TableRow>
                            <TableRow>
                                <TableCell className={cn(cellStyles, 'border-t-0')}>{getWeekDateRange(sequenceStartDate, 3)}</TableCell>
                                <EditableCell cellId="w3-activite" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="Enseignement des savoirs notionnels" className={cn(phaseCellStyles, 'border-t-0')} />
                                <EditableCell cellId="w3-situation" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="L'élève dans son environnement familial et scolaire." className="border-t-0" />
                                <EditableCell cellId="w3-lec-meth" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="Lecture méthodique N°2 (1H)" />
                                <EditableCell cellId="w3-lec-suiv" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="Lecture de l'extrait du texte N°3 (1H)" />
                                <EditableCell cellId="w3-gram" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="La phrase complexe (1H)" />
                                <EditableCell cellId="w3-conj" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="Imparfait de l'indicatif (1H)" />
                                <EditableCell cellId="w3-orth" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="" />
                                <EditableCell cellId="w3-vocab" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="" />
                                <EditableCell cellId="w3-oral" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="" />
                                <EditableCell cellId="w3-ecrit" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="La narration (1H)" className="border-r-0" />
                            </TableRow>
                            <TableRow>
                                <TableCell className={cn(cellStyles)}>{getWeekDateRange(sequenceStartDate, 4)}</TableCell>
                                <EditableCell cellId="w4-activite" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="Intégration" className={phaseCellStyles}/>
                                <EditableCell 
                                  cellId="w4-integration"
                                  classId={forClass.id}
                                  sequenceNumber={sequenceNumber}
                                  colSpan={10}
                                  defaultValue="Activité d'intégration : En vue de la rédaction d'un portrait, l'élève sera amené à mobiliser les connaissances acquises sur la description, la narration et les outils de la langue pour présenter un membre de sa famille à ses camarades."
                                  className="border-r-0"
                                />
                            </TableRow>
                            <TableRow>
                                <TableCell className={cn(cellStyles)}>{getWeekDateRange(sequenceStartDate, 5)}</TableCell>
                                <EditableCell cellId="w5-activite" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="Évaluations" className={phaseCellStyles}/>
                                <EditableCell 
                                  cellId="w5-evaluation"
                                  classId={forClass.id}
                                  sequenceNumber={sequenceNumber}
                                  colSpan={10}
                                  defaultValue="Épreuves d'évaluation (6H) : Correction orthographique/dictée, Étude de texte, Expression écrite, Expression orale."
                                  className="border-r-0"
                                />
                            </TableRow>
                            <TableRow>
                                <TableCell className={cn(cellStyles)}>{getWeekDateRange(sequenceStartDate, 6)}</TableCell>
                                <EditableCell cellId="w6-activite" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue="Remédiation" className={phaseCellStyles}/>
                                <EditableCell 
                                  cellId="w6-remediation"
                                  classId={forClass.id}
                                  sequenceNumber={sequenceNumber}
                                  colSpan={10}
                                  defaultValue="Compte rendu des évaluations et remédiations."
                                  className="border-r-0"
                                />
                            </TableRow>
                        </TableBody>
                    </Table>
                </div>

                <Separator className="my-4"/>

                <div>
                    <h4 className="font-bold font-headline text-lg text-primary mb-2">Savoir-être</h4>
                    <p className="text-sm text-muted-foreground">
                        Écoute, Observation, Créativité, Confiance en soi, Esprit critique.
                    </p>
                </div>

            </CardContent>
        </Card>
    )
}

