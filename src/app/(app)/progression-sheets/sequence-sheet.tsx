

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
import { getLessonsForSequence, getAnnualLessonsForSubject, LessonSubject } from "@/lib/pedagogical-content"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"

const headerStyles = "text-center font-bold p-1 border-r"
const subHeaderStyles = "text-center font-semibold p-1 border-r text-sm"
const cellStyles = "p-0 border-r align-top text-xs leading-tight"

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
                    <Button variant="ghost" size="icon" className="h-6 w-6 shrink-0 print-hidden">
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
    subject: LessonSubject;
    level: string;
    className?: string;
    colSpan?: number;
}

function EditableCell({ cellId, classId, sequenceNumber, defaultValue, subject, level, className, colSpan }: EditableCellProps) {
    const { getPedagogicalCellData, updatePedagogicalCellContent, updatePedagogicalCellStatus } from useAppContext();
    const cellData = getPedagogicalCellData(classId, sequenceNumber, cellId);
    const value = cellData?.content ?? defaultValue;
    const isDone = cellData?.done ?? false;
    
    const [open, setOpen] = useState(false);
    const [currentValue, setCurrentValue] = useState(value);
    const annualLessons = getAnnualLessonsForSubject(level, subject);

    React.useEffect(() => {
        setCurrentValue(value);
    }, [value, open]);

    const handleSave = () => {
        updatePedagogicalCellContent(classId, sequenceNumber, cellId, currentValue);
        setOpen(false);
    }

    const handleStatusChange = (checked: boolean) => {
        updatePedagogicalCellStatus(classId, sequenceNumber, cellId, checked);
    }

    const hasContent = value && value.trim() !== '';

    return (
        <TableCell className={cn(cellStyles, className, "hover:bg-muted/50 transition-colors")} colSpan={colSpan}>
             <div className="relative group p-1.5 rounded min-h-[4rem] flex flex-col items-start justify-start">
                 {hasContent && (
                    <Checkbox
                        checked={isDone}
                        onCheckedChange={(checked: any) => handleStatusChange(checked)}
                        className="absolute top-1 left-1 h-3.5 w-3.5 print-hidden"
                        aria-label="Marquer comme fait"
                     />
                 )}
                <span className={cn("text-left pl-5", { 'line-through text-muted-foreground': isDone })}>{value || <span className="text-muted-foreground italic">Vide</span>}</span>
                 <Dialog open={open} onOpenChange={setOpen}>
                    <DialogTrigger asChild>
                        <Button variant="outline" size="icon" className="h-6 w-6 shrink-0 absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity print-hidden">
                            <Edit className="h-3 w-3" />
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Modifier la cellule</DialogTitle>
                            <DialogDescription>Choisissez une leçon dans la liste ou entrez un contenu personnalisé.</DialogDescription>
                        </DialogHeader>
                        <div className="py-4 space-y-4">
                            {annualLessons && annualLessons.length > 0 && (
                                <div>
                                    <Label htmlFor="lesson-select">Suggestion de leçon</Label>
                                    <Select onValueChange={(selectedValue) => setCurrentValue(selectedValue)}>
                                        <SelectTrigger id="lesson-select" className="mt-1">
                                            <SelectValue placeholder="Choisir une leçon dans le programme" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {annualLessons.map((lesson, index) => (
                                                <SelectItem key={`${lesson}-${index}`} value={lesson}>{lesson}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            )}
                            <div>
                                <Label htmlFor="cell-content">Contenu personnalisé</Label>
                                <Textarea 
                                    id="cell-content"
                                    value={currentValue}
                                    onChange={(e) => setCurrentValue(e.target.value)}
                                    className="h-24 mt-1"
                                    placeholder="Ex: Titre de la leçon (1H)"
                                />
                            </div>
                        </div>
                        <DialogFooter>
                            <DialogClose asChild><Button variant="outline">Annuler</Button></DialogClose>
                            <Button onClick={handleSave}>Enregistrer</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
        </TableCell>
    )
}

function PlaceholderCell({ className, content = "X" }: { className?: string; content?: React.ReactNode }) {
    return (
        <TableCell className={cn(cellStyles, className, "text-center")}>
            <div className="p-1.5 min-h-[4rem] flex items-center justify-center text-muted-foreground">{content}</div>
        </TableCell>
    );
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

export default function SequenceSheet({ sequenceNumber, forClass }: SequenceSheetProps) {
    const { getPedagogicalData, updatePedagogicalData } = useAppContext();
    
    const classLevel = forClass.name.split(' ')[0]; // e.g., "6ème"
    const sequenceLessons = getLessonsForSequence(classLevel, sequenceNumber);

    const pedagogicalData = getPedagogicalData(forClass.id, sequenceNumber);
    const competenceAttendue = pedagogicalData?.competenceAttendue ?? (sequenceLessons.competenceAttendue || "");
    const familleDeSituations = pedagogicalData?.familleDeSituations ?? (sequenceLessons.familleDeSituations || "");
    
    const handleSaveField = (fieldName: 'competenceAttendue' | 'familleDeSituations', newValue: string) => {
        updatePedagogicalData(forClass.id, sequenceNumber, { [fieldName]: newValue });
    }

    const schoolYear = "2025-2026"
    const schoolStartDate = new Date('2025-09-08T00:00:00')

    const getSequenceStartDate = (schoolStart: Date, sequenceNum: number) => {
        const startDate = new Date(schoolStart);
        const weeksOffset = (sequenceNum - 1) * 6;
        startDate.setDate(startDate.getDate() + weeksOffset * 7);
        return startDate;
    };

    const sequenceStartDate = getSequenceStartDate(schoolStartDate, sequenceNumber);

    const getWeekDateRange = (startDate: Date, weekNumber: number) => {
        const weekStart = new Date(startDate)
        weekStart.setDate(weekStart.getDate() + (weekNumber - 1) * 7)
        const weekEnd = new Date(weekStart)
        weekEnd.setDate(weekEnd.getDate() + 4)
        const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' }
        return `${weekStart.toLocaleDateString('fr-FR', options)} au ${weekEnd.toLocaleDateString('fr-FR', options)}`
    }
    
    const sequenceEndDate = new Date(sequenceStartDate)
    sequenceEndDate.setDate(sequenceStartDate.getDate() + (6 * 7) - 3); // 6 semaines, terminant un vendredi
    const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }
    const periodString = `Du ${sequenceStartDate.toLocaleDateString('fr-FR', options)} au ${sequenceEndDate.toLocaleDateString('fr-FR', options)}`

    const group1Classes = ['6ème', '5ème', '1ère', '2ème'];
    const isGroup1 = group1Classes.some(c => forClass.name.startsWith(c));
    const weeklyHours = isGroup1 ? 6 : 4;
    
    const notionnelHours = weeklyHours * 3;
    const integrationHours = weeklyHours;
    const evaluationHours = weeklyHours;
    const remediationHours = weeklyHours;
    const totalHours = notionnelHours + integrationHours + evaluationHours + remediationHours;
    const volumeHoraireString = `${totalHours}H (${notionnelHours}H Notionnels | ${integrationHours}H Intégration | ${evaluationHours}H Évaluation | ${remediationHours}H Remédiation)`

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
                            value={familleDeSituations as any}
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
                            {[1, 2, 3].map(weekNumber => (
                                <TableRow key={`week-${weekNumber}`} className="hover:bg-transparent">
                                    <TableCell className={cn("p-2 text-center align-middle", cellStyles, weekNumber === 3 && "border-b")}>{getWeekDateRange(sequenceStartDate, weekNumber)}</TableCell>
                                    <TableCell className={cn("text-center align-middle font-bold text-sm", cellStyles, weekNumber === 3 && "border-b")}>
                                        {weekNumber === 1 && "Enseignement des savoirs notionnels"}
                                    </TableCell>
                                    <EditableCell cellId={`w${weekNumber}-situation`} classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={(sequenceLessons.situation[weekNumber - 1] || '')} subject="situation" level={classLevel} className={weekNumber === 3 ? "border-b" : ""}/>
                                    <EditableCell cellId={`w${weekNumber}-lec-meth`} classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={(sequenceLessons.lectureMethodique[0] || '')} subject="lectureMethodique" level={classLevel} className={weekNumber === 3 ? "border-b" : ""}/>
                                    <EditableCell cellId={`w${weekNumber}-lec-suiv`} classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={(sequenceLessons.lectureSuivie[0] || '')} subject="lectureSuivie" level={classLevel} className={weekNumber === 3 ? "border-b" : ""}/>
                                    <EditableCell cellId={`w${weekNumber}-gram`} classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={(sequenceLessons.grammaire[weekNumber - 1] || '')} subject="grammaire" level={classLevel} className={weekNumber === 3 ? "border-b" : ""}/>
                                    
                                    {/* Alternating Lessons Logic */}
                                    {weekNumber === 1 ? (
                                        <EditableCell cellId={`w1-conj`} classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.conjugaison[0] || ''} subject="conjugaison" level={classLevel} className="border-b" />
                                    ) : (
                                        <PlaceholderCell className={weekNumber === 3 ? "border-b" : ""} />
                                    )}

                                    {weekNumber === 2 ? (
                                        <EditableCell cellId={`w2-orth`} classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.orthographe[0] || ''} subject="orthographe" level={classLevel} className="border-b" />
                                    ) : (
                                        <PlaceholderCell className={weekNumber === 3 ? "border-b" : ""} />
                                    )}

                                    {weekNumber === 3 ? (
                                        <EditableCell cellId={`w3-vocab`} classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.vocabulaire[0] || ''} subject="vocabulaire" level={classLevel} className="border-b"/>
                                    ) : (
                                        <PlaceholderCell className={weekNumber === 3 ? "border-b" : ""} />
                                    )}

                                    <EditableCell cellId={`w${weekNumber}-oral`} classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={(sequenceLessons.expressionOrale[weekNumber - 1] || '')} subject="expressionOrale" level={classLevel} className={weekNumber === 3 ? "border-b" : ""}/>
                                    <EditableCell cellId={`w${weekNumber}-ecrit`} classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={(sequenceLessons.expressionEcrite[weekNumber - 1] || '')} subject="expressionEcrite" level={classLevel} className={cn(weekNumber === 3 ? "border-b" : "", "border-r-0")}/>
                                </TableRow>
                            ))}
                            <TableRow className="hover:bg-transparent">
                                <TableCell className={cn("p-2 text-center align-middle", cellStyles, "border-b")}>{getWeekDateRange(sequenceStartDate, 4)}</TableCell>
                                <TableCell className={cn("text-center align-middle font-bold text-sm", cellStyles, "border-b")}>Intégration</TableCell>
                                <EditableCell cellId="w4-integration" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.integration[0] || "Activités d'intégration"} subject="integration" level={classLevel} colSpan={9} className="border-b border-r-0"/>
                            </TableRow>
                            <TableRow className="hover:bg-transparent">
                                <TableCell className={cn("p-2 text-center align-middle", cellStyles, "border-b")}>{getWeekDateRange(sequenceStartDate, 5)}</TableCell>
                                <TableCell className={cn("text-center align-middle font-bold text-sm", cellStyles, "border-b")}>Évaluations</TableCell>
                                <EditableCell cellId="w5-evaluation" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.evaluation[0] || "Évaluation des acquis"} subject="evaluation" level={classLevel} colSpan={9} className="border-b border-r-0"/>
                            </TableRow>
                             <TableRow className="hover:bg-transparent">
                                <TableCell className={cn("p-2 text-center align-middle", cellStyles)}>{getWeekDateRange(sequenceStartDate, 6)}</TableCell>
                                <TableCell className={cn("text-center align-middle font-bold text-sm", cellStyles)}>Remédiation</TableCell>
                                <EditableCell cellId="w6-remediation" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.remediation[0] || "Correction et remédiation"} subject="remediation" level={classLevel} colSpan={9} className="border-r-0"/>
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
