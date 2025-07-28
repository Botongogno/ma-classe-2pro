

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
            familleDeSituations: string[];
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
  },
  "5ème": {
    "sequences": {
      "sequence1": {
        "competenceAttendue": "Face à une situation-problème liée à la vie quotidienne, l’apprenant produira, à l’oral comme à l’écrit, dans une langue correcte et usuelle, un texte descriptif.",
        "familleDeSituations": [
          "Écrire pour présenter un lieu, un personnage ou une activité de la vie quotidienne.",
          "Parler pour commenter une image relative à une situation de la vie quotidienne."
        ]
      },
      "sequence2": {
        "competenceAttendue": "Pour rendre compte de la vie en société, l’apprenant produira, à l’oral comme à l’écrit, dans une langue correcte et usuelle, un texte narratif.",
        "familleDeSituations": [
          "Écrire pour relater un événement relatif à la vie socioculturelle.",
          "Parler pour rendre compte d’une situation de la vie socioculturelle."
        ]
      },
      "sequence3": {
        "competenceAttendue": "Face à une situation-problème liée à la citoyenneté ou à l’environnement, l’apprenant produira, à l’oral comme à l’écrit, dans une langue correcte et usuelle, un texte argumentatif.",
        "familleDeSituations": [
          "Écrire/parler pour exprimer son point de vue sur les problèmes liés à la citoyenneté et à l’environnement."
        ]
      },
      "sequence4": {
        "competenceAttendue": "Face à une situation-problème liée à la vie économique, l’apprenant produira, à l’oral comme à l’écrit, dans une langue correcte et usuelle, un texte argumentatif.",
        "familleDeSituations": [
          "Écrire pour produire un texte argumentatif sur les questions économiques.",
          "Parler pour défendre son point de vue sur les réalités dans le cadre d’un débat."
        ]
      },
      "sequence5": {
        "competenceAttendue": "Face à une situation-problème liée au bien-être et à la santé, l’apprenant produira, à l’oral comme à l’écrit, dans une langue correcte et usuelle, un texte injonctif.",
        "familleDeSituations": [
          "Écrire/Parler pour sensibiliser ses proches sur le bien-être et la santé."
        ]
      },
      "sequence6": {
        "competenceAttendue": "Face à une situation-problème liée aux médias et à la communication, l’apprenant produira, à l’oral comme à l’écrit, dans une langue correcte et usuelle, divers textes informatifs.",
        "familleDeSituations": [
          "Écrire/Parler pour produire divers textes informatifs sur les réalités diverses."
        ]
      }
    },
    "lessons": {
      "situation": [
        "Écrire pour présenter un lieu, un personnage ou une activité de la vie quotidienne.",
        "Parler pour commenter une image relative à une situation de la vie quotidienne.",
        "Écrire pour relater un événement relatif à la vie socioculturelle.",
        "Parler pour rendre compte d’une situation de la vie socioculturelle.",
        "Écrire/parler pour exprimer son point de vue sur les problèmes liés à la citoyenneté et à l’environnement.",
        "Écrire pour produire un texte argumentatif sur les questions économiques.",
        "Parler pour défendre son point de vue sur les réalités dans le cadre d’un débat.",
        "Écrire/Parler pour sensibiliser ses proches sur le bien-être et la santé.",
        "Écrire/Parler pour produire divers textes informatifs sur les réalités diverses."
      ],
      "lectureMethodique": [
        "Lecture méthodique"
      ],
      "lectureSuivie": [
        "Cœur du sahel de Djaïli Amadou Amal",
        "Trois prétendants… un mari de Guillaume Oyono Mbia",
        "L’attachement au sol natal d’Ernest Alima"
      ],
      "grammaire": [
        "Les degrés de signification de l’adjectif qualificatif : les comparatifs",
        "Les degrés de signification de l’adjectif qualificatif : les superlatifs",
        "Le discours direct et le discours indirect",
        "La phrase déclarative et la phrase interrogative",
        "Les reprises nominales et pronominales",
        "La subordonnée complétive",
        "Les classes grammaticales du sujet",
        "Les compléments d’objet du verbe",
        "Les subordonnées infinitives",
        "Les subordonnées participiales",
        "La ponctuation : les parenthèses, les guillemets, les deux points, etc.",
        "L’adjectif verbal"
      ],
      "conjugaison": [
        "Les temps simples de l’indicatif : le présent et l’imparfait",
        "Les temps simples de l’indicatif : l’imparfait et le passé simple",
        "La valeur des temps du discours : le présent, le passé composé, et le futur simple",
        "L’emploi du mode subjonctif",
        "L’emploi du mode impératif",
        "L’emploi du mode conditionnel"
      ],
      "orthographe": [
        "Les homophones lexicaux : cœur, chœur, cher, chaire, chers",
        "L’accord du participe passé employé seul, avec être ou avoir",
        "Les homophones lexicaux",
        "L’accord du participe passé suivi d’un infinitif",
        "Les homophones grammaticaux : c’est/ses, s’est/ces, etc."
      ],
      "vocabulaire": [
        "Les mots pour décrire un lieu",
        "Le vocabulaire relatif à la vie socioculturelle : les adverbes de temps et de lieu",
        "Le vocabulaire relatif à la citoyenneté et à l’environnement : les mots pour défendre un point de vue",
        "Le vocabulaire appréciatif et dépréciatif relatif à la vie économique",
        "Le vocabulaire relatif au bien-être et à la santé",
        "Les champs lexicaux des médias et de la communication"
      ],
      "expressionOrale": [
        "Le commentaire de l’image -Identifier la nature l’image -Décrire ses composantes -Analyser -Interpréter",
        "Le compte rendu oral d’un texte lu : - Lire un texte en prenant des notes - Organiser le compte rendu - Présenter oral d’un texte lu",
        "Le discours : organiser et présenter un discours devant un public",
        "Le débat : choisir les arguments adéquats pour défendre son point de vue",
        "L’exposé oral préparer l’exposé oral",
        "L’interview : préparer et réaliser une interview"
      ],
      "expressionEcrite": [
        "La description : décrire un lieu",
        "La description : décrire un personnage",
        "La description : décrire un objet ou une activité de la vie quotidienne",
        "Le texte narratif : produire une narration enrichie de dialogue",
        "Le texte narratif : produire un récit enrichi de description",
        "Le texte narratif : Écrire la suite d’un récit",
        "Le texte argumentatif : utiliser judicieusement les outils du plaidoyer",
        "Le texte argumentatif : utiliser judicieusement les outils du réquisitoire",
        "Le texte argumentatif : utiliser judicieusement les outils pour opposer deux thèses",
        "L’argumentation : rédiger une introduction",
        "L’argumentation : rédiger un paragraphe argumentatif",
        "L’argumentation : rédiger une conclusion",
        "Le texte injonctif : produire un texte injonctif",
        "Le texte injonctif : produire une notice",
        "Le texte injonctif : produire un mode d’emploi",
        "L’article de journal : écrire un article de journal",
        "Le compte-rendu : produire un compte rendu",
        "La lettre officielle : rédiger une demande d’emploi/une lettre de motivation"
      ],
      "integration": [
        "Expression écrite : Pendant les vacances, tes parents t’ont emmené(e) dans ton village que tu découvrais pour la première fois. Émerveillé, tu décides de partager ton admiration avec tes amis. Produis un texte descriptif dans lequel : 1. Tu présentes, dans une introduction de sept lignes environ, les circonstances du voyage. 2. Tu décris, dans un paragraphe d’une douzaine de lignes, l’aspect général du village. Et dans un autre paragraphe d’égale longueur, tu présentes un lieu qui t’a particulièrement marqué. 3. Tu exprimes, dans une conclusion de sept lignes environ, deux sentiments que tu as éprouvés au cours de ce voyage. Expression orale : L’enseignant choisit une image relative à la vie quotidienne assortie de consignes invitant l’apprenant à la commenter oralement.",
        "Expression écrite : Tu as assisté à une cérémonie de remise des prix aux meilleurs élèves de ton établissement scolaire. Marqué(e) par l’ambiance qui a prévalu ce jour-là, tu décides d’en parler à tes proches. Produis un texte narratif dans lequel : 1. Tu présentes, dans une introduction de sept lignes environ, les circonstances de la cérémonie. 2. Tu présentes, dans un paragraphe d’une douzaine de lignes, le lieu et l’attitude des lauréats. Et, dans un autre paragraphe d’égale longueur, tu racontes le déroulement de la cérémonie en insistant sur les faits qui t’ont particulièrement marqués. 3. Tu conclus ton récit, dans un paragraphe de sept lignes environ, en exprimant deux sentiments que tu as éprouvés. Expression orale : L’enseignant choisit un texte relatif à la vie socioculturelle assorti de consignes invitant l’apprenant à produire un compte-rendu oral et à le présenter.",
        "Expression écrite : Dans le cadre de la célébration de la journée mondiale de l’environnement, tu as assisté à un séminaire sur la protection de ton espace vital. De retour dans ton établissement, tu es appelé(e) à sensibiliser tes camarades sur la nécessité de garder son environnement propre. Produis un texte argumentatif dans lequel : 1. Tu présentes, dans un paragraphe d’une dizaine de lignes, un plaidoyer pour un environnement sain. 2. Tu dresses, dans un second paragraphe d’égale longueur, réquisitoire contre la pollution de l’environnement. Expression orale : Tu as été témoin d’un incendie qui a consumé plusieurs boutiques du marché de ta localité. En tant que président de l’association des jeunes de ton quartier, tu décides de sensibiliser tes camarades sur la prévention de ce type d’incident. Produis un discours oral dans lequel : 1. Tu interpelles l’auditoire et présentes, en une minute, l’objet de ton discours. 2. Tu présentes, en 3 minutes, 2 dégâts causés par le feu. 3. Tu donnes, en une minute, 2 attitudes à adopter pour éviter les incendies dans les espaces marchands.",
        "Expression Écrite : Pour t’offrir un objet que tu désires, tu décides de pratiquer une activité lucrative pendant les vacances. À cet effet, tu dois obtenir l’autorisation de tes parents. Produis un texte argumentatif dans lequel : 1. Tu poses, dans une introduction de sept lignes environ, le problème de la nécessité pour les jeunes d’avoir les moyens de satisfaire leurs besoins. 2. Tu exposes, dans un paragraphe d’une douzaine de lignes deux raisons pour lesquelles tu dois mener une activité génératrice de revenus. Et, dans un autre paragraphe d’égale longueur, tu présentes deux dispositions que tu comptes prendre pour te mettre à l’abri du danger. 3. Tu présentes, dans une conclusion de sept lignes environ, le bilan de ton échange avec tes parents, et ce que tu as ressenti. Expression Orale : Lors d’un carrefour des métiers organisé par les responsables de ton établissement à l’occasion de la Journée nationale de l’orientation scolaire, tes camarades et toi avez débattu sur le choix d’une carrière professionnelle, soit dans le secteur public, soit dans le secteur privé. Avec deux de tes camarades, simule ce débat au cours duquel : 1. Tu présentes, en une minute, le secteur d’activités que tu préfères. 2. Tu justifies, en three minutes et à l’aide de deux raisons, ton choix.",
        "Expression écrite : À l’âge de la puberté, les adolescents s’adonnent à une sexualité précoce qui entraine des conséquences graves. Gêné(e) par cette situation, tu décides de sensibiliser les jeunes de ton quartier. Produis un texte injonctif dans lequel : 1. Tu poses, dans un paragraphe introductif de sept lignes environ, le problème de la sexualité précoce. 2. Tu exposes, dans un paragraphe d’une douzaine de lignes, les risques encourus par les jeunes qui se livrent à une sexualité précoce. Et, dans un autre paragraphe d’égale longueur, tu présentes deux exemples de jeunes ayant souffert de la sexualité précoce. 3. Tu suggères, dans un dernier paragraphe de sept lignes environ, deux attitudes à adopter face à la sexualité. Expression orale : L’enseignant choisit un thème relatif au bien-être et à la santé assorti de consignes invitant les apprenants à préparer et à présenter un exposé.",
        "Expression écrite : Malgré l’interdiction du téléphone dans les établissements scolaires, de nombreux élèves continuent de transgresser cette règle. Dans ton établissement, les membres de l’administration ont fait une descente dans les salles de classe où ils ont confisqué plusieurs téléphones portables. Pour sensibiliser tes camarades qui continuent d’apporter leur téléphone à l’école, tu produis un compte rendu dans lequel : 1. Tu présentes, dans une introduction de sept lignes environ, les circonstances de la descente des membres de l’administration dans les salles de classes. 2. Tu relates, dans un paragraphe d’une douzaine de lignes, les actions menées par les membres de l’administration. Et dans un autre paragraphe d’égale longueur, les réactions des élèves. 3. Tu prodigues, dans un paragraphe conclusif de sept lignes environ, deux conseils à tes camarades pour les amener à respecter le règlement intérieur. Expression orale : Tu es membre du club journal de ton établissement scolaire et tu désires sensibiliser tes camarades sur l’apport des TIC dans leur formation afin de leur permettre d’en faire un meilleur usage. Interviewe le responsable de la cellule informatique de ton établissement en lui posant 03 questions assorties de réponses pour mettre en évidence l’importance des TIC dans la formation des apprenants. Conduis une interview de cinq minutes dans laquelle : 1. Tu demandes au responsable de la cellule informatique de ton établissement le bienfondé de l’usage des TIC. 2. Tu sollicites de lui, trois conseils pour utiliser efficacement les TIC. 3. Tu conclus ton interview par des formules de politesse."
      ],
      "evaluation": [
        "Épreuves de français Étude de texte : 1H ; Correction orthographique/dictée : 1H Expression écrite : 2H ; Expression orale : 2H"
      ],
      "remediation": [
        "Compte rendu et remédiations : Erreurs récurrentes constatées lors des corrections Catégorisation de ces erreurs Dispositif de remédiation retenu",
        "Compte rendu et remédiations : Erreurs récurrentes constatées Catégorisation de ces erreurs Dispositif de remédiation retenu"
      ]
    }
  },
  "5ème": {
    "sequences": {
      "sequence1": {
        "competenceAttendue": "Face à une situation-problème liée à la vie quotidienne, l’apprenant produira, à l’oral comme à l’écrit, dans une langue correcte et usuelle, un texte descriptif.",
        "familleDeSituations": [
          "Écrire pour présenter un lieu, un personnage ou une activité de la vie quotidienne.",
          "Parler pour commenter une image relative à une situation de la vie quotidienne."
        ]
      },
      "sequence2": {
        "competenceAttendue": "Pour rendre compte de la vie en société, l’apprenant produira, à l’oral comme à l’écrit, dans une langue correcte et usuelle, un texte narratif.",
        "familleDeSituations": [
          "Écrire pour relater un événement relatif à la vie socioculturelle.",
          "Parler pour rendre compte d’une situation de la vie socioculturelle."
        ]
      },
      "sequence3": {
        "competenceAttendue": "Face à une situation-problème liée à la citoyenneté ou à l’environnement, l’apprenant produira, à l’oral comme à l’écrit, dans une langue correcte et usuelle, un texte argumentatif.",
        "familleDeSituations": [
          "Écrire/parler pour exprimer son point de vue sur les problèmes liés à la citoyenneté et à l’environnement."
        ]
      },
      "sequence4": {
        "competenceAttendue": "Face à une situation-problème liée à la vie économique, l’apprenant produira, à l’oral comme à l’écrit, dans une langue correcte et usuelle, un texte argumentatif.",
        "familleDeSituations": [
          "Écrire pour produire un texte argumentatif sur les questions économiques.",
          "Parler pour défendre son point de vue sur les réalités dans le cadre d’un débat."
        ]
      },
      "sequence5": {
        "competenceAttendue": "Face à une situation-problème liée au bien-être et à la santé, l’apprenant produira, à l’oral comme à l’écrit, dans une langue correcte et usuelle, un texte injonctif.",
        "familleDeSituations": [
          "Écrire/Parler pour sensibiliser ses proches sur le bien-être et la santé."
        ]
      },
      "sequence6": {
        "competenceAttendue": "Face à une situation-problème liée aux médias et à la communication, l’apprenant produira, à l’oral comme à l’écrit, dans une langue correcte et usuelle, divers textes informatifs.",
        "familleDeSituations": [
          "Écrire/Parler pour produire divers textes informatifs sur les réalités diverses."
        ]
      }
    },
    "lessons": {
      "situation": [
        "Écrire pour présenter un lieu, un personnage ou une activité de la vie quotidienne.",
        "Parler pour commenter une image relative à une situation de la vie quotidienne.",
        "Écrire pour relater un événement relatif à la vie socioculturelle.",
        "Parler pour rendre compte d’une situation de la vie socioculturelle.",
        "Écrire/parler pour exprimer son point de vue sur les problèmes liés à la citoyenneté et à l’environnement.",
        "Écrire pour produire un texte argumentatif sur les questions économiques.",
        "Parler pour défendre son point de vue sur les réalités dans le cadre d’un débat.",
        "Écrire/Parler pour sensibiliser ses proches sur le bien-être et la santé.",
        "Écrire/Parler pour produire divers textes informatifs sur les réalités diverses."
      ],
      "lectureMethodique": [
        "Lecture méthodique"
      ],
      "lectureSuivie": [
        "Cœur du sahel de Djaïli Amadou Amal",
        "Trois prétendants… un mari de Guillaume Oyono Mbia",
        "L’attachement au sol natal d’Ernest Alima"
      ],
      "grammaire": [
        "Les degrés de signification de l’adjectif qualificatif : les comparatifs",
        "Les degrés de signification de l’adjectif qualificatif : les superlatifs",
        "Le discours direct et le discours indirect",
        "La phrase déclarative et la phrase interrogative",
        "Les reprises nominales et pronominales",
        "La subordonnée complétive",
        "Les classes grammaticales du sujet",
        "Les compléments d’objet du verbe",
        "Les subordonnées infinitives",
        "Les subordonnées participiales",
        "La ponctuation : les parenthèses, les guillemets, les deux points, etc.",
        "L’adjectif verbal"
      ],
      "conjugaison": [
        "Les temps simples de l’indicatif : le présent et l’imparfait",
        "Les temps simples de l’indicatif : l’imparfait et le passé simple",
        "La valeur des temps du discours : le présent, le passé composé, et le futur simple",
        "L’emploi du mode subjonctif",
        "L’emploi du mode impératif",
        "L’emploi du mode conditionnel"
      ],
      "orthographe": [
        "Les homophones lexicaux : cœur, chœur, cher, chaire, chers",
        "L’accord du participe passé employé seul, avec être ou avoir",
        "Les homophones lexicaux",
        "L’accord du participe passé suivi d’un infinitif",
        "Les homophones grammaticaux : c’est/ses, s’est/ces, etc."
      ],
      "vocabulaire": [
        "Les mots pour décrire un lieu",
        "Le vocabulaire relatif à la vie socioculturelle : les adverbes de temps et de lieu",
        "Le vocabulaire relatif à la citoyenneté et à l’environnement : les mots pour défendre un point de vue",
        "Le vocabulaire appréciatif et dépréciatif relatif à la vie économique",
        "Le vocabulaire relatif au bien-être et à la santé",
        "Les champs lexicaux des médias et de la communication"
      ],
      "expressionOrale": [
        "Le commentaire de l’image -Identifier la nature l’image -Décrire ses composantes -Analyser -Interpréter",
        "Le compte rendu oral d’un texte lu : - Lire un texte en prenant des notes - Organiser le compte rendu - Présenter oral d’un texte lu",
        "Le discours : organiser et présenter un discours devant un public",
        "Le débat : choisir les arguments adéquats pour défendre son point de vue",
        "L’exposé oral préparer l’exposé oral",
        "L’interview : préparer et réaliser une interview"
      ],
      "expressionEcrite": [
        "La description : décrire un lieu",
        "La description : décrire un personnage",
        "La description : décrire un objet ou une activité de la vie quotidienne",
        "Le texte narratif : produire une narration enrichie de dialogue",
        "Le texte narratif : produire un récit enrichi de description",
        "Le texte narratif : Écrire la suite d’un récit",
        "Le texte argumentatif : utiliser judicieusement les outils du plaidoyer",
        "Le texte argumentatif : utiliser judicieusement les outils du réquisitoire",
        "Le texte argumentatif : utiliser judicieusement les outils pour opposer deux thèses",
        "L’argumentation : rédiger une introduction",
        "L’argumentation : rédiger un paragraphe argumentatif",
        "L’argumentation : rédiger une conclusion",
        "Le texte injonctif : produire un texte injonctif",
        "Le texte injonctif : produire une notice",
        "Le texte injonctif : produire un mode d’emploi",
        "L’article de journal : écrire un article de journal",
        "Le compte-rendu : produire un compte rendu",
        "La lettre officielle : rédiger une demande d’emploi/une lettre de motivation"
      ],
      "integration": [
        "Expression écrite : Pendant les vacances, tes parents t’ont emmené(e) dans ton village que tu découvrais pour la première fois. Émerveillé, tu décides de partager ton admiration avec tes amis. Produis un texte descriptif dans lequel : 1. Tu présentes, dans une introduction de sept lignes environ, les circonstances du voyage. 2. Tu décris, dans un paragraphe d’une douzaine de lignes, l’aspect général du village. Et dans un autre paragraphe d’égale longueur, tu présentes un lieu qui t’a particulièrement marqué. 3. Tu exprimes, dans une conclusion de sept lignes environ, deux sentiments que tu as éprouvés au cours de ce voyage. Expression orale : L’enseignant choisit une image relative à la vie quotidienne assortie de consignes invitant l’apprenant à la commenter oralement.",
        "Expression écrite : Tu as assisté à une cérémonie de remise des prix aux meilleurs élèves de ton établissement scolaire. Marqué(e) par l’ambiance qui a prévalu ce jour-là, tu décides d’en parler à tes proches. Produis un texte narratif dans lequel : 1. Tu présentes, dans une introduction de sept lignes environ, les circonstances de la cérémonie. 2. Tu présentes, dans un paragraphe d’une douzaine de lignes, le lieu et l’attitude des lauréats. Et, dans un autre paragraphe d’égale longueur, tu racontes le déroulement de la cérémonie en insistant sur les faits qui t’ont particulièrement marqués. 3. Tu conclus ton récit, dans un paragraphe de sept lignes environ, en exprimant deux sentiments que tu as éprouvés. Expression orale : L’enseignant choisit un texte relatif à la vie socioculturelle assorti de consignes invitant l’apprenant à produire un compte-rendu oral et à le présenter.",
        "Expression écrite : Dans le cadre de la célébration de la journée mondiale de l’environnement, tu as assisté à un séminaire sur la protection de ton espace vital. De retour dans ton établissement, tu es appelé(e) à sensibiliser tes camarades sur la nécessité de garder son environnement propre. Produis un texte argumentatif dans lequel : 1. Tu présentes, dans un paragraphe d’une dizaine de lignes, un plaidoyer pour un environnement sain. 2. Tu dresses, dans un second paragraphe d’égale longueur, réquisitoire contre la pollution de l’environnement. Expression orale : Tu as été témoin d’un incendie qui a consumé plusieurs boutiques du marché de ta localité. En tant que président de l’association des jeunes de ton quartier, tu décides de sensibiliser tes camarades sur la prévention de ce type d’incident. Produis un discours oral dans lequel : 1. Tu interpelles l’auditoire et présentes, en une minute, l’objet de ton discours. 2. Tu présentes, en 3 minutes, 2 dégâts causés par le feu. 3. Tu donnes, en une minute, 2 attitudes à adopter pour éviter les incendies dans les espaces marchands.",
        "Expression Écrite : Pour t’offrir un objet que tu désires, tu décides de pratiquer une activité lucrative pendant les vacances. À cet effet, tu dois obtenir l’autorisation de tes parents. Produis un texte argumentatif dans lequel : 1. Tu poses, dans une introduction de sept lignes environ, le problème de la nécessité pour les jeunes d’avoir les moyens de satisfaire leurs besoins. 2. Tu exposes, dans un paragraphe d’une douzaine de lignes deux raisons pour lesquelles tu dois mener une activité génératrice de revenus. Et, dans un autre paragraphe d’égale longueur, tu présentes deux dispositions que tu comptes prendre pour te mettre à l’abri du danger. 3. Tu présentes, dans une conclusion de sept lignes environ, le bilan de ton échange avec tes parents, et ce que tu as ressenti. Expression Orale : Lors d’un carrefour des métiers organisé par les responsables de ton établissement à l’occasion de la Journée nationale de l’orientation scolaire, tes camarades et toi avez débattu sur le choix d’une carrière professionnelle, soit dans le secteur public, soit dans le secteur privé. Avec deux de tes camarades, simule ce débat au cours duquel : 1. Tu présentes, en une minute, le secteur d’activités que tu préfères. 2. Tu justifies, en three minutes et à l’aide de deux raisons, ton choix.",
        "Expression écrite : À l’âge de la puberté, les adolescents s’adonnent à une sexualité précoce qui entraine des conséquences graves. Gêné(e) par cette situation, tu décides de sensibiliser les jeunes de ton quartier. Produis un texte injonctif dans lequel : 1. Tu poses, dans un paragraphe introductif de sept lignes environ, le problème de la sexualité précoce. 2. Tu exposes, dans un paragraphe d’une douzaine de lignes, les risques encourus par les jeunes qui se livrent à une sexualité précoce. Et, dans un autre paragraphe d’égale longueur, tu présentes deux exemples de jeunes ayant souffert de la sexualité précoce. 3. Tu suggères, dans un dernier paragraphe de sept lignes environ, deux attitudes à adopter face à la sexualité. Expression orale : L’enseignant choisit un thème relatif au bien-être et à la santé assorti de consignes invitant les apprenants à préparer et à présenter un exposé.",
        "Expression écrite : Malgré l’interdiction du téléphone dans les établissements scolaires, de nombreux élèves continuent de transgresser cette règle. Dans ton établissement, les membres de l’administration ont fait une descente dans les salles de classe où ils ont confisqué plusieurs téléphones portables. Pour sensibiliser tes camarades qui continuent d’apporter leur téléphone à l’école, tu produis un compte rendu dans lequel : 1. Tu présentes, dans une introduction de sept lignes environ, les circonstances de la descente des membres de l’administration dans les salles de classes. 2. Tu relates, dans un paragraphe d’une douzaine de lignes, les actions menées par les membres de l’administration. Et dans un autre paragraphe d’égale longueur, les réactions des élèves. 3. Tu prodigues, dans un paragraphe conclusif de sept lignes environ, deux conseils à tes camarades pour les amener à respecter le règlement intérieur. Expression orale : Tu es membre du club journal de ton établissement scolaire et tu désires sensibiliser tes camarades sur l’apport des TIC dans leur formation afin de leur permettre d’en faire un meilleur usage. Interviewe le responsable de la cellule informatique de ton établissement en lui posant 03 questions assorties de réponses pour mettre en évidence l’importance des TIC dans la formation des apprenants. Conduis une interview de cinq minutes dans laquelle : 1. Tu demandes au responsable de la cellule informatique de ton établissement le bienfondé de l’usage des TIC. 2. Tu sollicites de lui, trois conseils pour utiliser efficacement les TIC. 3. Tu conclus ton interview par des formules de politesse."
      ],
      "evaluation": [
        "Épreuves de français Étude de texte : 1H ; Correction orthographique/dictée : 1H Expression écrite : 2H ; Expression orale : 2H"
      ],
      "remediation": [
        "Compte rendu et remédiations : Erreurs récurrentes constatées lors des corrections Catégorisation de ces erreurs Dispositif de remédiation retenu",
        "Compte rendu et remédiations : Erreurs récurrentes constatées Catégorisation de ces erreurs Dispositif de remédiation retenu"
      ]
    }
  }
}
