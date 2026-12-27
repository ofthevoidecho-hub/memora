import fs from 'fs';

const cards = [
  // I - INTRODUCTION
  {
    id: 'mrtl1',
    question: 'Q1 : Définir la MRTL ?',
    answer:
      'La `MRTL` est un **processus rationnel d’aide à la prise de décision** tactique et logistique qui intègre tous les facteurs entrant en jeu dans un environnement complexe, pour aboutir à la **manœuvre tactique la plus appropriée**.',
    tags: ['MRTL', 'Introduction'],
  },
  {
    id: 'mrtl2',
    question: 'Q2 : Quelle place occupe la MRTL dans le cycle décisionnel ? (Emploi de la MRTL)',
    answer:
      'C’est un **ordre de l’échelon supérieur** ou une **évolution de situation** qui déclenche le cycle décisionnel.\n\n' +
      'La `MRTL` est considérée comme un **outil à la disposition d’une équipe `EM` ou une cellule `OPS`** travaillant sous les ordres d’une autorité afin de permettre à celle-ci d’élaborer à temps les ordres nécessaires à la réussite de la mission.',
    tags: ['MRTL', 'Introduction', 'Cycle décisionnel'],
  },
  {
    id: 'mrtl3',
    question: 'Q3 : Après déroulement de la MRTL, Quels sont les documents opérationnels qu’un Etat-Major (Groupe de planification) produit ?',
    answer:
      '- **Conception de manœuvre** ;\n' +
      '- **Plan de protection** ;\n' +
      '- **Ordre d’opérations** (`ORDOPE`) ;\n' +
      '- **Ordre Administratif et Logistique** *(niveau secteur)* ;\n' +
      '- **Ordre de conduite** *(ordre simplifié ou `FRAGO`)*.',
    tags: ['MRTL', 'Introduction', 'Documents opérationnels'],
  },
  {
    id: 'mrtl4',
    question: 'Q4 : Expliquer succinctement l’esprit de la MRTL ?',
    answer:
      'La `MRTL` vise à présenter au chef les **éléments d’analyse et de synthèse** qui lui permettent la **prise d’une décision d’engagement** puis la **rédaction des ordres tactiques et logistiques** aux subordonnés.\n\n' +
      'Généralement utilisée par un `EM` du niveau __Brigade interarmées__ ou __Secteur__, et adaptable au niveau d’un __Groupement de force__. Toutes les fonctions opérationnelles de l’`EM` participent au processus de réflexion. Le travail des équipes d’`EM` peut être coordonné soit par :\n' +
      '- **Chef d’EM**.\n' +
      '- **Sous-chef désigné**.\n' +
      '- **Chef de Centre d’opérations**.\n' +
      '- **Officier des opérations** au niveau du Gpt de force.',
    tags: ['MRTL', 'Introduction'],
  },
  {
    id: 'mrtl5',
    question: 'Q5 : Expliquer succinctement les deux phases de la MRTL ?',
    answer:
      '- __1°phase Analyse et Synthèse__ : consiste à décomposer et examiner la situation ou la mission en ses éléments essentiels pour aboutir à des conclusions partielles menant au choix de l’**Effet majeur**.\n\n' +
      '- __2°phase Élaboration de la Manœuvre__ : consacrée à l’élaboration des manœuvres possibles (`MA`/`ME`, Manœuvre Log) et à leur confrontation. Elle s’achève par la **décision de l’autorité** sur le choix d’un **Mode d’action**.',
    tags: ['MRTL', 'Introduction', 'Phases'],
  },

  // II - ANALYSE ET SYNTHÈSE
  {
    id: 'mrtl6',
    question: 'Q6 : En quoi consiste l’Analyse de la Mission (Comment aboutir à la 1° approche de l’effet majeur) ? ==CIT1-CELL==',
    answer:
      'Il s’agit de situer la mission dans le cadre de l’action de l’échelon supérieur *(tactique ou logistique)* *(de quoi s’agit-il ?)* pour en déterminer l’**esprit** *(pourquoi)* et la **lettre** *(quoi)*.\n\n' +
      'L’étude de la mission permet donc de : ==CIT1-CELL==\n' +
      '- Identifier les **Contraintes** tactiques et logistiques.\n' +
      '- Dégager les premiers **Impératifs** relatifs à l’exécution de la mission.\n' +
      '- Établir l’inventaire des **Tâches** à réaliser.\n' +
      '- Effectuer une **1Approche de l’effet majeur**.\n\n' +
      'Démarche de l’Analyse de la mission consiste à :\n' +
      '- Analyser le **Cadre général d’emploi** *(De quoi s’agit-il)* : déduire le style de manœuvre ;\n' +
      '- Déterminer l’**Esprit de la mission** *(Pourquoi)* : déduire le but à atteindre ;\n' +
      '- Déterminer la **Lettre de la mission** *(Quoi)* : décomposer la mission en tâches à réaliser ;\n' +
      '- Anticiper le soutien **Logistique** cohérent avec l’idée de manœuvre du chef.',
    tags: ['MRTL', 'Analyse et Synthèse', 'Mission'],
  },
  {
    id: 'mrtl7',
    question: 'Q7 : En quoi consiste l’Analyse du Cadre général de l’action ? ==DF-CQOCAB==',
    answer:
      'Analyse du cadre général de l’action porte sur le **Décor** de l’action et sur les **Forces** ennemies et amies influençant les opérations. ==DF-CQOCAB==\n\n' +
      'Démarche Analyse du Cadre général d’action consiste à :\n' +
      '- **Contexte**\n' +
      '- **Quand ?**\n' +
      '- **Où ?**\n' +
      '- **Contre qui** ou **Malgré qui ?**\n' +
      '- **Avec qui ?**\n' +
      '- **Balance des Potentiels** ou `RAPFOR`',
    tags: ['MRTL', 'Analyse et Synthèse', 'Cadre général'],
  },
  {
    id: 'mrtl8',
    question: 'Q8 : En quoi consiste la rubrique « Contexte » ? ==JÉEP-2R==',
    answer:
      'L’essentiel du Contexte à étudier pour la manœuvre inclut : ==JÉEP-2R==\n' +
      '- Cadre **Juridique**\n' +
      '- Cadre **Économique**\n' +
      '- **Environnement**\n' +
      '- Cadre **Politico-militaire**\n\n' +
      'La conclusion évalue l’importance des **Règles d’engagement** et **Règles de comportement** pour faciliter l’accomplissement de la mission.',
    tags: ['MRTL', 'Analyse et Synthèse', 'Contexte'],
  },
  {
    id: 'mrtl9',
    question: 'Q9 : En quoi consiste « Quand » ? (Comment les conclusions liées à l’analyse des délais « Quand » influencent-elles la 2ème approche de l’effet majeur ?) ==DIC-SMar==',
    answer:
      'Il s’agit d’étudier : ==DIC-SMar==\n' +
      '- **Durée** de la mission : délais\n' +
      '- **Impératifs** et **Contraintes** liés aux délais impartis à la préparation et à l’exécution de la mission ;\n\n' +
      'La conclusion majeure réside dans l’appréciation des phases de **Stabilité logistique** et de la **Marge d’initiative** du chef.',
    tags: ['MRTL', 'Analyse et Synthèse', 'Quand'],
  },
  {
    id: 'mrtl10',
    question: 'Q10 : En quoi consiste « Où » ? (Comment les conclusions liées à l’analyse « où » influencent-elles la 2ème approche de l’effet majeur ?) ==DCTM-Z==',
    answer:
      'L’étude consiste à une **Description** précise de : ==DCTM-Z==\n' +
      '- **Conditions Météorologiques**\n' +
      '- **Terrain**\n' +
      '- **Milieu humain**\n\n' +
      'Cela permet de déduire les **Zones clés** favorables ou défavorables pour l’action tactique et logistique des forces.',
    tags: ['MRTL', 'Analyse et Synthèse', 'Où'],
  },
  {
    id: 'mrtl11',
    question: 'Q11 : En quoi consiste « Contre Qui » ou « Malgré Qui » ? (Comment les conclusions liées à l’analyse « Contre qui » influencent-elles la 2ème approche de l’effet majeur ?) ==MACDM-AMrE==',
    answer:
      'Cette étude concerne l’`ENI` ainsi que les autres parties au conflit, hostiles à l’action de la force. Elle porte sur : ==MACDM-AMrE==\n' +
      '- Inventaire des **Moyens** adverses\n' +
      '- **Aptitude** des moyens\n' +
      '- **Capacité** opérationnelle des forces\n' +
      '- **Détermination** du `GF` déterminant\n' +
      '- Identification des **Menaces** pour les unités logistiques,\n\n' +
      'L’analyse de l’`ENI` influence l’effet majeur en permettant de :\n' +
      '- **Ajuster** les Actions en fonction des forces adverses.\n' +
      '- Identifier les **Menaces** et les risques potentiels.\n' +
      '- Élaborer des **Effets** tactiques et logistiques pour réussir la mission.',
    tags: ['MRTL', 'Analyse et Synthèse', 'Contre Qui'],
  },
  {
    id: 'mrtl12',
    question: 'Q12 : En quoi consiste « Avec Qui » ? (Comment les conclusions liées à l’analyse « Avec qui » influencent-elles la 2ème approche de l’effet majeur ?) ==AMÉ-2AB==',
    answer:
      'Cette étude concerne les forces `AMI` ainsi que les autres parties au conflit, favorables à l’action des forces. Elle porte sur : ==AMÉ-2AB==\n' +
      '- **Aptitude** des moyens finalement disponibles.\n' +
      '- Inventaire des **Moyens** nécessaires.\n' +
      '- **État** des forces.\n\n' +
      'Permet d’identifier les conséquences sur les modalités de réalisation de l’effet majeur :\n' +
      '- **Aptitude Opérationnelle** des moyens disponibles.\n' +
      '- **Aptitude Logistique** des moyens disponibles.\n' +
      '- Évaluation des **Besoins** éventuels',
    tags: ['MRTL', 'Analyse et Synthèse', 'Avec Qui'],
  },
  {
    id: 'mrtl13',
    question: 'Q13 : En quoi consiste l’analyse de la Balance des potentiels « RAPFOR » ? (Comment les conclusions liées à l’analyse « RAPFOR » influencent-elles la 2ème approche de l’effet majeur ?) ==DMCPO==',
    answer:
      'Cette analyse étudie la **valeur relative des moyens `AMI`/`ENI`**, selon le lieu et le moment de l’action. Elle permet d’identifier : ==DMCPO==\n' +
      '- **Déséquilibres** défavorables à l’`ENI`\n' +
      '- **Moments et Lieux** de supériorité, d’égalité ou d’infériorité\n' +
      '- **Contraintes** et impératifs\n' +
      '- **Phases critiques** de l’action\n' +
      '- **Objectifs prioritaires** à détruire',
    tags: ['MRTL', 'Analyse et Synthèse', 'RAPFOR'],
  },
  {
    id: 'mrtl14',
    question: 'Q14 : Que signifie la Synthèse et Comment se traduit-elle ? ==3RDEA==',
    answer:
      'Reprise synthétique des conclusions des étapes analytiques, présentée au chef pour approbation. Elle se traduit par : ==3RDEA==\n' +
      '- Bref **Rappel** du cadre général de l’action.\n' +
      '- **Rappel** de la mission de l’unité dans la manœuvre de l’échelon supérieur.\n' +
      '- **Définition** détaillée des Tâches, Facteurs déterminants, Contraintes et Impératifs.\n' +
      '- Proposition de l’**Effet majeur** pour validation.\n' +
      '- **Actions** immédiates à entreprendre.',
    tags: ['MRTL', 'Analyse et Synthèse', 'Synthèse'],
  },

  // III - ÉLABORATION DE LA MANŒUVRE
  {
    id: 'mrtl15',
    question: 'Q15 : Quel est le but de l’élaboration de la manœuvre ?',
    answer:
      'Rechercher les manœuvres apportant une réponse à la question **« comment ? »** par la définition des modes d’action `AMI` (`MA`) et `ENI` (`ME`) qui seront ensuite **confrontés entre eux** dans le but de proposer au chef la manœuvre qui semble le mieux répondre à la mission.\n\n' +
      'De son côté, la **cellule logistique** procède à l’étude du **soutien logistique adapté à chaque mode d’action** en établissant le cadre espace-temps et les bilans prévisionnels.',
    tags: ['MRTL', 'Élaboration de la manœuvre'],
  },
  {
    id: 'mrtl16',
    question: 'Q16 : Comment sont élaborés les MA et ME ? ==TT-PréCamBa==',
    answer:
      'Les `MA` et `ME` sont élaborés **indépendamment** par des cellules distinctes de l’`EM` ou **successivement** par les échelons tactiques ne possédant pas d’`EM`. Ils doivent : ==TT-PréCamBa==\n' +
      '- Comporter un **Titre** caractérisant l’action\n' +
      '- Être rapportés au **Terrain**\n' +
      '- Être suffisamment **Précis** et peu nombreux\n' +
      '- **Combiner** des Attitudes et des Moyens dans le cadre espace/temps fixé\n' +
      '- Intégrer les **Besoins en Appuis**.',
    tags: ['MRTL', 'Élaboration de la manœuvre', 'MA', 'ME'],
  },
  {
    id: 'mrtl17',
    question: 'Q17 : Quels sont les Critères à satisfaire par les MA ? (Caractéristiques) ==CRAC==',
    answer:
      'Il s’agit d’Élaborer des Manœuvres qui combinent, dans le temps et dans l’espace, les tâches à réaliser pour obtenir l’Effet majeur, tout en satisfaisant aux Contraintes et Impératifs retenus. Tout `MA` ne répondant pas à ces conditions est !!systématiquement rejeté!!.\n\n' +
      'Les modes d’action doivent être : ==CRAC==\n' +
      '- **Caractérisés** : style particulier, avec des tâches spécifiques, un effort dans le `CET`\n' +
      '- **Réalisables** : correspondent aux capacités des moyens disponibles.\n' +
      '- **Adaptés** : permettent de réaliser l’effet majeur et couvrent la totalité de la mission.\n' +
      '- **Convenables** : respectent les facteurs déterminants.\n\n' +
      'Les `MA` sont différenciés par la manière avec laquelle :\n' +
      '- **Effort** sera marqué, dans l’Espace et dans le Temps.\n' +
      '- **Composantes de la manœuvre** seront combinées : rythme, attitude *(off ou déf)*.',
    tags: ['MRTL', 'Élaboration de la manœuvre', 'MA'],
  },
  {
    id: 'mrtl18',
    question: 'Q18 : Quels éléments doivent être intégrés dans la présentation d’un MA retenu ? ==BETDA==',
    answer:
      'Moyen mnémotechnique : ==BETDA==\n\n' +
      '- **But** à atteindre.\n' +
      '- **Effet majeur**.\n' +
      '- **Titre** *(ex : défense mobile, action en force)*.\n' +
      '- **Description rapide** *(verbe, effet sur l’`ENI`, objectifs, chronologie)*.\n' +
      '- Éventuellement **Avantages, inconvénients, risques**.',
    tags: ['MRTL', 'Élaboration de la manœuvre', 'MA'],
  },
  {
    id: 'mrtl19',
    question: 'Q19 : En quoi consiste l’étude du soutien logistique adapté à chaque (MA) ? ==D-LHoB==',
    answer:
      'Définir le **Déploiement logistique** le plus approprié pour contribuer à la réalisation de l’effet majeur, tout en intégrant les contraintes et impératifs retenus.\n\n' +
      'Le déploiement des structures logistiques consiste à mettre en place les moyens logistiques dans un cadre espace-temps défini, en tenant compte des : ==D-LHoB==\n' +
      '- **Localisations** successives des moyens.\n' +
      '- **Horaires** de bascule et de fonctionnement.\n' +
      '- **Besoins tactiques particuliers** *(sûreté, protection, franchissement, etc.)*.',
    tags: ['MRTL', 'Élaboration de la manœuvre', 'Soutien logistique'],
  },
  {
    id: 'mrtl20',
    question: 'Q20 : Donner des exemples des critères de comparaison entre les MA ? ==SCRET-3SIR==',
    answer:
      'Ce sont des références fixées par l’`EM` ou la cellule `OPS` et validées par le chef pour évaluer les avantages et les inconvénients pour remplir la mission assignée.\n\n' +
      'Exemples de critères de comparaison : ==SCRET-3SIR==\n' +
      '- **Simplicité**,\n' +
      '- **Capacité à durer**,\n' +
      '- **Réactivité**,\n' +
      '- **Économie des moyens**,\n' +
      '- **Taux de perte**,\n' +
      '- **Surprise**,\n' +
      '- **Sûreté**,\n' +
      '- **Souplesse d’emploi**,\n' +
      '- **Initiative**,\n' +
      '- **Réversibilité**.',
    tags: ['MRTL', 'Élaboration de la manœuvre', 'Comparaison MA'],
  },
  {
    id: 'mrtl21',
    question: 'Q21 : Quels sont les éléments caractéristiques d’un ME ? ==SPAMD-PE-Dé==',
    answer:
      'Moyen mnémotechnique : ==SPAMD-PE-Dé==\n\n' +
      '- **Style**\n' +
      '- **Procédés de combat**\n' +
      '- **Attitude**\n' +
      '- **Moyens engagés**\n' +
      '- **Dispositif**\n' +
      'Éventuellement :\n' +
      '- **Points d’application**\n' +
      '- **Effort**\n' +
      'Il doit être assorti de **Délais**.',
    tags: ['MRTL', 'Élaboration de la manœuvre', 'ME'],
  },
  {
    id: 'mrtl22',
    question: 'Q22 : Quels sont les critères de classement des ME une fois élaborés ?',
    answer:
      'Les `ME` sont classés selon les critères de **Dangerosité** et de **Probabilité**.',
    tags: ['MRTL', 'Élaboration de la manœuvre', 'ME'],
  },
  {
    id: 'mrtl23',
    question: 'Q23 : Décrire l’objet et le processus de confrontation MA/ME. ==MaRcEm-OC==',
    answer:
      'La confrontation `MA`/`ME` a pour Objet de : ==MaRcEm-OC==\n' +
      '- Vérifier que les `MA` répondent aux **Actions** adverses.\n' +
      '- S’assurer que les **Risques** identifiés sont bien **Couverts** par les `MA`.\n' +
      '- Évaluer les **Effets** des `MA` sur le **Milieu**.\n\n' +
      'Le Processus de la confrontation consiste à :\n' +
      '- **Opposer** chaque `MA` à chaque `ME` pour faire apparaître dans chaque cas de figure, les risques et les opportunités des manœuvres amies envisagées.\n' +
      '- Faciliter la **Confrontation** par superposition des schémas de manœuvre sur la même carte et utilisation d’un **tableau à double entrée** *(`ME1`, `ME2`/`MA1`, `MA2`)*.',
    tags: ['MRTL', 'Élaboration de la manœuvre', 'Confrontation'],
  },
  {
    id: 'mrtl24',
    question: 'Q24 : En quoi consiste la rubrique « choix de la décision » ? ==A-ÉvaDA==',
    answer:
      'Permettre à l’autorité d’**Arrêter un mode d’action** puis procéder à son aménagement, selon le processus suivant : ==A-ÉvaDA==\n\n' +
      '- **Évaluation des MA entre eux et proposition de choix** : Comparaison des `MA` et confrontation `MA`/`ME`. Proposition au chef du `MA` le plus avantageux.\n' +
      '- **Décision de l’autorité** : Le chef choisit le `MA` qui lui semble être le meilleur *(`MA` de base)*. Les ordres préparatoires sont diffusés.\n' +
      '- **Aménagement du MA de base en MA définitif** : Ajustement pour réduire les risques. `MA` de base devient le `MA` définitif.',
    tags: ['MRTL', 'Élaboration de la manœuvre', 'Décision'],
  },

  // IV - GUIDE LOGISTIQUE
  {
    id: 'mrtl29',
    question: 'Q29 : Quels sont les Niveaux et Appellations des structures LOG ?',
    answer:
      '- __Niveau Théâtre__ :\n' +
      '  • **Groupement Logistique** (`GL`)\n\n' +
      '- __Niveau Secteur__ :\n' +
      '  • **Sous Groupement Logistique** (`S/GL`)\n' +
      '  • **Sous Groupement Logistique Avancé** (`S/GLA`)\n' +
      '  • **Sous Groupement Logistique Temporaire** (`S/GLT`)\n\n' +
      '- __Niveau Brigade__ :\n' +
      '  • **Base Brigade** (`BB`)\n' +
      '  • **Zone de Soutien Avancée** (`ZSA`)',
    tags: ['MRTL', 'Guide Logistique', 'Structures'],
  },
  {
    id: 'mrtl30',
    question: 'Q30 : Définir les termes de la logistiques suivants :',
    answer:
      '- `JV` : quantité vivres/homme nécessaire pour combattre et subsister pendant !!24H!!.\n' +
      '- `UE` : quantité de carburant et d’ingrédients nécessaires aux véhicules pour parcourir !!100 km!!, aux aéronefs de voler !!3H!!, et aux autres engins de fonctionner !!12H!!.\n' +
      '- `CTJ` : **Consommation théorique journalière** : donnée de base indépendante de la forme de conflit envisagé. Elle représente le nombre théorique de coups tirés pendant un jour de combat considéré par une arme et par un homme.\n' +
      '- `US` : dotation dont dispose un corps de troupe, un service ou tout autre unité formant corps pour assurer son **auto-défense**.\n' +
      '- `UF` : unité de compte indépendante de la journée de combat considérée, elle représente la `CTJ` en munitions de toutes tranches d’une formation.\n' +
      '- `JC` : quantité d’approvisionnement nécessaire à une unité pour subvenir à ses besoins pendant !!24H!!. C’est la somme des quantités de vivres, de carburants, d’ingrédients, de rechanges et de munitions consommées par une unité.\n' +
      '  **1 JC = 1JV + 1 UF + 2UE**\n' +
      '- `AI` : **l’autonomie initiale** : désigne la capacité à durer d’une formation pour combattre, vivre se déplacer avec les ressources propres dont elle dispose au début de l’opération. Elle s’exprime généralement en `JC` jours de combat. Le niveau d’`AI` dépend de ses capacités de transport et du type d’engagement.\n' +
      '  **AI = DI + CDI = 3 JC = 3 x (1JV + 1 UF + 2UE)**\n' +
      '- `DI` : **Dotation Initiale** : quantité d’approvisionnement de consommation courante *(Carburants-PDR-munitions-vivres-articles santé)* pouvant être transportée par les moyens propres des unités *(moyens organiques)*.',
    tags: ['MRTL', 'Guide Logistique', 'Termes'],
  },
  {
    id: 'mrtl31',
    question: 'Q31 : Comment s’opère le soutien de l’Homme ?',
    answer:
      '- **Moyens** : Le soutien est généralement assuré par un **Bataillon de Soutien de l’Intendance** (`BSI`) qui arme le `S/GL` par une Compagnie de ravitaillement intendance et les bases Brigades par des Sections de soutien.\n' +
      '- **Ravitaillement en vivres** : Avant l’engagement, la `GU` reçoit !!3 à 5 jrs!! de vivres, chaque ration de combat `RC`/`JV` pesant !!1,5 kg!!.\n' +
      '- **Ravitaillement en eau** : Chaque soldat reçoit !!5 à 10 litres!! d’eau par jour, selon le climat, transportés par camions citernes.',
    tags: ['MRTL', 'Guide Logistique', 'Soutien de l’Homme'],
  },
  {
    id: 'mrtl32',
    question: 'Q32 : Définir le soutien sanitaire :',
    answer:
      'Le **soutien sanitaire** des forces en opérations regroupe l’ensemble des actions, à la fois **individuelles et collectives**, visant à ++maintenir et préserver le potentiel humain++ par une prise en charge **cohérente et continue** des combattants, malades et blessés…',
    tags: ['MRTL', 'Guide Logistique', 'Soutien sanitaire'],
  },
  {
    id: 'mrtl33',
    question: 'Q33 : Sur quoi est fondé le concept du soutien santé ?',
    answer:
      'Le concept repose sur **deux principes** :\n' +
      '- **Allègement de l’avant** et **systématisation des évacuations sanitaires** vers l’arrière.\n' +
      '- **Médicalisation** et la **réanimation-chirurgicalisation de l’avant** qui impliquent de porter au plus près des combattants, les moyens mobiles, adaptés aux conditions de l’engagement.',
    tags: ['MRTL', 'Guide Logistique', 'Soutien santé'],
  },
  {
    id: 'mrtl34',
    question: 'Q34 : Quels sont les niveaux de la prise en charge des blessés ?',
    answer:
      'La prise en charge des blessés est organisée en **quatre niveaux** :\n' +
      '- __Niveau 1__ : Premiers soins, réanimation élémentaire et traitement médical d’urgence.\n' +
      '- __Niveau 2__ : Triage médical, réanimation/traitement chirurgical nécessaire à la survie.\n' +
      '- __Niveau 3__ : Réanimation spécialisée dans des formations médicochirurgicales.\n' +
      '- __Niveau 4__ : Traitement définitif et Rééducation dans des centres hyperspécialisés.',
    tags: ['MRTL', 'Guide Logistique', 'Soutien santé'],
  },
  {
    id: 'mrtl35',
    question: 'Q35 : Définir l’opération de Ramassage ?',
    answer:
      '- **Responsabilité** : L’unité engagée est responsable du ramassage des blessés, depuis leur relève jusqu’à leur arrivée au centre de triage via le poste de secours (`PS`).\n' +
      '- **Capacités** : Chaque section de ramassage peut ramasser !!75 blessés par rotation!!, avec !!15 véhicules sanitaires!!.\n' +
      '- **Relève** : Première étape où les blessés reçoivent des soins élémentaires de secourisme sur le terrain avant transport vers le `PS`.',
    tags: ['MRTL', 'Guide Logistique', 'Ramassage'],
  },
  {
    id: 'mrtl36',
    question: 'Q36 : Définir un Poste De Secours ? et quels sont ses Capacités ?',
    answer:
      'Le `PS` est le **premier maillon de la chaîne d’évacuation** où le blessé reçoit les **premiers soins en milieu médical**.\n\n' +
      '__Capacités__ :\n' +
      '- **Personnel** : !!09!!\n' +
      '  • 01 Médecin ;\n' +
      '  • 01 Secrétaire ;\n' +
      '  • 01 Conducteur et 01 Convoyeur.\n' +
      '  • 02 Infirmiers ;\n' +
      '  • 04 Brancardiers secouristes ;\n' +
      '- **Véhicules** :\n' +
      '  • 01 `VLTT` ;\n' +
      '  • 01 Ambulance ;\n' +
      '  • 01 camion 5T ;\n' +
      '  • 01 Citerne à eau ;\n' +
      '  • 01 Groupe électrogène ;\n' +
      '- **Autonomie** : !!10 jrs!!.',
    tags: ['MRTL', 'Guide Logistique', 'Poste de secours'],
  },
  {
    id: 'mrtl37',
    question: 'Q37 : En quoi consiste l’opération de Triage ?',
    answer:
      'Opération essentielle en raison des contraintes opérationnelles et de l’afflux de blessés. Elle permet de **classer les victimes en fonction de l’urgence de leur traitement** :\n' +
      '- `UA` : Blessés nécessitant un **traitement immédiat**.\n' +
      '- `UR` : Blessés dont le traitement peut être **différé quelques heures**.',
    tags: ['MRTL', 'Guide Logistique', 'Triage'],
  },
  {
    id: 'mrtl38',
    question: 'Q38 : Quelles sont les structures de Traitement ?',
    answer:
      '- **Hôpital de Campagne Avancé de 30 lits** (`HCA`)\n' +
      '- **Hôpital Médico-Chirurgical de Campagne** (`HMCC`)',
    tags: ['MRTL', 'Guide Logistique', 'Traitement'],
  },
  {
    id: 'mrtl39',
    question: 'Q39 : Quelles sont les Catégories d’Évacuations ?',
    answer:
      'Une évacuation sanitaire est le transfert des blessés entre formations de prise en charge thérapeutique, sous surveillance médicale ou paramédicale. On distingue :\n' +
      '- **Évacuations Primaires** : Acheminement du blessé trié mais non encore traité du centre de triage jusqu’à la formation de traitement.\n' +
      '- **Évacuations Secondaires** : Transfert des blessés déjà opérés vers des hôpitaux d’infrastructure après un délai postopératoire.\n' +
      '- **Évacuations Tactiques** : À l’intérieur du théâtre d’opérations, du `PS` vers un `CT` ou de traitement.\n' +
      '- **Évacuations Stratégiques** : Vers une zone éloignée, pour les urgences absolues déjà traitées.',
    tags: ['MRTL', 'Guide Logistique', 'Évacuations'],
  },
  {
    id: 'mrtl40',
    question: 'Q40 : Quelles sont les fonctions du soutien des matériels ?',
    answer:
      'Le domaine soutien des matériels englobe **trois fonctions de soutien** à savoir :\n' +
      '- **Maintien En Condition** : Vise la mise à disposition et la conservation des matériels ressortissant au Service du Matériel\n' +
      '- **Soutien Pétrolier** : A pour objet de garantir aux forces leur autonomie en carburants et lubrifiants dans toutes les phases de l’opération\n' +
      '- **Soutien Munitions** : Les munitions sont réparties suivant leur emploi en différentes catégories dites « tranches » *(tranche A : armes légères, tranche B : Grenades à main et à fusil projectiles de mortier…etc.)*.',
    tags: ['MRTL', 'Guide Logistique', 'Soutien Matériels'],
  },
  {
    id: 'mrtl41',
    question: 'Q41 : En quoi consiste le soutien acheminement ?',
    answer:
      'Les acheminements consistent à assurer le **déplacement et le transport des forces et de leurs soutiens** :\n' +
      '- Depuis la **nation d’origine jusqu’aux théâtres d’opérations** ou en **inter-théâtres**. Cela comprend les prés et post acheminements ainsi que la mise en œuvre de plates-formes de transit permettant la continuité des flux, de mise en place, de soutien et de désengagement.\n' +
      '- À **l’intérieur des théâtres** par voie terrestre, aérienne ou maritime, en utilisant des vecteurs militaires ou civils.',
    tags: ['MRTL', 'Guide Logistique', 'Acheminement'],
  },
  {
    id: 'mrtl42',
    question: 'Q42 : Quelles sont les missions dans le cadre du soutien de la population ? ==3S-CTR==',
    answer:
      'En coordination avec les autres acteurs humanitaires nationaux et internationaux, ce module est chargé de contribuer à : ==3S-CTR==\n' +
      '- Dresser la **Situation** de la population déplacée et Établir l’inventaire des besoins ;\n' +
      '- Assurer la **Sécurité** des camps et Faciliter l’action des organisations humanitaires ;\n' +
      '- Fournir un **Soutien Sanitaire** approprié ;\n' +
      '- Mettre en place des **Camps d’accueil** au profil de cette population ;\n' +
      '- Mettre en place les moyens de **Transport** nécessaires pour participer à l’évacuation des populations à partir de la zone des opérations vers les camps d’accueil ;\n' +
      '- Pourvoir les **Ravitaillements** nécessaires.',
    tags: ['MRTL', 'Guide Logistique', 'Soutien population'],
  },
  {
    id: 'mrtl43',
    question: 'Q43 : Quelles sont les Rubriques de l’Ordre Administratif et Logistique ?',
    answer:
      '__I- SITUATION__ :\n' +
      '- Situation ennemie\n' +
      '- Généralités tactiques\n' +
      '- Implications logistiques : sur le rythme et la durée de la manœuvre - les moments et les zones d’effort - les élongations…\n' +
      '- Forces à soutenir\n\n' +
      '__II- MISSION__ :\n' +
      '- But à atteindre\n' +
      '- Priorités tactiques\n' +
      '- Efforts logistiques\n\n' +
      '__III- EXECUTION__ :\n' +
      '- Idée de manœuvre logistique : En vue de *(but à atteindre)*. Je veux *(effet majeur logistique)*. À cet effet *(déploiement des structures logistiques)* *(articulation, zones, horaires)*.\n' +
      '- Moyens logistiques : organiques, prélevés, renforts accordés…\n' +
      '- Organisation des ravitaillements\n' +
      '- Soutien maintien en condition\n' +
      '- Soutien santé\n' +
      '- Soutien acheminements interarmées\n' +
      '- Soutien de la population\n' +
      '- Soutien particulier\n\n' +
      '__IV- ADMINISTRATION__ :\n' +
      '- Rattachement administratif\n' +
      '- Courrier\n' +
      '- Prises sur l’ennemi\n' +
      '- Prisonniers\n' +
      '- Décès\n\n' +
      '__V- COMMANDEMENT-TRANSMISSIONS__ :\n' +
      '- Emplacement des `PC` (`GL`, `S/GL`…)\n' +
      '- Régime des transmissions.',
    tags: ['MRTL', 'Guide Logistique', 'OAL'],
  },
];

