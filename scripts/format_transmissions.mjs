import fs from 'fs';

const cards = [
  // ============================================================
  // I - ORGANISATION ET MISSIONS (Q1 - Q19)
  // ============================================================
  {
    id: 'tr1',
    question: 'Q1 : Historique de l’Arme des Transmissions.',
    answer:
      '- **1957** : création du __Centre d’Instruction des Transmissions__ (`CIT`) ;\n' +
      '- **1962** : création du __Service Trans__ au sein de l’`EMG`, constituant le noyau de l’__Inspection Trans__ créée en **1972**, suivie la même année de la création du __1er BT__ ;\n' +
      '- **2008** : ++profonde restructuration++ (créations, délocalisations et dénominations) ;\n' +
      '- **2018** : ++renforcement des structures de cybersécurité++ à travers la création du `CECYBER` et du `COSSIC`.',
    tags: ['Transmissions', 'Organisation et Missions', 'Historique'],
  },
  {
    id: 'tr2',
    question: 'Q2 : Donner l’Organisation et la structure de l’Arme Trans.',
    answer:
      '• __Structure de Commandement__ : **Insp. Trans**, organisée en !!13 Divisions!!, dont les principales sont :\n' +
      '- Div **Liaisons et Emploi des Trans** (`DLET`)\n' +
      '- Div **Réseau Intégré d’Infrastructure** (`DRII`)\n' +
      '- Div **Sys Surveillance Electronique** (`DSSE`)\n' +
      '- Div **Protection des SIC** (`DPSIC`)\n' +
      '- Div **Efficacité Energétique** (`DEE`)\n' +
      '- Div **Guerre Electronique** (`DGE`)\n\n' +
      '• __Structure Opérationnelle__ : formée par les **BT opérationnels** et de **Guerre Electronique**.\n\n' +
      '• __Structure de Formation et Développement des capacités__ :\n' +
      '- Centre d’Instruction des Transmissions (`CIT`) ;\n' +
      '- Centre d’Excellence de la cybersécurité (`CECYBER`) ;\n' +
      '- Centre Opérationnel de Sécurité des SIC (`COSSIC`) ;\n' +
      '- Centre d’Expertise de Guerre Electronique (`CEGE`).\n\n' +
      '• __Structure Logistique__ :\n' +
      '- Etablissement Central des Transmissions (`ECT`) ;\n' +
      '- 1er Bataillon de Soutien des Transmissions (`1er BST`) ;\n' +
      '- 2ème Bataillon de Soutien des Transmissions (`2ème BST`).',
    tags: ['Transmissions', 'Organisation et Missions', 'Structure'],
  },
  {
    id: 'tr3',
    question: 'Q3 : Quelle est la Mission Principale de l’Arme Trans.',
    answer:
      'Moyen mnémotechnique : ==ECP==\n\n' +
      '- Concevoir l’**Emploi** des systèmes Trans Interarmes et coordonner ceux interarmées, et en assurer la ++sécurité++, la ++résilience++ et le ++contrôle d’exploitation++ ;\n' +
      '- Participer à la **Collecte**, traitement et diffusion des renseignements (__cyber__ et __électromagnétiques__) ;\n' +
      '- Contribuer à la **Protection et Défense** des forces, installations des `FAR` et celles d’intérêt pour le Royaume, contre les !!menaces cyber et électromagnétiques!!.',
    tags: ['Transmissions', 'Organisation et Missions'],
  },
  {
    id: 'tr4',
    question: 'Q4 : Quelles sont les Missions des Bataillons des Transmissions (BT).',
    answer:
      'Moyen mnémotechnique : ==LLS-SDF==\n\n' +
      '- ++Établir et exploiter++ les **Liaisons opérationnelles et territoriales** fixées par le Haut Commandement ;\n' +
      '- ++Satisfaire++ les besoins en **Liaisons** des unités de desserte ;\n' +
      '- Assurer le **Soutien technique** des unités de desserte ;\n' +
      '- **Soutien** des autorités locales en matière de `MO`, lutte contre les catastrophes et élections ;\n' +
      '- Assurer la **Disponibilité permanente** des Systèmes de Surveillance Electronique (`SSE`) ;\n' +
      '- Participer à la **Formation** du personnel au profit des unités de sa zone de responsabilité.',
    tags: ['Transmissions', 'Organisation et Missions', 'BT'],
  },
  {
    id: 'tr5',
    question: 'Q5 : Quelle est l’Organisation des BT.',
    answer:
      '- **01** Cnie __Commandement et Services__ (`CCS`) ;\n' +
      '- **01** Cnie __Trans Territoriales__ (`CTT`) ;\n' +
      '- **01** Cnie __Sys. Surveillance Electronique__ (`CSSE`) ;\n' +
      '- **02** Compagnies __Trans Opérationnelles__ (`CTO`).',
    tags: ['Transmissions', 'Organisation et Missions', 'BT'],
  },
  {
    id: 'tr6',
    question: 'Q6 : Quelles sont les Missions du Bataillon de Guerre Electronique (BGE).',
    answer:
      'Moyen mnémotechnique : ==PD-CAMEVAS==\n\n' +
      '- **Planification** et conduite d’actions !!offensives et défensives!! de `GE` ;\n' +
      '- **Déploiement** des modules `GE` au profit des unités ;\n' +
      '- **Collecte** du ++renseignement d’origine électromagnétique++ ;\n' +
      '- **Appui** aux unités engagées par des actions de Guerre Electronique ;\n' +
      '- **MEO** des moyens de recueil du renseignement d’origine électromagnétique ;\n' +
      '- **Elaboration** des synthèses de renseignement ;\n' +
      '- **Veille** au respect des !!règles de procédures!! des différents réseaux radioélectriques déployés ;\n' +
      '- **Alimentation** de la base de données de la Division `GE` de l’__Inspection Trans__ ;\n' +
      '- **Surveillance** du ++spectre électromagnétique++ d’une zone d’intérêt.',
    tags: ['Transmissions', 'Organisation et Missions', 'BGE', 'Guerre Electronique'],
  },
  {
    id: 'tr7',
    question: 'Q7 : Quelle est l’Organisation du BGE.',
    answer:
      '- **01** Cnie de __Commandement et des Services__ (`CCS`) ;\n' +
      '- **02** Cnies __Opérationnelles de Guerre électronique__ (`COGE`) ;\n' +
      '- **02** Cnies __d’Infrastructure de Guerre électronique__ (`CIGE`).',
    tags: ['Transmissions', 'Organisation et Missions', 'BGE', 'Guerre Electronique'],
  },
  {
    id: 'tr8',
    question: 'Q8 : Quelles sont les Missions du CIT.',
    answer:
      'En plus de la **formation initiale et continue** du personnel des `FAR`, le `CIT` assure la ++formation des stagiaires étrangers++ (__Offs__, __ODR__ et __EODR__) dans le cadre de la **coopération militaire** avec les pays amis.',
    tags: ['Transmissions', 'Organisation et Missions', 'CIT', 'Formation'],
  },
  {
    id: 'tr9',
    question: 'Q9 : Quelle est l’Organisation du CIT.',
    answer:
      '- **01** __Groupement Commandement et Services__ ;\n' +
      '- **01** __Direction Formation__ ;\n' +
      '- **01** __Groupement Stagiaires__ ;\n' +
      '- **01** __Groupement Moyens d’Instruction__.',
    tags: ['Transmissions', 'Organisation et Missions', 'CIT', 'Formation'],
  },
  {
    id: 'tr10',
    question: 'Q10 : Quelles sont les Missions du CECYBER.',
    answer:
      'Moyen mnémotechnique : ==EOP-SSE==\n\n' +
      '- **Exécuter** les ++Programmes de formations++ suivant le catalogue du __Comité Permanent SIC__ ;\n' +
      '- **Organiser** les ++Exercices de cybersécurité et de cyberdéfense++ ;\n' +
      '- **Proposer** des ++Stages de drill++ adaptés aux besoins des `FAR` ;\n' +
      '- **Séances de sensibilisation** visant le renforcement des mesures de sécurité des `SIC` des `FAR` ;\n' +
      '- **Séminaires** et activités de coopération dans ce domaine ;\n' +
      '- **Etudes et recherches** en termes de cybersécurité.',
    tags: ['Transmissions', 'Organisation et Missions', 'CECYBER', 'Cybersécurité'],
  },
  {
    id: 'tr11',
    question: 'Q11 : Quelle est l’Organisation du CECYBER.',
    answer:
      '!!(Réponse non renseignée dans le document source — cliquez sur « Modifier (E) » pour la compléter si disponible.)!!',
    tags: ['Transmissions', 'Organisation et Missions', 'CECYBER', 'Cybersécurité'],
  },
  {
    id: 'tr12',
    question: 'Q12 : Quelles sont les Missions du COSSIC/FAR.',
    answer:
      'Moyen mnémotechnique : ==3P-CADE==\n\n' +
      '- **Prévenir** les !!incidents de sécurité des SIC!! et envisager des réponses ;\n' +
      '- **Proposer** les ++mesures techniques++ pour améliorer la sécurité des `SIC` des `FAR` ;\n' +
      '- **Partager** l’information liée à la sécurité des `SIC`, aux incidents et attaques en cours ;\n' +
      '- **Coordonner** les ressources des __trois COSSIC__ en cas de !!cyberattaques!! ;\n' +
      '- **Assistance technique** aux `COSSIC/FRA` et `COSSIC/MR` ;\n' +
      '- **Détecter et analyser** les !!intrusions!! et les incidents éventuels ;\n' +
      '- **Exprimer** les ++besoins de formation++ en cybersécurité.',
    tags: ['Transmissions', 'Organisation et Missions', 'COSSIC', 'Cybersécurité'],
  },
  {
    id: 'tr13',
    question: 'Q13 : Quelle est l’Organisation du COSSIC/FAR.',
    answer:
      '!!(Réponse non renseignée dans le document source — cliquez sur « Modifier (E) » pour la compléter si disponible.)!!',
    tags: ['Transmissions', 'Organisation et Missions', 'COSSIC', 'Cybersécurité'],
  },
  {
    id: 'tr14',
    question: 'Q14 : Quelles sont les Missions du CEGE/FAR.',
    answer:
      'Moyen mnémotechnique : ==VCD-OPPO==\n\n' +
      '- **Veille technologique** dans le domaine de la `GE` ;\n' +
      '- **Coordonner** l’action des différentes __structures GE des FAR__ ;\n' +
      '- **Développer** les ++capacités d’analyse++ de l’environnement électromagnétique ;\n' +
      '- **Organiser** des formations de qualification `GE` au profit des Organes des `FAR` ;\n' +
      '- **Projets** de recherche et développement afférents à la `GE` ;\n' +
      '- **Prospection** des nouveaux équipements `GE` ;\n' +
      '- **Orientations** en matière de formation et d’entraînement du personnel concerné.',
    tags: ['Transmissions', 'Organisation et Missions', 'CEGE', 'Guerre Electronique'],
  },
  {
    id: 'tr15',
    question: 'Q15 : Quelle est l’Organisation du CEGE/FAR.',
    answer:
      '!!(Réponse non renseignée dans le document source — cliquez sur « Modifier (E) » pour la compléter si disponible.)!!',
    tags: ['Transmissions', 'Organisation et Missions', 'CEGE', 'Guerre Electronique'],
  },
  {
    id: 'tr16',
    question: 'Q16 : Quelles sont les Missions de l’ECT.',
    answer:
      'Moyen mnémotechnique : ==MRAG==\n\n' +
      '• __Soutien Technique__ :\n' +
      '- **Maintenance**, jusqu’au !!4e échelon!!, de tous les équipements Trans ;\n' +
      '- **Réparation et Etalonnage** de l’instrumentation de mesure, en service dans les ateliers de l’Arme.\n\n' +
      '• __Soutien Logistique__ :\n' +
      '- **Approvisionnement** des formations en ++matériel Trans consommable++ ;\n' +
      '- **Gestion** des équipements Trans.',
    tags: ['Transmissions', 'Organisation et Missions', 'ECT', 'Logistique'],
  },
  {
    id: 'tr17',
    question: 'Q17 : Quelle est l’Organisation de l’ECT.',
    answer:
      '- __Sce Commandement et Administration__ (`SCA`) ;\n' +
      '- __Sce Central de Gestion__ (`SCG`) ;\n' +
      '- __Sce Central Appros Stockage__ (`SCAS`) ;\n' +
      '- __Sce Central Maintenance Etalonnage__ (`SCME`).',
    tags: ['Transmissions', 'Organisation et Missions', 'ECT', 'Logistique'],
  },
  {
    id: 'tr18',
    question: 'Q18 : Quelles sont les Missions du BST.',
    answer:
      '++Soutien Technique++ des Unités des `FAR` implantées dans sa **zone de compétence** (`ZN` ou `ZS`), ainsi que la ++Qualification du personnel++ appelé à manipuler les moyens Trans.',
    tags: ['Transmissions', 'Organisation et Missions', 'BST', 'Logistique'],
  },
  {
    id: 'tr19',
    question: 'Q19 : Quelle est l’Organisation du BST.',
    answer:
      '- **01** Cnie __Commandement et Service__ (`CCS`) ;\n' +
      '- **01** Cnie __Soutien Technique__ (`CST`) ;\n' +
      '- **01** Cnie __Veille Electronique__ (`CVE`) ;\n' +
      '- **01** Cnie __Audiovisuelle-Optronique__ (`CAVO`).',
    tags: ['Transmissions', 'Organisation et Missions', 'BST', 'Logistique'],
  },

  // ============================================================
  // II - CHAINE SOUTIEN, EMPLOI ET ORDRES (Q20 - Q32)
  // ============================================================
  {
    id: 'tr20',
    question: 'Q20 : Suivant le Système de Gestion, quels sont les Types des matériels Trans.',
    answer:
      '- **Matériel non consommable** : qui ++reste en compte++ jusqu’à sa !!mise à la réforme!! ;\n' +
      '- **Matériel consommable** : qui !!sort du compte!! dès sa sortie des stocks.',
    tags: ['Transmissions', 'Chaîne Soutien et Emploi', 'Gestion'],
  },
  {
    id: 'tr21',
    question: 'Q21 : Quelles sont les Bases du Système de Gestion des matériels Trans.',
    answer:
      'Moyen mnémotechnique : ==CUA==\n\n' +
      '- **Clarification** du ++rôle de chaque composante++ faisant partie du Système de Gestion ;\n' +
      '- **Uniformisation** des ++processus et des règles++ de gestion ;\n' +
      '- **Automatisation** des tâches onéreuses en termes de temps afin de ++faciliter la décision++.',
    tags: ['Transmissions', 'Chaîne Soutien et Emploi', 'Gestion'],
  },
  {
    id: 'tr22',
    question: 'Q22 : Quelle est la Structure de la chaîne logistique de l’Arme Trans.',
    answer:
      '• __Sous-chaîne Approvisionnement__ :\n' +
      '- **Dépôt Central** de l’`ECT` ;\n' +
      '- **Dépôts** au niveau des `BST` ;\n' +
      '- **Dépôts de Trans Avancés** (`DTA`) rattachés aux `BST` et implantés selon l’importance et la nature des besoins des Unités de proximité.\n\n' +
      '• __Sous-chaîne Maintenance__ :\n' +
      '- `ECT` comprend un **Service Central de Maintenance et d’Etalonnage** (`SCME`) composé d’ateliers spécialisés chargés des opérations de maintenance (!!1er, 2e, 3e et 4e éch!!) ;\n' +
      '- **Compagnies de Soutien Technique** au niveau des `BST` : ateliers spécialisés capables d’assurer le soutien technique jusqu’au !!3e échelon!! ;\n' +
      '- Les `BT` disposent d’un **Groupe Technique** intégré dans la `CCS`, chargé des opérations de maintenance des !!1er et 2e échelons!!.',
    tags: ['Transmissions', 'Chaîne Soutien et Emploi', 'Logistique'],
  },
  {
    id: 'tr23',
    question: 'Q23 : Quel est le Rôle du chef IA en matière d’emploi des trans.',
    answer:
      'Moyen mnémotechnique : ==2MCUD==\n\n' +
      '- Fixer les **Missions** des Trans dans le cadre de la mission confiée à l’unité ;\n' +
      '- Décider des **Mesures** de !!protection du Secret!! ;\n' +
      '- Déterminer les **Conditions d’Utilisation** des moyens trans ;\n' +
      '- Préciser les **Conditions** d’assurer la ++Défense++.',
    tags: ['Transmissions', 'Chaîne Soutien et Emploi', 'Commandement'],
  },
  {
    id: 'tr24',
    question: 'Q24 : Quels sont les Besoins en liaison pour le Chef.',
    answer:
      'Le chef a besoin d’être en permanence en liaison avec :\n\n' +
      '- __Unités Subordonnées__ : obtenir des **renseignements**, des `CR` et connaître leurs **besoins** ;\n' +
      '- __Autorité Supérieure__ : recevoir les **ordres**, adresser des `CR`, renseigner et indiquer ses **besoins** ;\n' +
      '- __Unités Voisines__ (même éch) : ++échanger les renseignements++, demander concours ou venir en aide ;\n' +
      '- __Formations Appuyantes__ : en particulier l’**appui aérien**.',
    tags: ['Transmissions', 'Chaîne Soutien et Emploi', 'Liaisons'],
  },
  {
    id: 'tr25',
    question: 'Q25 : Quels sont les Procédés d’établissement de la liaison.',
    answer:
      '- **Contact Personnel** chef à chef ;\n' +
      '- Envoi de **Détachement de Liaison** ;\n' +
      '- Envoi d’**Agent de Liaison** ;\n' +
      '- Emploi des **Moyens Trans** ;\n' +
      '- **Juxtaposition** des `PC` ;\n' +
      '- **Observation**.',
    tags: ['Transmissions', 'Chaîne Soutien et Emploi', 'Liaisons'],
  },
  {
    id: 'tr26',
    question: 'Q26 : Définir un Système Transmissions.',
    answer:
      'Moyen mnémotechnique : ==OS-DCMR==\n\n' +
      'Le système trans d’un échelon déterminé est l’**Organisation** des moyens trans de toute nature, pour la **Satisfaction** des besoins en liaisons du Commandement de cet échelon :\n' +
      '- **Données** techniques d’exploitation et de mise en œuvre ;\n' +
      '- **Centres trans** formés à cet échelon ;\n' +
      '- **Moyens trans** de réserve ;\n' +
      '- **Relations** agencées pour réaliser les liaisons dont cet échelon a besoin.',
    tags: ['Transmissions', 'Chaîne Soutien et Emploi', 'Système Trans'],
  },
  {
    id: 'tr27',
    question: 'Q27 : Comment doit être Organisé un Système Trans pour satisfaire les besoins en liaison.',
    answer:
      'Moyen mnémotechnique : ==RAPO==\n\n' +
      '- **Réparti** sur toute la zone de responsabilité de l’échelon considéré ;\n' +
      '- **Articulé** en fonction du dispositif ;\n' +
      '- **Placé** sous l’autorité d’un chef appelé __Commandant des transmissions__ (`COMTRANS`) ;\n' +
      '- **Organisé** en vue du ++rendement++, de la ++sécurité++ et de son ++adaptation++ à l’évolution de la manœuvre.',
    tags: ['Transmissions', 'Chaîne Soutien et Emploi', 'Système Trans'],
  },
  {
    id: 'tr28',
    question: 'Q28 : Quelles sont les Catégories de système trans.',
    answer:
      '- **Systèmes d’Infrastructure** : dont les constituants sont liés à une __organisation territoriale donnée__, généralement !!peu évolutive!! ;\n' +
      '- **Systèmes de Campagne** : dont l’organisation doit ++s’adapter en permanence au rythme de la manœuvre++.',
    tags: ['Transmissions', 'Chaîne Soutien et Emploi', 'Système Trans'],
  },
  {
    id: 'tr29',
    question: 'Q29 : Définir la MEO d’un système trans.',
    answer:
      'Moyen mnémotechnique : ==D-3MR==\n\n' +
      'Ensemble des **Dispositions** prises par le `COMTRANS` pour remplir les missions que lui donne son __Chef IA__. Ces dispositions ont trait :\n' +
      '- A la **Manœuvre** et la `MEO` des moyens ;\n' +
      '- Au **Mouvement** et à la construction des Centres trans ;\n' +
      '- Au **MEC** du système trans ;\n' +
      '- A la préparation, la constitution et l’exploitation des **Relations**.',
    tags: ['Transmissions', 'Chaîne Soutien et Emploi', 'MEO'],
  },
  {
    id: 'tr30',
    question: 'Q30 : Quelles sont les Phases de Réalisation d’un système trans.',
    answer:
      'Moyen mnémotechnique : ==DEPA-PS-MDDCAE==\n\n' +
      '• __Conception__ :\n' +
      '- Chef **Définit** ses besoins en liaison ;\n' +
      '- `COMTRANS` **Etudie** les possibilités et **Propose** un système approprié ;\n' +
      '- Chef **Arrête** l’organisation des transmissions.\n\n' +
      '• __Préparation__ :\n' +
      '- `COMTRANS` **Propose** les ordres, le Chef les **Signe**.\n\n' +
      '• __Exécution__ :\n' +
      '- `COMTRANS` **Met en place** le système, **Donne** les ordres et **Dirige** l’exploitation des moyens ;\n' +
      '- Chef **Conduit** la manœuvre ;\n' +
      '- `COMTRANS` **Adapte** son système et **Exécute** la manœuvre des transmissions.',
    tags: ['Transmissions', 'Chaîne Soutien et Emploi', 'Réalisation'],
  },
  {
    id: 'tr31',
    question: 'Q31 : Que contiennent les Ordres pour les trans.',
    answer:
      'Les ordres pour les Trans établis à un certain échelon du Commandement contiennent toutes les indications nécessaires à :\n' +
      '- ++Mise en place et l’exploitation++ du **système trans de cet échelon** ;\n' +
      '- ++Exploitation++ des **systèmes trans des échelons subordonnés**.',
    tags: ['Transmissions', 'Chaîne Soutien et Emploi', 'Ordres'],
  },
  {
    id: 'tr32',
    question: 'Q32 : Quelles sont les Catégories des Ordres pour les trans.',
    answer:
      '• __Ordres Généraux__ : documents à caractère particulièrement technique, fonction de l’**Ordre de Bataille**, généralement !!non influencés par la situation tactique particulière!! :\n' +
      '- **Ordre de Base pour les Trans** (`OBT`) ;\n' +
      '- **Ordre de Base pour le Chiffre** (`OBC`).\n\n' +
      '• __Ordres Aux Trans__ : réalisent l’++adaptation du système trans à la situation tactique du moment++. Elaborés par le `COMTRANS` en liaison avec l’`EM` de l’échelon considéré, et **signés par le Commandant de la formation** :\n' +
      '- Paragraphe V « Liaisons et Transmissions » de l’`ORDOPE` ;\n' +
      '- Paragraphe « Transmissions » de l’annexe logistique à l’`ORDOPE` ;\n' +
      '- Ordre complémentaire pour les Trans ;\n' +
      '- Ordres permanents aux Trans.\n\n' +
      '• __Ordres Des Trans__ : dont la teneur dépend surtout des **caractéristiques techniques des moyens**. Préparés par le `COMTRANS` et **signés par le Chef IA**.',
    tags: ['Transmissions', 'Chaîne Soutien et Emploi', 'Ordres'],
  },

  // ============================================================
  // III - SYSTÈME INFORMATION ET COMMUNICATION
  // A - SÉCURITÉ DES COMMUNICATIONS (Q33 - Q41)
  // ============================================================
  {
    id: 'tr33',
    question: 'Q33 : Définir la Sécurité des Communications.',
    answer:
      'Moyen mnémotechnique : ==MAI-PCI-ACC==\n\n' +
      'Ensemble des **Mesures de sécurité** à observer pour l’**Acheminement des Informations**.\n' +
      'Elle consiste à **Protéger** la ++Confidentialité++ et l’++Intégrité++ des renseignements classifiés ou protégés transmis, tout en s’assurant que les renseignements sont **Accessibles** au personnel autorisé à les consulter.\n\n' +
      'La Sécurité des communications est assurée par l’utilisation convenable des procédés de **Camouflage** efficaces et des systèmes de **Chiffrement** sûrs.',
    tags: ['Transmissions', 'Sécurité des Communications', 'Définition'],
  },
  {
    id: 'tr34',
    question: 'Q34 : Définir le Camouflage.',
    answer:
      'Ensemble de **Procédés simples** mis directement à la disposition des utilisateurs, en vue de !!Rendre Inintelligible à l’ennemi!! le contenu des messages et des conversations.',
    tags: ['Transmissions', 'Sécurité des Communications', 'Camouflage'],
  },
  {
    id: 'tr35',
    question: 'Q35 : Citez les Champs d’application du camouflage.',
    answer:
      'Le camouflage se limite au :\n' +
      '- Traitement des informations dont le caractère **Secret** !!ne se maintient que quelques heures!! ;\n' +
      '- Traitement des informations dont le caractère d’**Urgence** !!n’autorise pas les délais demandés!! (du chiffrement).',
    tags: ['Transmissions', 'Sécurité des Communications', 'Camouflage'],
  },
  {
    id: 'tr36',
    question: 'Q36 : Quels sont les Procédés du camouflage.',
    answer:
      '- **Mots conventionnels** : camouflage rapide en substituant les expressions claires par des mots convenus ;\n' +
      '- **Grille Unique de Désignation de Points** (`GUDP`) : désignation rapide et camouflée de tout point de terrain qu’elle recouvre sur le document utilisé (carte, photo aérienne…) ;\n' +
      '- **Grille de camouflage** (`MAPLAY`) : permet le camouflage des **nombres** ;\n' +
      '- **Code SLIDEX** : camouflage manuel basé sur une **matrice de mots fixes** et utilisant des expressions.',
    tags: ['Transmissions', 'Sécurité des Communications', 'Camouflage'],
  },
  {
    id: 'tr37',
    question: 'Q37 : Définir le Chiffre.',
    answer:
      '!!Rendre Inintelligible!!, pour une certaine durée, à toute personne non habilitée à en connaître, des textes, paroles, images ou signaux de toute nature (non seulement à l’ennemi mais aussi à tout ami non directement intéressé).\n\n' +
      'Il existe **deux procédés de chiffrement** :\n' +
      '- **Chiffrement en ligne** : employant des machines et des boîtes de chiffrement ;\n' +
      '- **Chiffrement hors ligne** : procédés manuels.',
    tags: ['Transmissions', 'Sécurité des Communications', 'Chiffre'],
  },
  {
    id: 'tr38',
    question: 'Q38 : Quels sont les Facteurs déterminant le chiffre.',
    answer:
      'Les facteurs qui déterminent le chiffrement ou l’envoi en clair d’un message sont :\n' +
      '- **Degré du Secret** du message (!!Très Secret!!, !!Secret!!, **Secret Confidentiel**, **Diffusion Restreinte**, **Non Classé**) ;\n' +
      '- **Degré d’Approbation** des relations susceptibles d’être utilisées pour son acheminement.',
    tags: ['Transmissions', 'Sécurité des Communications', 'Chiffre'],
  },
  {
    id: 'tr39',
    question: 'Q39 : Quelles sont les Caractéristiques du chiffre.',
    answer:
      'Moyen mnémotechnique : ==CADéT==\n\n' +
      '- Utilise des moyens relativement **Complexes** mis en œuvre par des spécialistes (régulateur, chiffreur) ;\n' +
      '- Le chiffre n’est **Applicable** qu’aux messages ;\n' +
      '- **Délais** de `MEO` généralement !!longs!! ;\n' +
      '- Le chiffrement d’un texte doit être **Total** : !!laisser une partie est une faute contre la sécurité!!.',
    tags: ['Transmissions', 'Sécurité des Communications', 'Chiffre'],
  },
  {
    id: 'tr40',
    question: 'Q40 : Quelles sont les Conditions d’emploi du chiffre.',
    answer:
      'Moyen mnémotechnique : ==EAU-PMD==\n\n' +
      'Ne pas saturer les organismes de chiffrement. Les rédacteurs doivent donc :\n' +
      '- **Employer** des messages courts ;\n' +
      '- **Apprécier** la juste valeur du degré de secret des messages ;\n' +
      '- N’**Utiliser** la forme « message » que si nécessaire.\n\n' +
      'La protection du secret du chiffre résulte des mesures de sécurité concernant :\n' +
      '- Les **Personnes** appelées par leurs fonctions à accéder aux ateliers de chiffrement ;\n' +
      '- Les **Matériels** et documents du chiffre ;\n' +
      '- La **Diffusion** et la conservation des textes.',
    tags: ['Transmissions', 'Sécurité des Communications', 'Chiffre'],
  },
  {
    id: 'tr41',
    question: 'Q41 : Selon le critère de Discrétion, comment les moyens Trans peuvent-ils être classés.',
    answer:
      'On distingue des moyens :\n' +
      '- ++Discrets++ ;\n' +
      '- **Semi-discrets** ;\n' +
      '- !!Indiscrets!!.\n\n' +
      'La classification des moyens est donnée par le `COMTRANS` de l’unité et mentionnée dans l’**Ordre Complémentaire**. Elle est fonction de :\n' +
      '- La !!Proximité de l’ennemi!! ;\n' +
      '- La !!Présence des Commandos!! ;\n' +
      '- La **Portée des moyens** ;\n' +
      '- Le **Terrain** (gardé ou non) ;\n' +
      '- La **Structure des réseaux**.',
    tags: ['Transmissions', 'Sécurité des Communications', 'Discrétion'],
  },

  // ============================================================
  // B - SIC DES FAR (Q42 - Q47)
  // ============================================================
  {
    id: 'tr42',
    question: 'Q42 : Comment est Hiérarchisé le RIFAR. Quelle est l’Architecture du RIFAR.',
    answer:
      '- __Site Central__ : de l’`Insp Trans` où convergent les liens des sites régionaux. Constitué d’un **Centre de Supervision National** (`NOC`) et d’une **Plate-forme de ressources** pour le bon fonctionnement ;\n' +
      '- __Sites Régionaux__ : nœud de concentration des stations terminales des villes de la Région ;\n' +
      '- __Sites de Concentration__ : nœud regroupant des stations terminales d’une ville ou localité ;\n' +
      '- __Sites d’Extrémités__ : unité géographiquement éloignée, desservie directement à partir de son site de rattachement (site de concentration ou régional).',
    tags: ['Transmissions', 'SIC des FAR', 'RIFAR'],
  },
  {
    id: 'tr43',
    question: 'Q43 : Quels sont les Services offerts par le RIFAR.',
    answer:
      '- **Voix** : établissement des communications pour la majorité des unités des `FAR` ;\n' +
      '- **Messagerie Electronique** : échange des messages officiels entre les unités des `FAR` ;\n' +
      '- **Vidéo Conférence** : transmettre des réunions à distance ;\n' +
      '- **Applications** : toute sorte d’applications informatiques des Organes des `FAR`.',
    tags: ['Transmissions', 'SIC des FAR', 'RIFAR'],
  },
  {
    id: 'tr44',
    question: 'Q44 : Quel est le But d’un SSE.',
    answer:
      'Assurer une ++Etanchéité optimale des frontières++ par la **remontée automatique des détections** vers le `C2`.\n' +
      'Le but est de permettre aux entités opérationnelles de disposer d’outils d’aide à la conduite des opérations contre :\n' +
      '- La !!contrebande!! ;\n' +
      '- L’!!immigration clandestine!! ;\n' +
      '- Les !!trafics illicites!! ;\n' +
      '- Le !!terrorisme!!.',
    tags: ['Transmissions', 'SIC des FAR', 'SSE'],
  },
  {
    id: 'tr45',
    question: 'Q45 : Donner l’Architecture du SSE.',
    answer:
      'Le **Centre de Commandement et de Contrôle** (`C2`) constitue la pièce maîtresse du `SSE` qui comporte !!04 niveaux!! :\n' +
      '1. __C2 Secteur__ ;\n' +
      '2. __C2 Sous-Secteur__ ;\n' +
      '3. __Points de concentration__ ;\n' +
      '4. __Sites Senseurs__ déployés le long de la bande frontalière.\n\n' +
      'L’interconnexion entre ces niveaux s’effectue principalement par les **relais FH**.\n' +
      'Les infrastructures de base nécessaires se composent de **pylônes**, d’**abris** pour héberger les équipements et de **moyens de production d’énergie**.',
    tags: ['Transmissions', 'SIC des FAR', 'SSE'],
  },
  {
    id: 'tr46',
    question: 'Q46 : Quels sont les Types de Senseurs mis en œuvre dans le SSE.',
    answer:
      '- **Radar de surveillance de terre** : pour détecter et classifier les cibles mobiles à une distance de !!40 km!! ;\n' +
      '- **Senseurs optroniques** : à base de caméras de jour jumelées avec des caméras `IR` pour l’identification et la reconnaissance des objectifs à une distance de !!8 à 20 km!! ;\n' +
      '- **Détecteurs sismiques** (`PIDS`) : enfouis au sol dans les zones non couvertes par les senseurs suscités.',
    tags: ['Transmissions', 'SIC des FAR', 'SSE'],
  },
  {
    id: 'tr47',
    question: 'Q47 : Décrire brièvement le Processus de Traitement des Alertes dans le SSE.',
    answer:
      '- **Phase de Surveillance** : détection et classification de l’alerte par le __radar__, ensuite reconnaissance et identification de l’objectif par les __caméras__ ;\n' +
      '- **Phase d’Intervention** : activation du ++module d’intervention le plus proche++ de l’objectif et suivi de l’opération en **temps réel** ;\n' +
      '- **Phase d’Interception** : le module intercepte l’objectif et donne un `C/R` d’interception tout en prenant les mesures qui s’imposent.',
    tags: ['Transmissions', 'SIC des FAR', 'SSE'],
  },

  // ============================================================
  // C - CYBERSÉCURITÉ (Q48 - Q52)
  // ============================================================
  {
    id: 'tr48',
    question: 'Q48 : Définir la Cybersécurité.',
    answer:
      'Moyen mnémotechnique : ==PA-RAIOFR==\n\n' +
      'La Cybersécurité (ou Sécurité des Systèmes d’Information) consiste à **Protéger** les ordinateurs, les serveurs, les appareils mobiles, les systèmes électroniques, les réseaux et les données contre les !!Attaques malveillantes!!.\n\n' +
      'Elle peut être divisée en plusieurs catégories :\n' +
      '- **Sécurité Réseaux** ;\n' +
      '- **Sécurité des Applications** ;\n' +
      '- **Sécurité des Informations** ;\n' +
      '- **Sécurité Opérationnelle** ;\n' +
      '- **Formation des utilisateurs** sur les bonnes pratiques ;\n' +
      '- **Reprise après sinistre** et continuité des opérations.',
    tags: ['Transmissions', 'Cybersécurité', 'Définition'],
  },
  {
    id: 'tr49',
    question: 'Q49 : Quels sont les Types des cybermenaces.',
    answer:
      '- !!Cybercriminalité!! : comprend des acteurs isolés ou groupes, pour des **gains financiers** ou pour causer des **perturbations** ;\n' +
      '- !!Cyberattaques!! : impliquent souvent la **collecte d’informations** pour des raisons **politiques** ;\n' +
      '- !!Cyberterrorisme!! : vise à **saper les systèmes électroniques** pour entraîner la **peur**.',
    tags: ['Transmissions', 'Cybersécurité', 'Menaces'],
  },
  {
    id: 'tr50',
    question: 'Q50 : Définir un Malware et donner des exemples de programmes malveillants.',
    answer:
      'Moyen mnémotechnique : ==3AVIS-CRAB==\n\n' +
      'Logiciel créé par un !!cybercriminel!! ou un !!hacker!! pour perturber ou endommager l’ordinateur d’un utilisateur.\n\n' +
      'Exemples de malwares :\n' +
      '- !!Attaque par phishing!! ;\n' +
      '- !!Attaque de l’homme du milieu!! ;\n' +
      '- !!Attaque par déni de service!! ;\n' +
      '- !!Virus!! ;\n' +
      '- !!Injection SQL!! ;\n' +
      '- !!Spyware!! ;\n' +
      '- !!Cheval de Troie!! ;\n' +
      '- !!Ransomware!! ;\n' +
      '- !!Adware!! ;\n' +
      '- !!Botnets!!.',
    tags: ['Transmissions', 'Cybersécurité', 'Malware'],
  },
  {
    id: 'tr51',
    question: 'Q51 : Quelles sont les Mesures qui s’appliquent pour protéger les utilisateurs et les systèmes.',
    answer:
      '- **Protocoles cryptographiques** : utilisés pour ++chiffrer les emails et les fichiers sensibles++, afin de protéger les informations transmises et se prémunir contre la perte ou le vol ;\n' +
      '- **Logiciels de sécurité** : ++analysent les ordinateurs++ à la recherche de codes malveillants, les **mettent en quarantaine**, puis les **suppriment** de la machine.',
    tags: ['Transmissions', 'Cybersécurité', 'Protection'],
  },
  {
    id: 'tr52',
    question: 'Q52 : Citez des conseils et Bonnes pratiques contre les cyberattaques.',
    answer:
      '- ++Mise à jour++ des **logiciels** et des **systèmes d’exploitation** ;\n' +
      '- ++Utilisation++ des **antivirus** ;\n' +
      '- ++Utilisation++ des **mots de passe forts** ;\n' +
      '- !!Ne pas ouvrir!! les pièces jointes d’emails provenant d’inconnus ;\n' +
      '- !!Ne pas cliquer!! sur les liens provenant d’utilisateurs ou de sites inconnus dans les emails ;\n' +
      '- !!Éviter!! les réseaux wifi non sécurisés.',
    tags: ['Transmissions', 'Cybersécurité', 'Bonnes Pratiques'],
  },
];

fs.writeFileSync('scripts/transmissions_cards_clean.json', JSON.stringify(cards, null, 2), 'utf8');
console.log(`✅ Généré avec succès scripts/transmissions_cards_clean.json (${cards.length} cartes).`);

