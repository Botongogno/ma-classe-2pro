

type LevelContent = {
    sequences: {
        [sequenceNumber: number]: {
            competenceAttendue: string;
            familleDeSituations: string;
        }
    };
    lessons: {
        situation: string[];
        lectureMethodique: string[];
        lectureSuivie: string[];
        grammaire: string[];
        conjugaison: string[];
        orthographe: string[];
        vocabulaire: string[];
        expressionOrale: string[];
        expressionEcrite: string[];
    };
};

export const pedagogicalContent: { [level: string]: LevelContent } = {
    '6ème': {
        sequences: {
            1: {
                competenceAttendue: "À la fin de cette séquence, l'élève sera capable de mobiliser les savoirs et savoir-faire appropriés pour comprendre et/ou produire un texte court et simple qui met en scène une situation de la vie quotidienne.",
                familleDeSituations: "Utilisation de la lecture, de l’écriture et de l’oral pour satisfaire les besoins de la vie courante (déplacements, respect des consignes, divertissement, vie scolaire, etc.)"
            }
        },
        lessons: {
            situation: [
                "Déplacements quotidiens. Respect des consignes.",
                "Divertissement en famille et entre amis. Participation à la vie en milieu scolaire.",
                "Pratique d’une activité de sport. Interaction avec des proches.",
                // ... add more for other sequences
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
                "Phrase simple (1H)", "Verbes d’état/verbes d’action (1H)",
                 // Add more... (13 more for a total of 18)
            ],
            conjugaison: [
                "Les temps de l’indicatif (1H)", "Les groupes des verbes (1H)", 
                // Add more... (4 more for a total of 6)
            ],
            orthographe: [
                "Phonétique (voyelles, consonnes, semi-voyelles) (1H)", "Les lettres (majuscules et minuscules) (1H)",
                // Add more... (4 more for a total of 6)
            ],
            vocabulaire: [
                "Utilisation du dictionnaire (1H)", "Champs lexicaux : famille et milieu scolaire (1H)",
                // Add more... (4 more for a total of 6)
            ],
            expressionOrale: [
                "Le code oral (1H)", "Le compte rendu oral (1H)", "Le débat (1H)",
                "La récitation (1H)",
                // Add more... (14 more for a total of 18)
            ],
            expressionEcrite: [
                "La narration (1H)", "La description (1H)", "L’information (1H)",
                // Add more... (15 more for a total of 18)
            ],
        }
    },
};

const lessonCountsPerSequence: { [subject: string]: number } = {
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

export function getLessonsForSequence(level: string, sequence: number) {
    const levelContent = pedagogicalContent[level as keyof typeof pedagogicalContent];
    if (!levelContent) {
        // Return an empty structure if the level is not defined
        return Object.keys(lessonCountsPerSequence).reduce((acc, subject) => {
            acc[subject as keyof typeof lessonCountsPerSequence] = [];
            return acc;
        }, {} as { [subject: string]: string[] });
    }

    const sequenceLessons: { [subject: string]: string[] } = {};

    for (const subject in lessonCountsPerSequence) {
        const count = lessonCountsPerSequence[subject];
        const startIndex = (sequence - 1) * count;
        const endIndex = startIndex + count;
        
        const annualLessons = levelContent.lessons[subject as keyof typeof levelContent.lessons] || [];
        
        // Slice the lessons for the current sequence, padding with empty strings if necessary
        const lessons = Array.from({ length: count }, (_, i) => annualLessons[startIndex + i] || "");
        sequenceLessons[subject] = lessons;
    }

    return sequenceLessons as {
        situation: string[];
        lectureMethodique: string[];
        lectureSuivie: string[];
        grammaire: string[];
        conjugaison: string[];
        orthographe: string[];
        vocabulaire: string[];
        expressionOrale: string[];
        expressionEcrite: string[];
    };
}
