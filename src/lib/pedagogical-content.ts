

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
            familleDeSituations: string | string[];
        }
    };
    lessons: {
        [key in LessonSubject]?: string[];
    };
};

export const pedagogicalContent: { [level: string]: LevelContent } = {
  "6ème": {
    "sequences": {
      "sequence1": {
        "competenceAttendue": "Dans une situation de communication donnée, l’apprenant produira, à l’oral comme à l’écrit, dans une langue correcte et usuelle, un dialogue relatif à une situation de vie quotidienne.",
        "familleDeSituations": [
          "Écrire pour rapporter les paroles échangées par/entre deux interlocuteurs sur un/des aspect(s) de la vie quotidienne.",
          "Parler pour interagir avec un membre de son entourage sur une situation de la vie quotidienne."
        ]
      },
      "sequence2": {
        "competenceAttendue": "Dans une situation de communication donnée, l’apprenant produira, dans une langue correcte et usuelle, une lettre privée pour informer/répondre ses proches sur une/des question(s) socioculturelle(s).",
        "familleDeSituations": [
          "Lire, écouter et écrire pour satisfaire les besoins relatifs à la vie socioculturelle."
        ]
      },
      "sequence3": {
        "competenceAttendue": "Face à une situation – problème liée à la citoyenneté ou à l’environnement, l’apprenant produira, à l’oral comme à l’écrit, dans une langue correcte et usuelle, un texte descriptif.",
        "familleDeSituations": [
          "Écrire pour présenter/décrire son environnement, une personne ou un animal.",
          "Parler pour restituer un texte descriptif mémorisé."
        ]
      },
      "sequence4": {
        "competenceAttendue": "Face à une situation-problème liée à la vie économique, l’apprenant produira, à l’oral comme à l’écrit, dans une langue correcte et usuelle, un texte descriptif.",
        "familleDeSituations": [
          "Écrire pour présenter/décrire son environnement économique.",
          "Parler pour commenter une image relative à la vie économique."
        ]
      },
      "sequence5": {
        "competenceAttendue": "Face à une situation-problème relative au bien-être et à la santé, l’apprenant produira, à l’oral comme à l’écrit, dans une langue correcte et usuelle, un récit à portée éducative.",
        "familleDeSituations": [
          "Écrire pour produire un récit éducatif sur le bien-être et la santé.",
          "Parler pour rendre compte d’un texte lu."
        ]
      },
      "sequence6": {
        "competenceAttendue": "Face à une situation-problème relative aux médias et à la communication, l’apprenant produira, à l’oral comme à l’écrit, dans une langue correcte et usuelle, un texte narratif.",
        "familleDeSituations": [
          "Écrire un texte narratif pour informer sur l’utilisation judicieuse des médias/des réseaux sociaux.",
          "Parler pour représenter un texte dramatisé (mis en scène)."
        ]
      }
    },
    "lessons": {
      "situation": [
        "Écrire pour rapporter les paroles échangées par/entre deux interlocuteurs sur un/des aspect(s) de la vie quotidienne.",
        "Parler pour interagir avec un membre de son entourage sur une situation de la vie quotidienne.",
        "Lire, écouter et écrire pour satisfaire les besoins relatifs à la vie socioculturelle.",
        "Écrire pour présenter/décrire son environnement, une personne ou un animal.",
        "Parler pour restituer un texte descriptif mémorisé.",
        "Écrire pour présenter/décrire son environnement économique.",
        "Parler pour commenter une image relative à la vie économique.",
        "Écrire pour produire un récit éducatif sur le bien-être et la santé.",
        "Parler pour rendre compte d’un texte lu.",
        "Écrire un texte narratif pour informer sur l’utilisation judicieuse des médias/des réseaux sociaux.",
        "Parler pour représenter un texte dramatisé (mis en scène)."
      ],
      "lectureMethodique": [
        "Lecture méthodique"
      ],
      "lectureSuivie": [
        "Les Contes de Korotomou d’Amadou Koné",
        "Les Bimanes de Sévérin Cécile Abéga",
        "Les chants de la forêt de Lucien Anya Noa"
      ],
      "grammaire": [
        "Les types de phrases obligatoires : interrogative, impérative, exclamative",
        "Le registre familier",
        "Les pronoms personnels/possessifs",
        "La phrase minimale",
        "Le registre courant",
        "Les formes de phrases : négative, affirmative",
        "Les verbes d’état et les verbes d’action",
        "L’accord sujet-verbe : règle générale et cas particuliers",
        "Les expansions du nom : l’adjectif qualificatif et le complément du nom",
        "Le groupe nominal : le déterminant, le nom, l’adjectif qualificatif",
        "La phrase négative",
        "Les pronoms relatifs sujets",
        "Les temps du récit : le présent, l’imparfait et le passé simple de l’indicatif",
        "Les adverbes",
        "La voix active/la voix passive",
        "Le groupe verbal : le verbe, les compléments, les adjectifs",
        "Les fonctions dans la phrase : l’épithète et l’attribut du sujet",
        "Les fonctions dans la phrase : le complément d’objet"
      ],
      "conjugaison": [
        "Les temps simples de l’indicatif : le présent et le futur simple",
        "Les temps composés de l’indicatif : le passé composé et le futur antérieur",
        "Les auxiliaires : Avoir et Être",
        "Le groupe des verbes",
        "Les verbes des 2ème et 3ème groupes au passé simple de l’indicatif",
        "Les verbes pronominaux aux temps composés de l’indicatif (règle générale)",
        "Les temps composés de l’indicatif : le passé antérieur et le futur antérieur"
      ],
      "orthographe": [
        "La ponctuation dans le dialogue",
        "Les homophones lexicaux : père/pair/paire ; mère/mer/maire",
        "L’utilisation des lettres majuscules et des lettres minuscules",
        "Les homophones grammaticaux : a/à ; son/sont ; ce/se",
        "Le pluriel des noms : règle générale ; cas particuliers (noms en « au », « eu »)",
        "Le pluriel des noms composés",
        "La ponctuation à l’intérieur de la phrase"
      ],
      "vocabulaire": [
        "Le vocabulaire de la famille/de l’école la formation des mots : la dérivation",
        "Le lexique des sentiments/des sensations Les synonymes/les antonymes",
        "Le lexique lié à la citoyenneté et à l’environnement : les homonymes",
        "Le vocabulaire relatif à la vie économique : les paronymes",
        "La formation des mots : la composition",
        "Le vocabulaire des médias et de la communication"
      ],
      "expressionOrale": [
        "Le code oral : Les moyens de communication non-verbale",
        "Le code oral : les formules de politesse, l’utilisation des verbes introducteurs, des temps verbaux et des adverbes propres au discours oral",
        "Le compte rendu oral : préparer le compte rendu oral d’un texte lu",
        "Le compte rendu oral : rédiger le compte rendu oral d’un texte lu",
        "Le compte rendu oral : présenter le compte rendu oral d’un texte lu",
        "La récitation : les techniques de mémorisation",
        "La récitation : utiliser la gestuelle appropriée et les techniques de diction",
        "La récitation : déclamer un poème",
        "Commentaire de l’image : identifier la nature de l’image et en décrire les composantes",
        "Commentaire de l’image : analyse et interprétation",
        "Commenter une image liée à une activité économique",
        "Le compte rendu oral : lire un texte en prenant des notes",
        "Le compte rendu oral : organiser un compte rendu",
        "Présenter un compte rendu",
        "La dramatisation : la préparation : lecture et distribution des rôles",
        "La dramatisation : la mémorisation et la mise en scène",
        "La dramatisation : la restitution"
      ],
      "expressionEcrite": [
        "Le dialogue : ponctuer un dialogue",
        "Le dialogue : faire parler des personnages",
        "Produire un dialogue bien structuré : avec une introduction, un corps du devoir et une conclusion",
        "La lettre privée : l’en-tête et la formule finale",
        "La lettre privée : le corps de la lettre",
        "Produire une lettre privée",
        "Faire le portrait physique d’une personne ou d’un animal",
        "Faire le portrait moral d’une personne ou d’un animal",
        "Produire un portrait",
        "La description : nommer et qualifier l’objet/le lieu et en déterminer les composantes",
        "Organiser la description",
        "Enrichir la description",
        "La narration : présenter le cadre spatio-temporel et les personnages d’un récit",
        "La narration : construire le schéma narratif",
        "Produire un texte narratif",
        "La narration : raconter le début d’une histoire",
        "La narration : raconter la suite d’une histoire",
        "La narration : raconter un événement du début jusqu’à la fin"
      ],
      "integration": [
        "Expression écrite : Proposer une tâche sur la production d’un dialogue écrit en fonction des situations de vie de vos élèves au quotidien. Expression orale : Proposer une tâche sur la production d’un dialogue oral en fonction des situations de vies vos élèves au quotidien.",
        "Expression écrite : Tu as assisté à une cérémonie de dot dans ton village. Émerveillé(e) par la richesse de ta culture, tu décides d’en parler à tes ami(e)s de cultures différentes pour leur faire part de ton admiration. Écris une lettre privée dans laquelle : 1. Tu présentes correctement l’en-tête de ta lettre. 2. Tu racontes, dans un paragraphe de sept lignes environ, le déroulement de la cérémonie. Et dans un autre paragraphe d’égale longueur, tu présentes deux faits qui t’ont marqué(e). 3. Tu produis une formule finale et tu signes ta lettre. Expression orale : L’enseignant propose un extrait Des Contes de Korotomou assorti des consignes invitant les apprenants à préparer, rédiger et présenter un compte-rendu oral.",
        "Expression orale : L’enseignant choisira un texte assorti de consignes invitant l’apprenant à le déclamer en respectant l’intonation et en utilisant une gestuelle appropriée.",
        "Expression écrite : Pendant les vacances, tu as aidé tes parents à mener une activité génératrice de revenus qui t’a permis de gagner beaucoup d’argent. Intéressé(e), ton/ta camarade veut savoir quelle activité tu as réalisée et où tu l’as pratiquée. Produis un texte descriptif dans lequel : 1. Tu nommes, dans une introduction de cinq lignes environ, l’activité menée et le lieu où tu l’as exercée. 2. Tu décris, dans un paragraphe d’une dizaine de lignes, le cadre où se déroulaient les activités. Et, dans un autre paragraphe d’égale longueur, tu présentes les produits que tu vendais. 3. Tu indiques à ton/ta camarade, dans une conclusion de cinq lignes environ, deux astuces que tu as utilisées pour réaliser plus de ventes. Oral : L’enseignant proposera une image relative à la vie économique assortie de consignes appelant les apprenants à déterminer la nature de l’image, à la décrire, à l’analyser et à l’interpréter.",
        "Expression écrite : Après avoir consommé un médicament acheté dans la rue, un membre de ta famille a eu un malaise. Choqué(e) par cette situation, tu décides de raconter l’histoire à tes proches pour les mettre en garde contre la consommation des médicaments de la rue. Produis un texte narratif dans lequel : 1. Tu présentes, dans une introduction de cinq lignes environ, les circonstances de l’incident. 2. Tu racontes, dans un paragraphe d’une dizaine de lignes, les manifestations de ce malaise. Et, dans un autre paragraphe d’égale longueur, tu relates les actions menées par l’entourage pour sauver le malade. 3. Tu exprimes, dans une conclusion de cinq lignes environ, deux sentiments que tu as éprouvés suite à cet incident. Expression orale : L’enseignant choisira un texte relatif au bien-être et/ou à la santé et formulera les consignes appelant la production d’un compte-rendu.",
        "Expression écrite : À la suite d’un violent orage, la toiture de plusieurs maisons dans ton quartier a été emportée, laissant les populations dans un désarroi total. Tu décides de relayer cette information sur les réseaux sociaux en vue de mobiliser l’aide auprès des âmes de bonne volonté. Produis un texte narratif dans lequel : 1. Tu présentes, dans une introduction de cinq lignes environ, les circonstances de l’incident. 2. Tu relates, dans un paragraphe d’une dizaine de lignes, le déroulement, de l’incident. Et, dans un autre paragraphe d’égale longueur, tu présentes les dégâts causés par ce violent orage. 3. Tu conclus ton récit en cinq lignes environ, en exprimant deux sentiments que tu as éprouvés face à la situation vécue. Expression orale : L’enseignant choisit un texte en rapport avec le module « Médias et communication », et formule des consignes relatives à la dramatisation."
      ],
      "evaluation": [
        "Épreuves de français Étude de texte : 1H ; Correction orthographique/dictée : 1H Expression écrite : 2H ; Expression orale : 2H"
      ],
      "remediation": [
        "Compte rendu et remédiations",
        "Compte rendu et remédiations : Erreurs récurrentes constatées lors des corrections Catégorisation de ces erreurs Dispositif de remédiation retenu",
        "Compte rendu et remédiations : Erreurs récurrentes constatées durant les corrections Catégorisation de ces erreurs Dispositif de remédiation retenu"
      ]
    }
  }
};