fs.writeFileSync('scripts/mrtl_cards_clean.json', JSON.stringify(cards, null, 2), 'utf8');
console.log(`Generated ${cards.length} formatted MRTL cards.`);

if (process.argv.includes('--inject')) {
  let demo = fs.readFileSync('src/data/demoData.ts', 'utf8');
  if (!demo.includes("createCardItem(\"mrtl1\", 'deck-mrtl'")) {
    const eol = demo.includes('\r\n') ? '\r\n' : '\n';
    const marker = `];${eol}${eol}export const INITIAL_SETTINGS`;
    const idx = demo.indexOf(marker);
    if (idx === -1) throw new Error('Marker not found in demoData.ts');
    const header =
      `  // ============================================================${eol}` +
      `  // --- MRTL (${cards.length} cartes) ---${eol}` +
      `  // ============================================================${eol}${eol}`;
    const lines = cards
      .map(
        (c) =>
          `  createCardItem(${JSON.stringify(c.id)}, 'deck-mrtl', ${JSON.stringify(c.question)}, ${JSON.stringify(c.answer)}, ${JSON.stringify(c.tags)}),`
      )
      .join(eol);
    demo = demo.slice(0, idx) + eol + header + lines + eol + demo.slice(idx);
    fs.writeFileSync('src/data/demoData.ts', demo, 'utf8');
    console.log(`Injected ${cards.length} MRTL cards into src/data/demoData.ts`);
  }
}
