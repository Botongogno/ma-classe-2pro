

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
        "Expression écrite : À la suite d’un violent orage, la toiture de plusieurs maisons dans ton quartier a été emportée, laissant les populations dans un désarroi total. Tu décides de relayer cette information sur les réseaux sociaux en vue de mobiliser l’aide auprès des âmes de bonne volonté. Produis un texte narratif dans lequel : 1. Tu présentes, dans une introduction de cinq lignes environ, les circonstances de l’incident. 2. Tu relates, dans un paragraphe d’une douzaine de lignes, le déroulement, de l’incident. Et, dans un autre paragraphe d’égale longueur, tu présentes les dégâts causés par ce violent orage. 3. Tu conclus ton récit en cinq lignes environ, en exprimant deux sentiments que tu as éprouvés face à la situation vécue. Expression orale : L’enseignant choisit un texte en rapport avec le module « Médias et communication », et formule des consignes relatives à la dramatisation."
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
  "3ème": {
    "sequences": {
      "sequence1": {
        "competenceAttendue": "Face une situation problème liée à la vie quotidienne, l’apprenant produira, à l’écrit comme à l’oral, dans une langue correcte et usuelle, un texte narratif enrichi de séquences descriptives et/ou de dialogues.",
        "familleDeSituations": [
          "Écrire pour raconter une scène intéressante de la vie quotidienne.",
          "Écrire pour produire un récit éducatif sur les événements de la vie quotidienne.",
          "Parler pour rendre compte des textes lus ou d’une situation relative à la vie quotidienne."
        ]
      },
      "sequence2": {
        "competenceAttendue": "Face une situation-problème liée à la vie socioculturelle, l’apprenant produira, dans une langue correcte et usuelle, à l’oral un exposé, et à l’écrit un texte explicatif.",
        "familleDeSituations": [
          "Écrire pour expliquer un phénomène intéressant de la vie socioculturelle.",
          "Écrire pour produire un texte explicatif édifiant sur les événements de la vie socioculturelle.",
          "Parler pour exposer sur des thèmes relatifs à la vie socioculturelle."
        ]
      },
      "sequence3": {
        "competenceAttendue": "Face à une situation-problème liée à la citoyenneté et à l’environnement, l’apprenant produira, dans une langue correcte et usuelle, à l’oral comme à l’écrit, un texte argumentatif.",
        "familleDeSituations": [
          "Écrire pour convaincre ses pairs d’adopter des comportements citoyens et responsables.",
          "Écrire pour produire un texte argumentatif sur les comportements citoyens.",
          "Parler pour débattre sur des questions citoyennes ou environnementales."
        ]
      },
      "sequence4": {
        "competenceAttendue": "Face à une situation-problème liée à la vie économique, l’apprenant produira, à l’écrit comme à l’oral, dans une langue correcte et usuelle, un texte argumentatif.",
        "familleDeSituations": [
          "Écrire pour produire un texte argumentatif sur les questions économiques.",
          "Parler pour convaincre sur ses aptitudes et ses compétences."
        ]
      },
      "sequence5": {
        "competenceAttendue": "Face à une situation-problème liée au bien-être et à la santé, l’apprenant produira, à l’oral le commentaire d’une image, et à l’écrit, dans une langue correcte et usuelle, un texte injonctif.",
        "familleDeSituations": [
          "Écrire pour produire une narration intégrant des dialogues.",
          "Parler pour sensibiliser ses proches sur les problèmes de bien-être et de santé."
        ]
      },
      "sequence6": {
        "competenceAttendue": "Face à une situation-problème relative aux médias et à la communication, l’apprenant produira, dans une langue correcte et usuelle, à l’oral comme à l’écrit, divers textes informatifs.",
        "familleDeSituations": [
          "Écrire pour informer sur un événement intéressant de la vie.",
          "Écrire pour produire un texte informatif.",
          "Parler pour exposer sur les thèmes relatifs à l’utilisation judicieuse des réseaux sociaux."
        ]
      }
    },
    "lessons": {
      "situation": [
        "Écrire pour raconter une scène intéressante de la vie quotidienne.",
        "Écrire pour produire un récit éducatif sur les événements de la vie quotidienne.",
        "Parler pour rendre compte des textes lus ou d’une situation relative à la vie quotidienne.",
        "Écrire pour expliquer un phénomène intéressant de la vie socioculturelle.",
        "Écrire pour produire un texte explicatif édifiant sur les événements de la vie socioculturelle.",
        "Parler pour exposer sur des thèmes relatifs à la vie socioculturelle.",
        "Écrire pour convaincre ses pairs d’adopter des comportements citoyens et responsables.",
        "Écrire pour produire un texte argumentatif sur les comportements citoyens.",
        "Parler pour débattre sur des questions citoyennes ou environnementales.",
        "Écrire pour produire un texte argumentatif sur les questions économiques.",
        "Parler pour convaincre sur ses aptitudes et ses compétences.",
        "Écrire pour produire une narration intégrant des dialogues.",
        "Parler pour sensibiliser ses proches sur les problèmes de bien-être et de santé.",
        "Écrire pour informer sur un événement intéressant de la vie.",
        "Écrire pour produire un texte informatif.",
        "Parler pour exposer sur les thèmes relatifs à l’utilisation judicieuse des réseaux sociaux."
      ],
      "lectureMethodique": [
        "Lecture méthodique"
      ],
      "lectureSuivie": [
        "Ville Cruelle d’Eza Boto",
        "La Marmite de Koka-Mballa de Guy Menga",
        "Petites gouttes de chants pour créer l’homme de René Philombe"
      ],
      "grammaire": [
        "Les types de phrases obligatoires",
        "Le style direct et le style indirect",
        "La ponctuation : le point-virgule, les deux points, les parenthèses",
        "Les niveaux de langue / Les types de phrases facultatifs",
        "La subordonnée relative",
        "La subordonnée complétive",
        "Les subordonnées circonstancielles de cause et de conséquence",
        "La structure de la phrase",
        "La subordonnée de temps / La subordonnée de condition et de but",
        "Les figures de style : la comparaison, la métaphore, l’hyperbole",
        "Les subordonnées infinitives et participiales",
        "Les figures de style : la gradation et l’énumération"
      ],
      "conjugaison": [
        "Emploi des temps simples de l’indicatif : le présent et futur simple",
        "Les valeurs du présent de l’indicatif",
        "Le mode subjonctif : formation et valeurs",
        "Le mode conditionnel : formation, valeurs d’emploi",
        "Le mode impératif : formation et valeurs",
        "Les modes impersonnels : l’infinitif et le participe (formation et valeurs)"
      ],
      "orthographe": [
        "Les accords complexes dans la phrase : sujet inversé/éloigné groupe nominal ou pronom relatif avec enrichi avec un nom collectif",
        "Les homophones lexicaux",
        "L’accord du participe passé employé seul, avec l’auxiliaire être ou avec l’auxiliaire avoir",
        "L’accord du participe passé des verbes pronominaux",
        "L’accord du participe passé suivi d’un infinitif",
        "Le pluriel des adjectifs de couleur"
      ],
      "vocabulaire": [
        "Le vocabulaire des sentiments relatif à la vie quotidienne",
        "Le vocabulaire de la vie socioculturelle : les synonymes et les antonymes",
        "Le vocabulaire lié à la citoyenneté et à l’environnement : la dérivation",
        "Le vocabulaire de la vie économique : dénotation et connotation",
        "Le vocabulaire relatif au bien-être et à la santé : la formation des adverbes de manière",
        "Le vocabulaire relatif aux médias et à la communication : la formation des mots (les sigles et les acronymes)"
      ],
      "expressionOrale": [
        "Le compte rendu oral : prendre des notes, organiser et présenter oralement un compte rendu",
        "L’exposé oral : préparer un exposé (analyser le thème, élaborer un plan et rédiger un exposé) et présenter un exposé",
        "Le débat : réfuter un point de vue (convaincre ou persuader)",
        "L’entretien d’embauche : écouter l’interlocuteur et répondre aux questions posées et utiliser une gestuelle appropriée",
        "Le commentaire de l’image : décrire, analyser et interpréter l’image",
        "Faire un reportage : préciser les circonstances de l’événement, dire ce qu’on voit en commentant, utiliser un style approprié"
      ],
      "expressionEcrite": [
        "Le texte narratif : produire un texte narratif enrichi de séquences descriptives",
        "Le texte narratif : produire un texte narratif enrichi de dialogues (insister sur la ponctuation du dialogue)",
        "Produire un texte narratif enrichi de séquences descriptives et de dialogues",
        "Le texte explicatif : présenter les éléments constitutifs du texte explicatif",
        "Le texte explicatif : organiser un texte explicatif",
        "Le texte explicatif : produire un texte explicatif",
        "L’argumentation : analyser la structure d’un texte argumentatif",
        "L’argumentation : organiser un texte argumentatif",
        "L’argumentation : produire un texte argumentatif",
        "Le texte argumentatif : produire une introduction",
        "Le texte argumentatif : rédiger un paragraphe du corps du devoir",
        "Le texte argumentatif : rédiger une conclusion",
        "Le texte injonctif : analyser la structure du texte injonctif",
        "Le texte injonctif : organiser un texte injonctif",
        "Le texte injonctif : produire un texte injonctif",
        "L’article de journal : présenter les éléments constitutifs d’un article de journal",
        "L’article de journal : organiser l’article de journal",
        "L’article de journal : rédiger l’article"
      ],
      "integration": [
        "À l’occasion de la fête de la jeunesse, une ONG a organisé une journée de sensibilisation pour les jeunes filles mères. Cet événement t’a marqué(e) et tu décides de le raconter à tes proches en décrivant la scène, et en répondant à quelques-unes de leurs questions. Produis un texte narratif enrichi de séquences descriptives et de dialogues dans lequel : 1-Tu présentes, dans une introduction de sept lignes environ, les circonstances de l’événement (lieu, temps, personnages, l’amorce de l’action). 2-Tu racontes, dans un paragraphe d’une douzaine de lignes, trois faits majeurs qui t’ont marqué(e) (ex : l’âge très précoce de certaines jeunes filles, la précarité et l’environnement social dans lequel elles vivent). Dans un autre paragraphe d’égale longueur, tu présentes un dialogue entre un représentant de l’ONG et la plus jeune fille-mère sur ses inquiétudes quant à son avenir. 3-Tu exprimes, dans un paragraphe conclusif de sept lignes environ, deux sentiments que tu as éprouvés face à cette situation.",
        "L’enseignant propose aux élèves un texte en rapport avec la vie quotidienne assorti de consignes les invitant à préparer et à présenter un compte-rendu.",
        "Beaucoup de cérémonies de dot échouent à cause de la cupidité des parents. Choqué(e) de voir ainsi les projets de mariage voler en éclats, tu décides de sensibiliser ton entourage sur la nécessité de ne pas exagérer le coût de la dot. Produis un texte explicatif dans lequel : 1-Tu poses, dans une introduction de sept lignes environ, le problème de la dot dans ta société. 2-Tu expliques, dans un paragraphe d’une douzaine de lignes, les situations qui motivent le montant élevé de la dot, et, dans un paragraphe d’égale longueur, tu donnes, deux conséquences de la cherté de la dot. 3-Tu prodigues, dans un paragraphe conclusif de sept lignes environ, deux conseils aux familles des jeunes filles pour éviter de ruiner les prétendants lors des cérémonies de dot.",
        "L’enseignant propose aux élèves un thème en rapport avec la vie socioculturelle assorti de consignes les invitant à préparer et à présenter un exposé.",
        "Dans ton quartier de résidence, tu as remarqué que durant la saison des pluies, les habitants déversent leurs ordures ménagères dans les rigoles et tout le long des routes. Cette situation qui fait proliférer les mouches et entraine une puanteur dans l’atmosphère, t’indigne profondément. En tant que membre du club environnement de ton établissement, tu décides de sensibiliser tes camarades. Dans une argumentation bien structurée, 1. Tu exposes, dans une introduction de sept lignes environ, le problème de l’insalubrité dans les quartiers de ta ville. 2. Tu présentes, dans un paragraphe d’une douzaine de lignes, trois causes de l’insalubrité. Et, dans un autre paragraphe de même longueur, tu énonces trois conséquences de cette insalubrité. 3. Tu proposes, dans une conclusion de sept lignes environ, trois mesures à prendre pour garder le quartier toujours propre.",
        "L’enseignant choisira un thème relatif à la citoyenneté et à l’environnement assorti des consignes organisant un débat entre les élèves (attribuer les différents rôles, modérateur, intervenants, public, time-keeper).",
        "Pendant les vacances, tu as été recruté avec d’autres jeunes dans une société de la place comme commercial pour l’écoulement de leurs produits. Intéressé, ton camarade te demande de lui expliquer comment tu as procédé. Produis un texte argumentatif dans lequel : 1. Tu poses, dans une introduction de sept lignes environ, the problème de l’occupation des jeunes pendant la période des vacances scolaires. 2. Tu exposes, dans un paragraphe d’une douzaine de lignes, deux avantages dont bénéficient les jeunes qui s’occupent dans des activités économiques. Et, dans un autre paragraphe d’égale longueur, tu présentes les risques encourus dans cette activité économique. 3. Tu prodigues, dans une conclusion de sept lignes environ, deux conseils aux jeunes désirant s’adonner aux activités économiques pendant les vacances scolaires.",
        "Tu es appelé pour un entretien d’embauche par le chef d’entreprise où tu as déposé une demande d’emploi en qualité d’agent commercial. Simule un entretien dans lequel tu réponds aux questions de l’employeur en présentant : 1. Ton identité, ton profil (formation, expérience professionnelle, etc.). 2. Ta motivation et ta disponibilité. 3. Le salaire souhaité.",
        "Tu as remarqué que, pour se soigner, certains de tes proches utilisent des médicaments achetés dans la rue. Choqué(e) par cette situation, tu décides de les sensibiliser sur la nécessité de s’approvisionner dans des officines agréées. Produis un texte injonctif dans lequel : 1. Tu présentes, dans une introduction de sept lignes environ, la situation pénible d’une personne qui a fait un malaise suite à la consommation des médicaments achetés dans la rue. 2. Tu exposes, dans un paragraphe de douze lignes environ, trois raisons pour lesquelles il faut éviter de consommer les médicaments de la rue. Et dans un paragraphe d’égale longueur, tu donnes deux consignes à observer avant toute prise des médicaments. 3. Tu prodigues, dans une conclusion de sept lignes, deux conseils les invitant à se ravitailler en médicaments dans les pharmacies.",
        "L’enseignant choisira une image relative au bien-être ou à la santé assortie de consignes invitant les apprenants à la commenter.",
        "Tu es membre du Club Journal de ton établissement et, pour informer la communauté éducative sur le déroulement des jeux olympiques de cette année, tu produis un article de journal. 1. Tu trouves un titre accrocheur et tu rédiges, en trois lignes environ, un chapeau présentant globalement les jeux. 2. Tu présentes, dans un paragraphe d’une douzaine de lignes, les jeux tels que tu les as vécus. Et, dans un autre paragraphe d’égale longueur, tu présentes les athlètes qui t’ont particulièrement marqué(e). 3. Tu précises, dans un paragraphe conclusif de trois lignes, l’importance des jeux olympiques.",
        "L’enseignant ciblera un événement phare de sa localité et formulera des consignes invitant les apprenants à en faire un reportage."
      ],
      "evaluation": [
        "Étude de texte : 1H ; Correction orthographique/dictée : 1H Expression écrite : 2H ; Expression orale : 2H"
      ],
      "remediation": [
        "Compte rendu et remédiation"
      ]
    }
  },
  "4ème": {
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
        "competenceAttendue": "Face à une situation - problème liée à la vie quotidienne, l’apprenant produira, à l’oral, le compte-rendu d’un texte lu et à l’écrit, dans une langue correcte et usuelle, une lettre officielle.",
        "familleDeSituations": [
          "Écrire une lettre officielle pour informer sur des réalités de la vie quotidienne ou pour solliciter un avantage dans un service public.",
          "Parler pour rendre compte d’un texte lu ou d’une situation de la vie quotidienne."
        ]
      },
      "sequence2": {
        "competenceAttendue": "Face à une situation problème liée à la vie socioculturelle, l’apprenant produira, à l’oral comme à l’écrit, dans une langue correcte et usuelle, une description associée au récit.",
        "familleDeSituations": [
          "Écrire pour produire un récit enrichi de séquences descriptives.",
          "Parler pour commenter une image."
        ]
      },
      "sequence3": {
        "competenceAttendue": "Face à une situation problème liée à la citoyenneté et à l’environnement, l’apprenant produira, à l’oral comme à l’écrit, dans une langue correcte et usuelle, une description enrichie de l’expression des sentiments.",
        "familleDeSituations": [
          "Écrire pour produire une description enrichie de l’expression des sentiments.",
          "Parler pour décrire son environnement."
        ]
      },
      "sequence4": {
        "competenceAttendue": "Face à une situation-problème liée à la vie économique, l’apprenant produira, à l’oral comme à l’écrit, dans une langue correcte et usuelle, une narration associée au dialogue.",
        "familleDeSituations": [
          "Écrire pour produire un récit intégrant un dialogue.",
          "Parler pour échanger sur des activités liées à la vie économique."
        ]
      },
      "sequence5": {
        "competenceAttendue": "Face à une situation-problème liée au bien-être et à la santé, l’apprenant produira, à l’oral un exposé et à l’écrit, dans une langue correcte et usuelle, une narration intégrant des dialogues.",
        "familleDeSituations": [
          "Écrire pour produire une narration intégrant des dialogues.",
          "Parler pour sensibiliser ses proches sur les problèmes de bien-être et de santé."
        ]
      },
      "sequence6": {
        "competenceAttendue": "Face à une situation problème liée aux médias et à la communication, l’apprenant produira, à l’oral comme à l’écrit, dans une langue correcte et usuelle, un texte narratif associé à l’expression des sentiments.",
        "familleDeSituations": [
          "Écrire pour produire une narration intégrant l’expression des sentiments.",
          "Parler pour exprimer son ressenti face aux informations diffusées dans les médias et diverses communications."
        ]
      }
    },
    "lessons": {
      "situation": [
        "Écrire une lettre officielle pour informer sur des réalités de la vie quotidienne ou pour solliciter un avantage dans un service public.",
        "Parler pour rendre compte d’un texte lu ou d’une situation de la vie quotidienne.",
        "Écrire pour produire un récit enrichi de séquences descriptives.",
        "Parler pour commenter une image.",
        "Écrire pour produire une description enrichie de l’expression des sentiments.",
        "Parler pour décrire son environnement.",
        "Écrire pour produire un récit intégrant un dialogue.",
        "Parler pour échanger sur des activités liées à la vie économique.",
        "Écrire pour produire une narration intégrant des dialogues.",
        "Parler pour sensibiliser ses proches sur les problèmes de bien-être et de santé.",
        "Écrire pour produire une narration intégrant l’expression des sentiments.",
        "Parler pour exprimer son ressenti face aux informations diffusées dans les médias et diverses communications."
      ],
      "lectureMethodique": [
        "Lecture méthodique"
      ],
      "lectureSuivie": [
        "N’kum-Wam, le huitième notable de David Massoma Pandong",
        "L’Arbre fétiche de Jean Pliya",
        "Père inconnu de Pabe Mongo"
      ],
      "grammaire": [
        "La communication verbale",
        "Les classes de mots : les mots variables et les mots invariables",
        "Le registre de langue : le registre soutenu",
        "Accord sujet–verbe",
        "La phrase déclarative",
        "Les expansions du nom : l’adjectif qualificatif, le complément du nom",
        "La subordonnée relative",
        "La phrase négative",
        "La phrase emphatique",
        "Les degrés de signification de l’adjectif qualificatif : le comparatif",
        "Les degrés de signification de l’adjectif qualificatif : le superlatif",
        "La voix active / la voix passive",
        "Les registres de langue : le registre courant",
        "La phrase impérative",
        "La subordonnée complétive",
        "La voix pronominale",
        "La phrase exclamative",
        "La subordonnée circonstancielle de temps"
      ],
      "conjugaison": [
        "Les temps simples de l’indicatif",
        "Les temps composés de l’indicatif",
        "Le présent et l’imparfait de l’indicatif",
        "Le passé simple",
        "Le mode impératif",
        "Le mode participe"
      ],
      "orthographe": [
        "La ponctuation : le point, le point d’interrogation, et le point d’exclamation, la virgule",
        "Les indices spatio-temporels",
        "Accord du Participe passé employé avec l’auxiliaire être",
        "L’accord du participe passé employé avec l’auxiliaire avoir",
        "Les homophones grammaticaux : c’est /s’est/sait, son/sont",
        "Le pluriel des adjectifs de couleur"
      ],
      "vocabulaire": [
        "Le vocabulaire relatif à la vie quotidienne : la formation des mots (la dérivation et la composition)",
        "Le vocabulaire relatif à la vie socioculturelle : le sens propre et le sens figuré",
        "Le vocabulaire des sentiments lié à la citoyenneté et à l’environnement : les synonymes et les antonymes",
        "Le vocabulaire de la vie économique : les homonymes et les paronymes",
        "Les champs lexicaux liés au bien-être et à la santé",
        "Le vocabulaire lié aux médias et à la communication"
      ],
      "expressionOrale": [
        "Le compte rendu oral : préparer un compte rendu",
        "Le compte rendu oral : produire un compte rendu",
        "Le compte rendu oral : présenter un compte rendu",
        "Le commentaire de l’image : identifier la nature de l’image et en décrire les composantes",
        "Le commentaire de l’image : analyser et interpréter une image",
        "Le commentaire de l’image : commenter une image liée à la vie socioculturelle",
        "La récitation : lire et comprendre un texte et acquérir les techniques de mémorisation",
        "La récitation : utiliser la gestuelle appropriée et les techniques de diction",
        "La récitation : déclamer un texte mémorisé",
        "La compréhension orale : maîtriser les stratégies d’écoute et de prise de notes",
        "La compréhension orale : répondre correctement aux questions posées sur un texte écouté",
        "La compréhension orale : résumer un texte écouté",
        "L’exposé oral : préparer un exposé",
        "L’exposé oral : rédiger un exposé",
        "L’exposé oral : présenter un exposé",
        "Le compte rendu : produire le compte rendu oral d’une émission radiophonique",
        "Le compte rendu : produire le compte rendu oral d’une émission télévisée",
        "Le compte rendu oral : produire le compte rendu oral d’un événement vécu"
      ],
      "expressionEcrite": [
        "La lettre officielle : produire l’en-tête",
        "La lettre officielle : rédiger le corps de la lettre",
        "La lettre officielle : rédiger la formule finale",
        "La description associée au récit : identifier les éléments constitutifs d’un texte descriptif enrichi de passages narratifs",
        "La description associée au récit : produire un paragraphe",
        "La description associée au récit : introduire et conclure",
        "La description et l’expression des sentiments : introduire un texte descriptif intégrant l’expression des sentiments",
        "La description et l’expression des sentiments : rédiger un paragraphe descriptif enrichi de l’expression des sentiments",
        "La description et l’expression des sentiments : conclure",
        "Le dialogue associé au récit : présenter les éléments constitutifs du dialogue associé au récit",
        "Le dialogue associé au récit : utiliser correctement les techniques d’insertion d’un dialogue dans une narration",
        "Le dialogue associé au récit : produire un dialogue associé au récit",
        "Le dialogue associé au récit : produire une introduction portant sur une narration intégrant des dialogues",
        "Le dialogue associé au récit : rédiger un paragraphe",
        "Le dialogue associé au récit : produire une conclusion",
        "Le compte rendu : préparer un compte rendu (prendre des notes)",
        "Le compte rendu : organiser un compte rendu : élaborer le plan",
        "Le compte rendu : rédiger un compte rendu"
      ],
      "integration": [
        "Expression écrite : A l’approche de la rentrée scolaire, tes parents sont affectés dans une autre localité. Étant admis(e) en classe supérieure, tu sollicites ton recrutement dans un établissement de cette nouvelle localité. Produis une lettre officielle dans laquelle : 1. Tu présentes convenablement l’en-tête. 2. Tu exposes clairement, dans un paragraphe de cinq lignes environ, l’objet de ta demande. 3. Tu conclus ta lettre, en quatre lignes environ, en utilisant une formule finale appropriée. Expression orale : L’enseignant propose un texte relatif à la vie quotidienne et formule des consignes appelant l’apprenant à produire un compte rendu oral.",
        "Expression écrite : Un membre de ta famille a été désigné notable de la chefferie de votre localité, et tu as assisté à la cérémonie de son intronisation. Impressionné(e) par la richesse culturelle de cette cérémonie, tu as voulu partager cette expérience avec tes camarades. Produis une description associée au récit dans laquelle : 1. Tu précises dans une introduction de cinq lignes environ, les circonstances de l’événement. 2. Tu décris, dans un paragraphe de cinq lignes environ, le décor et l’habillement des personnes présentes. 3. Tu exprimes, dans un paragraphe conclusif de cinq lignes environ, deux sentiments que tu as éprouvés. Expression orale : L’enseignant propose une image relative à la vie socioculturelle assortie des consignes appelant les apprenants à la commenter.",
        "Expression écrite : Tu as accompagné un membre de ta famille au marché pour effectuer quelques achats. En parcourant le marché, tu constates qu’il y règne de l’insalubrité. Choqué(e) par cette situation, tu décides de sensibiliser tes camarades sur la nécessité de rendre propre les espaces commerciaux. Produis une description enrichie de l’expression des sentiments dans laquelle : 1. Tu précises, dans une introduction de six lignes environ, les circonstances de la découverte de ce marché. 2. Tu décris, dans un paragraphe de dix lignes environ, l’aspect insalubre du marché. Tu présentes, dans un autre paragraphe d’égale longueur, deux risques encourus par les usagers de ce marché. 3. Tu conclus ton devoir dans un paragraphe de six lignes environ, en exprimant deux sentiments que tu as éprouvés. Expression orale : L’enseignant choisira un texte relatif à la citoyenneté et à l’environnement. Il formulera les consignes visant à amener les élèves à déclamer un texte.",
        "Expression écrite : Pendant les dernières vacances, tu as décidé de mener une activité génératrice de revenus. Pour obtenir le capital nécessaire à cette activité, tu expliques à un membre de ta famille le bien fondé de ton initiative. Produis un dialogue associé au récit dans laquelle : 1. Tu précises dans une introduction de cinq lignes environ, les circonstances de votre conversation. 2. Tu racontes à ton proche, dans un paragraphe de dix lignes environ, l’aventure d’un de tes camarades qui avait préparé lui-même sa rentrée en menant une activité commerciale. Et, dans un autre paragraphe d’égale longueur, tu rapportes les échanges entre ton parent et toi. 3. Tu exprimes, dans un paragraphe conclusif de cinq lignes environ, deux sentiments que tu as éprouvés à la fin de cet entretien. Expression orale : L’enseignant proposera un texte relatif à la vie économique assorti des consignes invitant l’apprenant, soit à répondre aux questions, soit à résumer le texte.",
        "Expression écrite : Derrière votre salle de classe, tu as surpris un de tes camarades en train de fumer une cigarette. Choqué(e) par cette situation, tu as engagé une conversation avec lui pour l’amener à arrêter ce comportement malsain. Produis un récit intégrant le dialogue dans lequel : 1. Tu présentes, dans une introduction de cinq lignes environ, les circonstances de cet incident. 2. Tu racontes, dans paragraphe d’une dizaine de lignes, le déroulement de cet incident. Tu inséreras quatre propos échangés. Et, dans un autre paragraphe d’égale longueur, tu présentes deux risques encourus par les jeunes qui se livrent à la consommation du tabac. 3. Tu donnes, dans un paragraphe de cinq lignes environ, deux conseils pour éviter la consommation de la cigarette. Expression orale : L’enseignant proposera un thème relatif au bien-être et à la santé assorti des consignes invitant les apprenants à préparer et à présenter un exposé.",
        "Expression écrite : Tu as assisté à une rencontre de football opposant deux équipes de ton quartier et tu as été émerveillé par la prestation d’un joueur. Désireux de partager ton émerveillement avec tes pairs, tu décides de leur en parler. Produis un compte-rendu dans lequel : 1. Tu précises, dans un paragraphe introductif de cinq lignes environ, les circonstances de cette rencontre. 2. Tu racontes, dans un paragraphe d’une dizaine de lignes, le déroulement de cette rencontre. Et, dans un autre paragraphe d’égale longueur, tu présentes deux faits qui t’ont particulièrement marqués. 3. Tu donnes, dans un paragraphe conclusif de cinq lignes, tes impressions suite à ce match. Expression orale : L’enseignant choisira un support médiatique (émission radiophonique/télévisée) ou un événement vécu assorti des consignes précises invitant les apprenants à présenter un compte-rendu."
      ],
      "evaluation": [
        "Épreuves de français Étude de texte : 1H ; Correction orthographique/dictée : 1H Expression écrite : 2H ; Expression orale : 2H"
      ],
      "remediation": [
        "Compte rendu et remédiation"
      ]
    }
  }
};