const lessonCountsPerSequence: { [subject in LessonSubject]?: number } = {
    situation: 2,
    lectureMethodique: 0, // Not distributed per sequence
    lectureSuivie: 0, // Not distributed per sequence
    grammaire: 3, 
    conjugaison: 1,
    orthographe: 1,
    vocabulaire: 1,
    expressionOrale: 3,
    expressionEcrite: 3,
    integration: 1,
    evaluation: 1,
    remediation: 1,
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
    }, {} as Record<LessonSubject, (string | undefined)[]>);

    if (!levelContent) {
        return {
          ...emptyResult,
          competenceAttendue: '',
          familleDeSituations: [],
        };
    }

    const sequenceKey = `sequence${sequence}`;
    const sequenceData = levelContent.sequences[sequenceKey] || {};
    
    const sequenceLessons: Record<string, any> = {
      competenceAttendue: sequenceData.competenceAttendue || '',
      familleDeSituations: Array.isArray(sequenceData.familleDeSituations) ? sequenceData.familleDeSituations.join(' ') : (sequenceData.familleDeSituations || ""),
    };

    for (const subject in lessonCountsPerSequence) {
        const key = subject as LessonSubject;
        const count = lessonCountsPerSequence[key];
        
        if (count === undefined || count === 0) continue;

        const annualLessons = levelContent.lessons[key] || [];
        const lessonsForSequence = [];

        const startIndex = (sequence - 1) * count;

        for (let i = 0; i < count; i++) {
          lessonsForSequence.push(annualLessons[startIndex + i] || '');
        }

        sequenceLessons[key] = lessonsForSequence;
    }

    // Special handling for subjects not distributed per sequence
    if (levelContent.lessons.lectureMethodique) {
        sequenceLessons.lectureMethodique = [levelContent.lessons.lectureMethodique[0] || ''];
    }
    if (levelContent.lessons.lectureSuivie && levelContent.lessons.lectureSuivie[sequence - 1]) {
       // A bit more logic could be needed if oeuvres span multiple sequences
       const oeuvreIndex = Math.floor((sequence - 1) / 2);
       sequenceLessons.lectureSuivie = [levelContent.lessons.lectureSuivie[oeuvreIndex] || ''];
    }


    return sequenceLessons as Record<LessonSubject, string[]> & { competenceAttendue: string; familleDeSituations: string; };
}


  