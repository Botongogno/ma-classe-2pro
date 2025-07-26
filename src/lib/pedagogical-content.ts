

export type LessonSubject = 
    | 'situation' 
    | 'lectureMethodique' 
    | 'lectureSuivie' 
    | 'grammaire' 
    | 'conjugaison' 
    | 'orthographe' 
    | 'vocabulaire' 
    | 'expressionOrale' 
    | 'expressionEcrite'
    | 'integration'
    | 'evaluation'
    | 'remediation';


type LevelContent = {
    sequences: {
        [sequenceKey: string]: {
            competenceAttendue: string;
            familleDeSituations: string;
        }
    };
    lessons: {
        [key in LessonSubject]?: string[];
    };
};

export const pedagogicalContent: { [level: string]: LevelContent } = {
    '6ème': {
        sequences: {
            sequence1: {
                competenceAttendue: "À la fin de cette séquence, l'élève sera capable de mobiliser les savoirs et savoir-faire appropriés pour comprendre et/ou produire un texte court et simple qui met en scène une situation de la vie quotidienne.",
                familleDeSituations: "Utilisation de la lecture, de l’écriture et de l’oral pour satisfaire les besoins de la vie courante (déplacements, respect des consignes, divertissement, vie scolaire, etc.)"
            }
        },
        lessons: {
            situation: [
                "Déplacements quotidiens. Respect des consignes.",
                "Divertissement en famille et entre amis. Participation à la vie en milieu scolaire.",
                "Pratique d’une activité de sport. Interaction avec des proches.",
            ],
            lectureMethodique: [
                "Lecture texte 1 (Vie quotidienne)", "Lecture texte 2 (Vie quotidienne)", "Lecture texte 3 (EVF/EMP/VIH ET SIDA)",
                "Lecture texte 4", "Lecture texte 5", "Lecture texte 6 (EVF/EMP/VIH ET SIDA)",
                "Lecture texte 7", "Lecture texte 8", "Lecture texte 9 (EVF/EMP/VIH ET SIDA)",
                "Lecture texte 10", "Lecture texte 11", "Lecture texte 12 (EVF/EMP/VIH ET SIDA)",
                "Lecture texte 13", "Lecture texte 14", "Lecture texte 15 (EVF/EMP/VIH ET SIDA)",
                "Lecture texte 16", "Lecture texte 17", "Lecture texte 18 (EVF/EMP/VIH ET SIDA)",
            ],
            lectureSuivie: [
                "Activités augurales (Œuvre 1)", "Lecture extrait 1 (Œuvre 1)", "Lecture extrait 2 (Œuvre 1)",
                "Lecture extrait 3 (Œuvre 1)", "Lecture extrait 4 (Œuvre 1)", "Bilan de l’étude de l’œuvre 1",
                "Activités augurales (Œuvre 2)", "Lecture extrait 1 (Œuvre 2)", "Lecture extrait 2 (Œuvre 2)",
                "Lecture extrait 3 (Œuvre 2)", "Lecture extrait 4 (Œuvre 2)", "Bilan de l’étude de l’œuvre 2",
                "Activités augurales (Œuvre 3)", "Lecture extrait 1 (Œuvre 3)", "Lecture extrait 2 (Œuvre 3)",
                "Lecture extrait 3 (Œuvre 3)", "Lecture extrait 4 (Œuvre 3)", "Bilan de l’étude de l’œuvre 3",
            ],
            grammaire: [
                "Communication verbale/non verbale (1H)", "Situations de communication (1H)", "Classes de mots (1H)",
                "Phrase simple (1H)", "Verbes d’état/verbes d’action (1H)", "Types et formes de phrases (1H)",
                "Les constituants de la phrase (1H)", "La ponctuation (1H)", "Les déterminants (1H)",
                "Le nom et le groupe nominal (1H)", "L'adjectif qualificatif (1H)", "Le pronom (1H)",
                "L'adverbe (1H)", "La préposition (1H)", "La conjonction (1H)",
                "L'interjection (1H)", "Les fonctions (Sujet, Verbe, Complément) (1H)", "Expansion du nom (1H)",
            ],
            conjugaison: [
                "Les temps de l’indicatif (1H)", "Les groupes des verbes (1H)", "Présent de l'indicatif (1H)",
                "Imparfait de l'indicatif (1H)", "Futur simple de l'indicatif (1H)", "Passé composé de l'indicatif (1H)",
            ],
            orthographe: [
                "Phonétique (voyelles, consonnes, semi-voyelles) (1H)", "Les lettres (majuscules et minuscules) (1H)",
                "L'accord du verbe avec le sujet (1H)", "L'accord de l'adjectif qualificatif (1H)",
                "Le pluriel des noms (1H)", "Les accents (1H)",
            ],
            vocabulaire: [
                "Utilisation du dictionnaire (1H)", "Champs lexicaux : famille et milieu scolaire (1H)",
                "Synonymes et antonymes (1H)", "Homonymes (1H)",
                "Familles de mots (1H)", "Préfixes et suffixes (1H)",
            ],
            expressionOrale: [
                "Le code oral (1H)", "Le compte rendu oral (1H)", "Le débat (1H)",
                "La récitation (1H)", "Décrire oralement (1H)", "Raconter oralement (1H)",
                "Expliquer oralement (1H)", "Argumenter oralement (1H)", "Présenter un exposé (1H)",
                "Mener une interview (1H)", "Jouer une saynète (1H)", "Exprimer ses sentiments (1H)",
                "Donner son opinion (1H)", "Reformuler (1H)", "La prise de parole en public (1H)",
                "L'écoute active (1H)", "Le dialogue (1H)", "La narration orale (1H)",
            ],
            expressionEcrite: [
                "La narration (1H)", "La description (1H)", "L’information (1H)",
                "Le schéma narratif (1H)", "Le portrait (1H)", "La lettre (1H)",
                "Rédiger un dialogue (1H)", "Écrire un poème (1H)", "Rédiger un conte (1H)",
                "Le résumé (1H)", "La fiche de lecture (1H)", "La bande dessinée (1H)",
                "L'article de journal (1H)", "L'annonce (1H)", "Le courriel (1H)",
                "Le dépliant (1H)", "La carte postale (1H)", "La prise de notes (1H)",
            ],
        }
    },
};

