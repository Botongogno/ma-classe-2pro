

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
import { pedagogicalContent, getLessonsForSequence, getAnnualLessonsForSubject, LessonSubject } from "@/lib/pedagogical-content"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const headerStyles = "text-center font-bold p-1 border-r"
const subHeaderStyles = "text-center font-semibold p-1 border-r text-sm"
const cellStyles = "p-0 border-r align-top text-xs leading-tight"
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
    subject: LessonSubject;
    level: string;
    className?: string;
    colSpan?: number;
}

function EditableCell({ cellId, classId, sequenceNumber, defaultValue, subject, level, className, colSpan }: EditableCellProps) {
    const { getPedagogicalCellData, updatePedagogicalCellData } = useAppContext();
    const value = getPedagogicalCellData(classId, sequenceNumber, cellId) ?? defaultValue;
    
    const [open, setOpen] = useState(false);
    const [currentValue, setCurrentValue] = useState(value);
    const annualLessons = getAnnualLessonsForSubject(level, subject);

    React.useEffect(() => {
        setCurrentValue(value);
    }, [value, open]);

    const handleSave = () => {
        updatePedagogicalCellData(classId, sequenceNumber, cellId, currentValue);
        setOpen(false);
    }

    return (
        <TableCell className={cn(cellStyles, className)} colSpan={colSpan}>
             <div className="relative group min-h-[4rem] p-1 rounded transition-colors hover:bg-muted/50">
                {value || <span className="text-muted-foreground italic">Vide</span>}
                 <Dialog open={open} onOpenChange={setOpen}>
                    <DialogTrigger asChild>
                        <Button variant="outline" size="icon" className="h-6 w-6 shrink-0 absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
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
                                    <Label htmlFor="lesson-select">Suggéstion de leçon</Label>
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
    const defaultContent = pedagogicalContent[classLevel as keyof typeof pedagogicalContent] || {};
    const sequenceLessons = getLessonsForSequence(classLevel, sequenceNumber);

    const pedagogicalData = getPedagogicalData(forClass.id, sequenceNumber);

    const competenceAttendue = pedagogicalData?.competenceAttendue ?? defaultContent.sequences?.[`sequence${sequenceNumber}`]?.competenceAttendue ?? "";
    const familleDeSituations = pedagogicalData?.familleDeSituations ?? defaultContent.sequences?.[`sequence${sequenceNumber}`]?.familleDeSituations ?? "";
    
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
                            {/* Semaine 1 */}
                            <TableRow>
                                <TableCell className={cn("p-2", cellStyles)}>{getWeekDateRange(sequenceStartDate, 1)}</TableCell>
                                <TableCell className={cn(phaseCellStyles)}>Enseignement des savoirs notionnels</TableCell>
                                <EditableCell cellId="w1-situation" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.situation[0]} subject="situation" level={classLevel}/>
                                <EditableCell cellId="w1-lec-meth" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.lectureMethodique[0]} subject="lectureMethodique" level={classLevel}/>
                                <EditableCell cellId="w1-lec-suiv" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.lectureSuivie[0]} subject="lectureSuivie" level={classLevel}/>
                                <EditableCell cellId="w1-gram" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.grammaire[0]} subject="grammaire" level={classLevel}/>
                                <EditableCell cellId="w1-conj" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.conjugaison[0]} subject="conjugaison" level={classLevel}/>
                                <EditableCell cellId="w1-orth" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.orthographe[0]} subject="orthographe" level={classLevel}/>
                                <EditableCell cellId="w1-vocab" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.vocabulaire[0]} subject="vocabulaire" level={classLevel}/>
                                <EditableCell cellId="w1-oral" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.expressionOrale[0]} subject="expressionOrale" level={classLevel}/>
                                <EditableCell cellId="w1-ecrit" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.expressionEcrite[0]} subject="expressionEcrite" level={classLevel} className="border-r-0"/>
                            </TableRow>
                            {/* Semaine 2 */}
                             <TableRow>
                                <TableCell className={cn("p-2", cellStyles)}>{getWeekDateRange(sequenceStartDate, 2)}</TableCell>
                                <TableCell className={cn(phaseCellStyles)}>Enseignement des savoirs notionnels</TableCell>
                                <EditableCell cellId="w2-situation" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.situation[1]} subject="situation" level={classLevel}/>
                                <EditableCell cellId="w2-lec-meth" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.lectureMethodique[1]} subject="lectureMethodique" level={classLevel}/>
                                <EditableCell cellId="w2-lec-suiv" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.lectureSuivie[1]} subject="lectureSuivie" level={classLevel}/>
                                <EditableCell cellId="w2-gram" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.grammaire[1]} subject="grammaire" level={classLevel}/>
                                <EditableCell cellId="w2-conj" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.conjugaison[1]} subject="conjugaison" level={classLevel}/>
                                <EditableCell cellId="w2-orth" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.orthographe[1]} subject="orthographe" level={classLevel}/>
                                <EditableCell cellId="w2-vocab" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.vocabulaire[1]} subject="vocabulaire" level={classLevel}/>
                                <EditableCell cellId="w2-oral" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.expressionOrale[1]} subject="expressionOrale" level={classLevel}/>
                                <EditableCell cellId="w2-ecrit" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.expressionEcrite[1]} subject="expressionEcrite" level={classLevel} className="border-r-0"/>
                            </TableRow>
                            {/* Semaine 3 */}
                           <TableRow>
                                <TableCell className={cn("p-2", cellStyles)}>{getWeekDateRange(sequenceStartDate, 3)}</TableCell>
                                <TableCell className={cn(phaseCellStyles, "border-b")}>Enseignement des savoirs notionnels</TableCell>
                                <EditableCell cellId="w3-situation" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.situation[2]} subject="situation" level={classLevel} className="border-b" />
                                <EditableCell cellId="w3-lec-meth" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.lectureMethodique[2]} subject="lectureMethodique" level={classLevel} className="border-b" />
                                <EditableCell cellId="w3-lec-suiv" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.lectureSuivie[2]} subject="lectureSuivie" level={classLevel} className="border-b" />
                                <EditableCell cellId="w3-gram" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.grammaire[2]} subject="grammaire" level={classLevel} className="border-b" />
                                <EditableCell cellId="w3-conj" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.conjugaison[2]} subject="conjugaison" level={classLevel} className="border-b" />
                                <EditableCell cellId="w3-orth" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.orthographe[2]} subject="orthographe" level={classLevel} className="border-b" />
                                <EditableCell cellId="w3-vocab" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.vocabulaire[2]} subject="vocabulaire" level={classLevel} className="border-b" />
                                <EditableCell cellId="w3-oral" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.expressionOrale[2]} subject="expressionOrale" level={classLevel} className="border-b" />
                                <EditableCell cellId="w3-ecrit" classId={forClass.id} sequenceNumber={sequenceNumber} defaultValue={sequenceLessons.expressionEcrite[2]} subject="expressionEcrite" level={classLevel} className="border-b border-r-0"/>
                            </TableRow>
                             {/* Semaine 4 */}
                            <TableRow>
                                <TableCell className={cn("p-2", cellStyles)}>{getWeekDateRange(sequenceStartDate, 4)}</TableCell>
                                <TableCell className={cn(phaseCellStyles, "border-b")}>Intégration</TableCell>
                                <EditableCell 
                                  cellId="w4-integration"
                                  classId={forClass.id}
                                  sequenceNumber={sequenceNumber}
                                  colSpan={10}
                                  defaultValue={"Activités d'intégration"}
                                  subject="integration"
                                  level={classLevel}
                                  className="border-b border-r-0"
                                />
                            </TableRow>
                             {/* Semaine 5 */}
                            <TableRow>
                                <TableCell className={cn("p-2", cellStyles)}>{getWeekDateRange(sequenceStartDate, 5)}</TableCell>
                                <TableCell className={cn(phaseCellStyles, "border-b")}>Évaluations</TableCell>
                                <EditableCell 
                                  cellId="w5-evaluation"
                                  classId={forClass.id}
                                  sequenceNumber={sequenceNumber}
                                  colSpan={10}
                                  defaultValue={"Évaluation des acquis"}
                                  subject="evaluation"
                                  level={classLevel}
                                  className="border-b border-r-0"
                                />
                            </TableRow>
                             {/* Semaine 6 */}
                            <TableRow>
                                <TableCell className={cn("p-2", cellStyles)}>{getWeekDateRange(sequenceStartDate, 6)}</TableCell>
                                <TableCell className={cn(phaseCellStyles)}>Remédiation</TableCell>
                                <EditableCell 
                                  cellId="w6-remediation"
                                  classId={forClass.id}
                                  sequenceNumber={sequenceNumber}
                                  colSpan={10}
                                  defaultValue={"Correction et remédiation"}
                                  subject="remediation"
                                  level={classLevel}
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

    