// Helper functions to access the pedagogical content

/**
 * Gets all lessons for a specific sequence of a given level.
 */
export function getLessonsForSequence(level: string, sequenceNumber: number) {
  const sequenceKey = `sequence${sequenceNumber}`;
  const levelContent = pedagogicalContent[level];

  if (!levelContent) {
    // Return a default structure if level is not found
    return {
        competenceAttendue: "",
        familleDeSituations: "",
        ...Object.fromEntries(Object.keys(pedagogicalContent['6ème'].lessons).map(k => [k, []]))
    } as Record<LessonSubject | 'competenceAttendue' | 'familleDeSituations', any>;
  }

  const sequenceData = levelContent.sequences[sequenceKey] || { competenceAttendue: '', familleDeSituations: '' };
  
  const lessons = Object.keys(levelContent.lessons).reduce((acc, subject) => {
    const key = subject as LessonSubject;
    const allLessons = levelContent.lessons[key] || [];
    
    // This is a simple logic to distribute lessons across sequences.
    // It can be improved for more complex distributions.
    const lessonsForSequence = allLessons[sequenceNumber - 1] ? [allLessons[sequenceNumber - 1]] : [];
    
    acc[key] = lessonsForSequence;
    
    // For some subjects, we might want all lessons for all sequences
    if (['lectureMethodique', 'lectureSuivie', 'integration', 'evaluation', 'remediation'].includes(key)) {
        acc[key] = allLessons;
    }
    if (['situation', 'expressionOrale', 'expressionEcrite', 'grammaire'].includes(key)) {
        acc[key] = allLessons.slice((sequenceNumber-1)*3, sequenceNumber*3);
    }
     if (key === 'conjugaison') {
        acc[key] = allLessons.slice((sequenceNumber-1)*1, sequenceNumber*1);
    }
    if (key === 'orthographe') {
        acc[key] = allLessons.slice((sequenceNumber-1)*1, sequenceNumber*1);
    }
    if (key === 'vocabulaire') {
        acc[key] = allLessons.slice((sequenceNumber-1)*1, sequenceNumber*1);
    }


    return acc;
  }, {} as Record<LessonSubject, string[]>);
  
  return {
    ...sequenceData,
    ...lessons
  };
}

/**
 * Gets all annual lessons for a specific subject and level, for suggestion lists.
 */
export function getAnnualLessonsForSubject(level: string, subject: LessonSubject): string[] {
  const levelContent = pedagogicalContent[level];
  if (!levelContent || !levelContent.lessons || !levelContent.lessons[subject]) {
    return [];
  }
  return levelContent.lessons[subject] || [];
}