const lessonCountsPerSequence: { [subject in LessonSubject]?: number } = {
    situation: 3,
    lectureMethodique: 3,
    lectureSuivie: 3,
    grammaire: 3, 
    conjugaison: 1,
    orthographe: 1,
    vocabulaire: 1,
    expressionOrale: 3,
    expressionEcrite: 3,
};

// Function to get the full list of lessons for a subject for the whole year
export function getAnnualLessonsForSubject(level: string, subject: LessonSubject): string[] {
    const levelContent = pedagogicalContent[level as keyof typeof pedagogicalContent];
    if (!levelContent || !levelContent.lessons[subject]) {
        return [];
    }
    return levelContent.lessons[subject]!;
}

export function getLessonsForSequence(level: string, sequence: number) {
    const levelContent = pedagogicalContent[level as keyof typeof pedagogicalContent];
    
    const emptyResult = Object.keys(lessonCountsPerSequence).reduce((acc, subject) => {
        acc[subject as keyof typeof lessonCountsPerSequence] = [];
        return acc;
    }, {} as Record<LessonSubject, string[]>);

    if (!levelContent) {
        return emptyResult;
    }

    const sequenceLessons: Record<LessonSubject, string[]> = emptyResult;

    for (const subject in lessonCountsPerSequence) {
        const key = subject as LessonSubject;
        const count = lessonCountsPerSequence[key];
        
        if (count === undefined) continue;

        const startIndex = (sequence - 1) * count;
        const endIndex = startIndex + count;
        
        const annualLessons = levelContent.lessons[key] || [];
        
        const lessons = Array.from({ length: count }, (_, i) => annualLessons[startIndex + i] || "");
        sequenceLessons[key] = lessons;
    }

    return sequenceLessons;
}
