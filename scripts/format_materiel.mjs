import fs from 'fs';

const cards = [
  {
    id: 'mat1',
    question: 'Q1 : Donner un aperçu sur le 4e Bureau.',
    answer:
      'Le __4° Bureau__ de l’`EMG` des `FAR`, via les établissements et unités spécialisées du `SDM` qu’il supervise, assure le ++soutien logistique++ des **Forces Terrestres** pour le **ravitaillement** et le **maintien en condition** (`MEC`).',
    tags: ['Matériel', 'Organisation', '4°B'],
  },
  {
    id: 'mat2',
    question: 'Q2 : Quelle est la mission du SDM ?',
    answer:
      'Assurer !!en tout temps, en tous lieux!! et au profit de **toutes les formations** des `FAR`, la **Dotation**, la **Gestion** et la **Mise à disposition** des **matériels**, des **carburants** et des **munitions** nécessaires pour leurs activités.',
    tags: ['Matériel', 'Missions', 'SDM'],
  },
  {
    id: 'mat3',
    question: 'Q3 : Quelles sont les attributions du SDM ? ==ARM GCFC==',
    answer:
      'Moyen mnémotechnique : ==ARM GCFC==\n\n' +
      '- **Approvisionnement** et équipement des unités des `FAR` en matériels ;\n' +
      '- **Ravitaillement** des unités des `FAR` en **munitions** et **carburants** ;\n' +
      '- **Maintien en condition** (`MEC`) des matériels ;\n' +
      '- **Gestion** des matériels depuis l’acquisition jusqu’à la !!sortie des comptes!! des `FAR` ;\n' +
      '- **Contrôle et inspection** des matériels, munitions et carburants ;\n' +
      '- **Formation** du personnel technicien du Service, des autres unités des `FAR` et des Armées étrangères ;\n' +
      '- **Contribution** aux ++opérations de secours et d’assistance++ aux populations conformément au cadre établi.',
    tags: ['Matériel', 'Attributions', 'SDM'],
  },
  {
    id: 'mat4',
    question: 'Q4 : Quelle est l’organisation du SDM ? ==DE(SF.CI)==',
    answer:
      'Moyen mnémotechnique : ==DE(SF.CI)==\n\n' +
      '• __Niveau Central__ :\n' +
      '- **Organe de Direction** : `4°B`/`EMG`/`FAR`\n\n' +
      '• __Niveau Régional__ :\n' +
      '- **Organes d’Exécution** : __Unités du Service du Matériel__\n' +
      '  • **Organes de Soutien** : `G.APPRO`, `MEC` (++Soutien Direct++ et **Différé**), `RAV` (Mun ; Carb) ;\n' +
      '  • **Organes de Formation** ;\n' +
      '  • **Organes de Contrôle et d’Inspection Technique**.',
    tags: ['Matériel', 'Organisation', 'SDM'],
  },
  {
    id: 'mat5',
    question: 'Q5 : Quelle est la définition de l’organe de direction 4°B de l’EMG des FAR ?',
    answer:
      'Organe de **conception**, de **planification** et de **conduite**, le `4°B` de l’`EMG` des `FAR` est la structure chargée de l’étude et la résolution des **problèmes logistiques**.\n\n' +
      'Les directives et les mesures qu’il prend sont destinées à des **organes d’exécution** qui constituent le __Service Du Matériel__ (`SDM`) et qui disposent de moyens spécifiques pour activer les chaînes logistiques `RAV` et `MEC`.',
    tags: ['Matériel', 'Organisation', '4°B'],
  },
  {
    id: 'mat6',
    question: 'Q6 : Quelle est la mission du 4°B ?',
    answer:
      'Le `4°B` a pour mission générale :\n' +
      '- **Équipement** des unités en matériels ressortissant au Service du Matériel ;\n' +
      '- ++Soutien logistique++ dans le **Ravitaillement** en carburants et munitions, ainsi que le **maintien en condition** (`MEC`).',
    tags: ['Matériel', 'Missions', '4°B'],
  },
  {
    id: 'mat7',
    question: 'Q7 : Quels sont les organes d’exécution du SDM ? ==SSG EC==',
    answer:
      'Moyen mnémotechnique : ==SSG EC==\n\n' +
      '• __Organes de Soutien__ :\n' +
      '  • ++Soutien Direct++ :\n' +
      '    - **Bataillon de Soutien des Matériels** (`BSMAT`) : chargé d’assurer le ++soutien direct++ des matériels ressortissant au `SDM`.\n' +
      '  • **Soutien Différé** :\n' +
      '    - **Établissement de Soutien des Matériels** (`ESMAT`) : soutien différé (programmé ou central) des matériels **Auto-Chars** (véhicules à roues, engins blindés, outillage) aux !!4e et 5e échelons!! ;\n' +
      '    - **Établissement de Traitement d’Armements et de Munitions** (`ETAM`) : maintenance !!4e et 5e échelons!! de l’armement et du matériel optronique, et traitement des munitions.\n' +
      '  • **Gestion, Approvisionnement et Ravitaillement** :\n' +
      '    - **Établissement Central de Gestion et de Stockage des Matériels** (`ECGSM`) : gestion centralisée des matériels de dotation ;\n' +
      '    - **Établissement Central des Approvisionnements** (`ECA`) : approvisionnement en pièces de rechanges et matières consommables pour le `MEC` ;\n' +
      '    - **Établissement Régional de Gestion et d’Approvisionnement des Matériels** (`ERGAM`) : gestion et stockage des matériels complets dans sa zone de compétence ;\n' +
      '    - **Bataillon de Soutien Munitionnaire** (`BSMUN`) : agit selon les directives du `4°B` via les actions décentralisées des **Dépôts de Munitions** rattachés ;\n' +
      '    - **Centre de Ravitaillement en Carburants** (`CNRC` / `CRRC`) : assure aux `FAR` une large ++autonomie en soutien pétrolier++ (considérations sécuritaires et économiques).\n\n' +
      '• __Organes de Formation__ :\n' +
      '- **École Royale du Matériel** (`ERM`) : implantée à Ben Slimane, créée en !!2009!! par fusion du `CFTSM` et du `CRFM` ;\n' +
      '- **Cours Supérieur de Logistique** (`CSL`) : développe la fonction logistique via :\n' +
      '  • Développement des techniques de planification et conduite de la manœuvre logistique ;\n' +
      '  • Maîtrise des mécanismes et procédures logistiques spécifiques aux `FAR` ;\n' +
      '  • Initiation aux domaines transverses impliquant le logisticien.\n\n' +
      '• __Organes de Contrôle et d’Inspection Technique__ :\n' +
      'L’**Inspection Technique du Service du Matériel** (`ITSM`) contrôle les matériels en dotation dans les `FAR` via deux organes :\n' +
      '- **1ère ITSM** (rattachée au `4e ESMAT` sur le plan administratif) ;\n' +
      '- **2e ITSM** (rattachée à l’`ERGAM` sur le plan administratif).',
    tags: ['Matériel', 'Organisation', 'Organes d’exécution'],
  },
  {
    id: 'mat8',
    question: 'Q8 : Comment sont classés les matériels ressortissants au SDM ? ==NPM==',
    answer:
      'Moyen mnémotechnique : ==NPM==\n\n' +
      'L’action du `SDM` s’étend à tous les matériels dont la gestion et la maintenance sont assurées par le `4°B` de l’`EMG` des `FAR`. Ces matériels sont classés selon :\n' +
      '- **Nature** ;\n' +
      '- **Position administrative** ;\n' +
      '- **Mode de suivi**.',
    tags: ['Matériel', 'Classification'],
  },
  {
    id: 'mat9',
    question: 'Q9 : Donnez la classification des matériels selon la nature ? ==MAM==',
    answer:
      'Moyen mnémotechnique : ==MAM==\n\n' +
      '- **Munitions** et **Artifices** ;\n' +
      '- **Matériels** : Auto-chars ; d’Armement et d’Optronique ; Essences ; et Matériels Spécifiques.',
    tags: ['Matériel', 'Classification'],
  },
  {
    id: 'mat10',
    question: 'Q10 : Quels sont les matériels du SDM selon la position administrative ? ==2A SHS==',
    answer:
      'Moyen mnémotechnique : ==2A SHS==\n\n' +
      '- **En Approvisionnement** : matériel en bon état et conservé dans des magasins, ++prêt à être distribué++ ;\n' +
      '- **En Attente provisoire** : matériel en cours de réparation, de vérification ou de reconstruction ;\n' +
      '- **En Service** : matériels affectés et gérés par l’unité de rattachement du `SDM` ;\n' +
      '- **Hors Service** : matériel !!inapte définitivement à l’emploi!! et en attente de !!réforme!!.',
    tags: ['Matériel', 'Classification'],
  },
  {
    id: 'mat11',
    question: 'Q11 : Donnez la classification des matériels selon le mode de suivi ? ==CNC==',
    answer:
      'Moyen mnémotechnique : ==CNC==\n\n' +
      '- **Matériel Consommable** : matériels qui, après distribution aux utilisateurs, !!cessent de figurer!! dans la comptabilité des matériels ;\n' +
      '- **Matériel Non Consommable** : tout matériel de dotation affecté par le `4°B` de l’`EMG` des `FAR`, qui doit **figurer sur les comptes** de l’unité jusqu’à sa !!sortie des comptes!! par la même autorité.',
    tags: ['Matériel', 'Classification'],
  },
  {
    id: 'mat12',
    question: 'Q12 : Quel est le cadre d’emploi du SDM ? ==THO. S SSB==',
    answer:
      'Moyen mnémotechnique : ==THO. S SSB==\n\n' +
      'En temps de crise, le `4°B` participe à la **logistique opérationnelle** en armant :\n\n' +
      '• __Au niveau du Théâtre d’Opérations__ :\n' +
      '- **Structures de commandement** (`B4` du théâtre) par : ==ACAM==\n' +
      '  • (01) section **Auto-Chars** ;\n' +
      '  • (01) section **Carburant** ;\n' +
      '  • (01) section **Armement-Optique** ;\n' +
      '  • (01) section **Munitions**.\n' +
      '- **Structures de soutien de théâtre**, regroupées au sein du __Groupement Logistique__, chargées de :\n' +
      '  • Réparation !!4° et 5° échelons!! ;\n' +
      '  • Gestion d’un stock de matériels complets, de munitions et de carburants ;\n' +
      '  • Distribution des rechanges, de munitions ou de carburant.\n\n' +
      '• __Au niveau des Secteurs de Défense__ :\n' +
      '- Structures d’exécution du niveau **tactico-opératif** : les `S/GL` (`BSMAT` et Dépôts de munitions et de carburants).\n\n' +
      '• __Au niveau des Sous-Secteurs de Défense et de la Brigade__ :\n' +
      '- Structures d’exécution du niveau **tactique** : les `CMR` ou `SMR` et Dépôts Avancés Carburants et Munitions.',
    tags: ['Matériel', 'Cadre d’emploi', 'SDM'],
  },
  {
    id: 'mat13',
    question: 'Q13 : Quelles sont les fonctions logistiques assurées par le 4°B ?',
    answer:
      '- **Soutien Maintien En Condition** (`MEC`) ;\n' +
      '- **Soutien Munitions** ;\n' +
      '- **Soutien Pétrolier**.',
    tags: ['Matériel', 'Fonctions logistiques', '4°B'],
  },
  {
    id: 'mat14',
    question: 'Q14 : En quoi consiste la fonction soutien MEC ?',
    answer:
      'Ensemble des **interventions techniques** visant à ++conserver ou replacer un matériel++ dans un état lui permettant d’accomplir le service pour lequel il a été conçu, et éventuellement **améliorer ou modifier** ses capacités opérationnelles.',
    tags: ['Matériel', 'Soutien MEC'],
  },
  {
    id: 'mat15',
    question: 'Q15 : Quels sont les principes du Soutien MEC ? ==MUC==',
    answer:
      'Moyen mnémotechnique : ==MUC==\n\n' +
      '- **Modularité** : les unités opérationnelles du `SDM` s’adaptent aux changements de mission en adjoignant ou en prélevant un sous-ensemble ;\n' +
      '- **Unicité de la chaîne** : les moyens de maintenance sont conçus en modules sécables et répartis le long de la chaîne ;\n' +
      '- **Complémentarité des niveaux** : les moyens de maintenance opérationnelle sont répartis en niveaux complémentaires.',
    tags: ['Matériel', 'Soutien MEC', 'Principes'],
  },
  {
    id: 'mat16',
    question: 'Q16 : Dans le cadre de la complémentarité, quels sont les types de maintenance qui forment le Soutien Matériel MEC ? ==M(CPTH)==',
    answer:
      'Moyen mnémotechnique : ==M(CPTH)==\n\n' +
      '- **Maintenance de Contact** : se réalise au sein des formations toutes Armes (!!< 04 h 00!!) ;\n' +
      '- **Maintenance de Proximité** : s’effectue à l’échelon de la `G.U` / Brigade (!!< 12 h 00!!) ;\n' +
      '- **Maintenance de Théâtre** : effectuée par des structures de soutien de théâtre regroupées au sein du __Groupement Logistique__ (!!< 12 h 00!!).',
    tags: ['Matériel', 'Soutien MEC', 'Complémentarité'],
  },
  {
    id: 'mat17',
    question: 'Q17 : Quels sont les échelons du MEC ?',
    answer:
      'Les opérations de `MEC` sont classées en !!cinq échelons techniques!! numérotés de **1 à 5**, exécutés à des niveaux différents :\n\n' +
      '- !!1er échelon!! : opérations effectuées par les personnels chargés directement de la **mise en œuvre** des matériels (conducteurs, équipages…) ;\n' +
      '- !!2e échelon!! : opérations effectuées dans les **ateliers du corps** ou des unités élémentaires par des personnels instruits à cet effet (outillage et rechanges appropriés) ;\n' +
      '- !!3e échelon!! : opérations effectuées par l’unité de ++soutien direct++ (`BSMAT`) ;\n' +
      '- !!4e échelon!! : opérations permettant de replacer le matériel à un degré d’**aptitude à faire campagne** satisfaisant ;\n' +
      '- !!5e échelon!! : opérations visant à **restituer au matériel** (complet ou ensemble) un ++potentiel maximal++ et des performances comparables au neuf.',
    tags: ['Matériel', 'Soutien MEC', 'Échelons'],
  },
  {
    id: 'mat18',
    question: 'Q18 : Quelle est l’organisation et le fonctionnement du soutien MEC ? ==PCR SCAM C==',
    answer:
      'Moyen mnémotechnique : ==PCR SCAM C==\n\n' +
      '- **Processus du MEC** : gestion des réparations du matériel depuis la !!défaillance!! jusqu’à la restitution ;\n' +
      '- **Capacité des unités** : réparations du !!2e échelon!! assurées par l’unité toutes armes ;\n' +
      '- **Responsable technique** : suit les interventions, commande les pièces et gère la comptabilité des travaux ;\n' +
      '- **Soutien additionnel** : la formation de soutien intervient si l’unité ne peut pas réparer ;\n' +
      '- **Coordination** : les équipes de soutien ajustent les interventions selon les besoins opérationnels ;\n' +
      '- **Adaptation** : maintenance adaptée aux objectifs, moyens et contraintes opérationnelles ;\n' +
      '- **Moyens de soutien** : spécialistes, équipements, procédures et pièces de rechange ;\n' +
      '- **Contrôle de qualité** : supervisé par le responsable maintenance et le __Chef interarmes__.',
    tags: ['Matériel', 'Soutien MEC', 'Organisation'],
  },
  {
    id: 'mat19',
    question: 'Q19 : En quoi consiste la fonction soutien munition ?',
    answer:
      'Mettre à la disposition des unités des `FAR` les **munitions** nécessaires à l’exécution de leurs missions et à leur préparation opérationnelle.\n\n' +
      'Elle doit, de plus, ++conserver en bon état d’utilisation++ ces munitions et, le cas échéant, assurer leur !!retrait du service!!.',
    tags: ['Matériel', 'Soutien Munitions'],
  },
  {
    id: 'mat20',
    question: 'Q20 : Quels sont les principes directeurs du soutien munition ? ==PAS GMC==',
    answer:
      'Moyen mnémotechnique : ==PAS GMC==\n\n' +
      '- **Planification intégrée** : coordination étroite entre les planificateurs opérationnels et logistiques ;\n' +
      '- **Approvisionnement anticipé** : planification basée sur des scénarios opérationnels potentiels et des exercices d’entraînement ;\n' +
      '- **Sûreté et sécurité** : la ++sûreté++ inclut la protection contre le !!vol!! et l’!!accès non autorisé!! ; la ++sécurité++ vise à protéger le personnel, les matériels et les installations pyrotechniques ;\n' +
      '- **Gestion des stocks** : alignement des stocks selon le besoin et maintien de la visibilité sur leurs niveaux ;\n' +
      '- **Maintenance préventive** : ++préservation du potentiel++ et maintien en bon état ;\n' +
      '- **Coopération interarmées** : coordination étroite avec plusieurs intervenants, notamment l’`ATL`, le **Génie** et les `FRA`.',
    tags: ['Matériel', 'Soutien Munitions', 'Principes'],
  },
  {
    id: 'mat21',
    question: 'Q21 : Quelles sont les missions à Finalité Opérationnelle dans le cadre de la fonction soutien munition ? ==ASMDE==',
    answer:
      'Moyen mnémotechnique : ==ASMDE==\n\n' +
      '- **Approvisionnement** : acquérir les munitions pour répondre aux besoins des forces ;\n' +
      '- **Stockage** : conservation ++sécurisée et contrôlée++ des munitions ;\n' +
      '- **Maintenance** : préserver la qualité et l’efficacité du stock de munitions au fil du temps ;\n' +
      '- **Délivrance** : livrer, sur ordre, les munitions au profit des dépôts de stockage et des unités des `FAR` ;\n' +
      '- **Élimination** : du !!risque lié aux munitions impropres à l’emploi!!.',
    tags: ['Matériel', 'Soutien Munitions', 'Missions'],
  },
  {
    id: 'mat22',
    question: 'Q22 : Quelles sont les missions Techniques Permanentes dans le cadre de la fonction soutien munition ?',
    answer:
      'Le service assure la ++sécurité++, le **contrôle**, la **gestion** et la !!destruction!! des munitions et autres articles pyrotechniques.',
    tags: ['Matériel', 'Soutien Munitions', 'Missions'],
  },
  {
    id: 'mat23',
    question: 'Q23 : En quoi consiste la fonction soutien pétrolier ?',
    answer:
      'Répondre en permanence aux besoins des unités des `FAR` en matière de **carburants** et autres **produits pétroliers**, en **quantité et qualité** voulues, !!en tout temps et en tous lieux!!.',
    tags: ['Matériel', 'Soutien Pétrolier'],
  },
  {
    id: 'mat24',
    question: 'Q24 : Quels sont les principes directeurs du soutien pétrolier ? ==CAME==',
    answer:
      'Moyen mnémotechnique : ==CAME==\n\n' +
      '- **Continuité** de l’action depuis le niveau __stratégique__ jusqu’au niveau __tactique__ ;\n' +
      '- **Anticipation**, par la constitution de stocks adaptés ;\n' +
      '- **Modularité et Adaptation** du soutien, en fonction des élongations et des capacités de transport et de stockage ;\n' +
      '- **Efficience** du soutien, dans la mesure où la ressource est !!rare et onéreuse!!.',
    tags: ['Matériel', 'Soutien Pétrolier', 'Principes'],
  },
  {
    id: 'mat25',
    question: 'Q25 : Quelle est l’organisation du soutien pétrolier en opération ?',
    answer:
      'Le ravitaillement en carburants et ingrédients est assuré à partir de :\n' +
      '- **Dépôts opérationnels** : intermédiaires ou avancés, d’une capacité de !!400 à 2000 m³!! ;\n' +
      '- **Soutes de Garnison** : capacité moyenne de !!120 m³!! ;\n' +
      '- **Soutes à carburants** des unités disposant d’une **Réserve du Commandement** (`RC`) ;\n' +
      '- **Moyens de renforcement** :\n' +
      '  • **Bacs souples**, entreposés au niveau des unités du `SDM` ;\n' +
      '  • **Moyens des sociétés prestataires**.',
    tags: ['Matériel', 'Soutien Pétrolier', 'Organisation'],
  },
  {
    id: 'mat26',
    question: 'Q26 : Quel est le fonctionnement du soutien pétrolier en opération ?',
    answer:
      '- Les unités ont une **dotation de sécurité** pour tenir !!03 jours de combat!! sans ravitaillement ;\n' +
      '- Les **recomplètements** proviennent des réserves du commandement ou de **bacs souples** attribués aux grandes unités ;\n' +
      '- Les **unités engagées** sont ravitaillées par des moyens logistiques depuis des dépôts intermédiaires ou avancés ;\n' +
      '- Les **installations pétrolières** peuvent être directement approvisionnées par les dépôts des fournisseurs ;\n' +
      '- Les **besoins en carburant** sont communiqués au commandement pour organiser les approvisionnements ;\n' +
      '- La **maintenance des installations pétrolières** est assurée par des équipes de soutien spécialisées.',
    tags: ['Matériel', 'Soutien Pétrolier', 'Fonctionnement'],
  },
  {
    id: 'mat27',
    question: 'Q27 : Quels sont les modes opératoires du Soutien Matériel en opération ? ==DCM==',
    answer:
      'Moyen mnémotechnique : ==DCM==\n\n' +
      '- **Décentralisé** : permet à une unité de niveau __Brigade__ de posséder son propre soutien adapté ou intégré en cas d’!!isolement pendant le combat!! ;\n' +
      '- **Centralisé** : une unité du Matériel (`BSMAT`) assure la maintenance de l’ensemble des forces dans un __Secteur de défense__ ;\n' +
      '- **Mixte** : les deux modes précédents peuvent se combiner :\n' +
      '  • Par **phases de l’opération** ;\n' +
      '  • Par **sous-fonction de maintenance**.',
    tags: ['Matériel', 'Opérations', 'Modes opératoires'],
  },
  {
    id: 'mat28',
    question: 'Q28 : Quels sont les modes d’action du Soutien Matériel MEC en opération ? ==S (2DIZA)==',
    answer:
      'Moyen mnémotechnique : ==S (2DIZA)==\n\n' +
      '- ++Soutien Direct++ : opérations de `MEC` de !!3e échelon!! assurées par les `BSMAT` au profit des formations suivant un plan de rattachement ;\n' +
      '- **Soutien Différé** : opérations de `MEC` de !!4e et 5e échelons!! assurées par les `ESMAT`, l’`ETAM` et l’industrie privée, suivant une planification annuelle du `4°B` ;\n' +
      '- **Soutien Intégré** : opérations de `MEC` des matériels complexes de certaines formations niveau Brigade assurées par la `SMR` (unité élémentaire non administrative intégrée à la formation soutenue) ;\n' +
      '- **Soutien Zonal** : relevant au minimum du niveau __Compagnie__, au profit des formations stationnées ou en transit dans une zone définie, assuré par une unité du `SDM` ;\n' +
      '- **Soutien Adapté** : ++soutien direct++ assuré généralement par une `SMR` travaillant exclusivement pour une formation pendant une période déterminée.',
    tags: ['Matériel', 'Opérations', 'Modes d’action'],
  },
  {
    id: 'mat29',
    question: 'Q29 : Quels sont les besoins du soutien des MAT en opération ? ==P (DI.PE.RA.D)==',
    answer:
      'Moyen mnémotechnique : ==P (DI.PE.RA.D)==\n\n' +
      '- **Phase de Déploiement Initial** : amélioration de la préparation opérationnelle tout en assurant des missions de ++sûreté et de soutien++ ;\n' +
      '- **Phase de Préparation et d’Engagement** : amener la `DTI` (Disponibilité Technique Immédiate) des unités combattantes à !!plus de 95 %!!, selon un plan de rattachement et des **priorités strictes** du soutien Matériel ;\n' +
      '- **Phase de Réorganisation en fin d’Action** : restauration de la disponibilité technique opérationnelle de la force dans des délais fixés par le commandement ;\n' +
      '- **Phase de Désengagement** : soutien essentiellement **zonal** ; les `CMR` sont employées groupées pour la mise en condition des unités et le tri des rechanges et matériels complets avant élimination ou conditionnement.',
    tags: ['Matériel', 'Opérations', 'Phases'],
  },
  {
    id: 'mat30',
    question: 'Q30 : Quelles sont les caractéristiques des unités opérationnelles du SDM ? ==2MFP==',
    answer:
      'Moyen mnémotechnique : ==2MFP==\n\n' +
      '- ++Mobilité++ : suivre le gros des formations soutenues ;\n' +
      '- ++Maniabilité++ : s’engagent et décrochent rapidement ;\n' +
      '- ++Flexibilité++ : s’articulent en éléments adaptés aux formations soutenues ;\n' +
      '- ++Polyvalence++ : aptes à réparer les matériels de diverses technicités.',
    tags: ['Matériel', 'Unités opérationnelles', 'Caractéristiques'],
  },
  {
    id: 'mat31',
    question: 'Q31 : Quelles sont les unités opérationnelles du SDM ? (unités de manœuvre du soutien direct) ==BCSC==',
    answer:
      'Moyen mnémotechnique : ==BCSC==\n\n' +
      '- `BSMAT` : entité ++autonome++ de maintenance à vocation multi-technique pour soutenir un __Secteur de Défense__. Il est à base de !!deux CMR!! ;\n' +
      '- `CMR` : unité de manœuvre du soutien matériel. Plus petite unité du matériel possédant la capacité de ++soutien autonome dans la durée++ au profit d’une `G.U`. Elle est à base de !!deux SMR!! ;\n' +
      '- `SMR` : unité d’emploi du soutien matériel direct ;\n' +
      '- `CSA` *(Document 2025)* : assure le soutien des `CMR` et centralise l’action du `BSMAT`.',
    tags: ['Matériel', 'Unités opérationnelles', 'BSMAT', 'CMR', 'SMR'],
  },
  {
    id: 'mat32',
    question: 'Q32 : Comment est organisé le BSMAT ? ==P4C==',
    answer:
      'Moyen mnémotechnique : ==P4C==\n\n' +
      'Un `BSMAT` est organisé pour assurer son propre soutien et s’inscrire dans la durée *(Document 2025)*. Il comporte :\n' +
      '- **(01)** `PC` de bataillon afin de s’adapter au mieux à la situation tactique ;\n' +
      '- **(01)** `CCS` ;\n' +
      '- **(01)** `CSA` ;\n' +
      '- **(02)** `CMR`.',
    tags: ['Matériel', 'Unités opérationnelles', 'BSMAT'],
  },
  {
    id: 'mat33',
    question: 'Q33 : En quoi consiste la mission de la CMR ? ==MR SERG==',
    answer:
      'Moyen mnémotechnique : ==MR SERG==\n\n' +
      '++Soutien direct++ niveau !!3e échelon!! qui concerne les matériels **auto-chars** et l’**armement** au profit de certaines unités des Armes et Services.\n\n' +
      'Elle est chargée également de la **gestion d’un point de récupération**.',
    tags: ['Matériel', 'Unités opérationnelles', 'CMR'],
  },
  {
    id: 'mat34',
    question: 'Q34 : Comment est organisée la CMR ?',
    answer:
      '- **(01)** __Section de Commandement__ (`S.C`) ;\n' +
      '- **(01)** __Section Approvisionnement__ (`SGAP`) ;\n' +
      '- **(01)** __Sections Mobiles de Réparation__ (`SMR`).',
    tags: ['Matériel', 'Unités opérationnelles', 'CMR'],
  },
  {
    id: 'mat35',
    question: 'Q35 : Quelles sont les possibilités de la CMR ? ==STMN R2P==',
    answer:
      'Moyen mnémotechnique : ==STMN R2P==\n\n' +
      '- **Soutenir** des formations au moins de niveau __Brigade__, à condition que l’approvisionnement en rechanges et matériels complets soit assuré ;\n' +
      '- **Temps** de déploiement ou de repliement : !!01 à 02 heures!! ;\n' +
      '- **Moyens** permettant d’évacuer au maximum !!01 ou 02 blindés par jour!! ;\n' +
      '- **Nombre** de matériels à réparer : dépend de la diversité des opérations et des conditions du combat ;\n' +
      '- **Récupérer** des matériels abandonnés sur le champ de bataille *(exceptionnellement)* ;\n' +
      '- **Participer** à l’équipement de certains itinéraires ;\n' +
      '- **Participer** à une colonne de secours.',
    tags: ['Matériel', 'Unités opérationnelles', 'CMR'],
  },
  {
    id: 'mat36',
    question: 'Q36 : Quel est le cadre d’emploi de la SMR ?',
    answer:
      'La `SMR` est l’**entité élémentaire de maintenance** employée sur un théâtre d’opérations :\n' +
      '- Soit dans une zone, à proximité immédiate de sa compagnie ou légèrement éloignée ;\n' +
      '- Soit déployée au sein de la __Base Logistique de la Brigade__ qu’elle soutient ;\n' +
      '- Assure la **récupération des matériels endommagés** et leur **remise en état**.',
    tags: ['Matériel', 'Unités opérationnelles', 'SMR'],
  },
  {
    id: 'mat37',
    question: 'Q37 : Quelles sont les capacités de soutien de la SMR ? ==PPDR==',
    answer:
      'Moyen mnémotechnique : ==PPDR==\n\n' +
      'La `SMR` est dimensionnée pour assurer les charges de soutien d’une __Brigade__. Elle peut effectuer de !!7 à 15 réparations par jour!! ; ce nombre varie selon :\n' +
      '- **Profondeur** des opérations concernées ;\n' +
      '- **Priorités** techniques et tactiques ;\n' +
      '- **Disponibilité** des rechanges ;\n' +
      '- **Régime de travail** appliqué.',
    tags: ['Matériel', 'Unités opérationnelles', 'SMR'],
  },
  {
    id: 'mat38',
    question: 'Q38 : Comment se fait l’exécution du Soutien de la SMR ? ==RCE==',
    answer:
      'Moyen mnémotechnique : ==RCE==\n\n' +
      'L’exécution du soutien résulte d’un compromis entre :\n' +
      '- **Rapidité d’intervention** nécessaire sur les matériels indisponibles ;\n' +
      '- **Capacités de maintenance** disponibles à ce moment ;\n' +
      '- **Exigences opérationnelles**.',
    tags: ['Matériel', 'Unités opérationnelles', 'SMR'],
  },
  {
    id: 'mat39',
    question: 'Q39 : Comment les conditions d’exécution du soutien de la SMR sont-elles définies ? ==DOO==',
    answer:
      'Moyen mnémotechnique : ==DOO==\n\n' +
      'Les conditions d’exécution du soutien sont définies dans l’**ordre d’opération de la Brigade**, en se référant :\n' +
      '- À la **Directive Logistique** ;\n' +
      '- Aux **Ordres d’Opération** *(paragraphe administration logistique)* ;\n' +
      '- À l’**Ordre Administratif et Logistique** (`OAL`) de l’échelon supérieur.\n\n' +
      'Concernant les réparations de !!3e échelon!! : durée limite !!≤ moitié de la stabilité escomptée!! (hors Déploiement et Préparatifs de Départ : !!2h de jour!! et !!4h de nuit!!).',
    tags: ['Matériel', 'Unités opérationnelles', 'SMR'],
  },
  {
    id: 'mat40',
    question: 'Q40 : Quels sont les régimes de travail de la SMR ?',
    answer:
      'Un indicateur codifié de **1 à 4** définit le rythme de travail des équipes, déterminé par le commandant d’unité ou le chef de section détachée selon la situation tactique :\n\n' +
      '- **R1** : !!10 h par jour!! — Durée possible : ++Indéfinie++\n' +
      '- **R2** : !!14 h par jour!! — Durée possible : !!Pendant 8 jours!!\n' +
      '- **R3** : !!18 h par jour!! — Durée possible : !!72 heures max!!\n' +
      '- **R4** : !!22 h par jour!! — Durée possible : !!36 heures max!!',
    tags: ['Matériel', 'Unités opérationnelles', 'SMR', 'Régimes'],
  },
];

// Validate no unclosed or nested formatting delimiters
const TOKEN_SPLIT =
  /(\*\*[^*\n]+\*\*|==[^=\n]+==|\+\+[^+\n]+\+\+|!![^!\n]+!!|__[^_\n]+__|`[^`\n]+`|\*[^*\n]+\*)/g;

let issues = 0;
for (const c of cards) {
  for (const field of [c.question, c.answer]) {
    for (const d of ['**', '==', '++', '!!', '__']) {
      const cnt = field.split(d).length - 1;
      if (cnt % 2 !== 0) {
        issues++;
        console.error(`❌ ${c.id}: unclosed ${d}`);
      }
    }
    if ((field.split('`').length - 1) % 2 !== 0) {
      issues++;
      console.error(`❌ ${c.id}: unclosed backtick`);
    }
    const toks = field.match(TOKEN_SPLIT) || [];
    for (const t of toks) {
      const inner = t.startsWith('`') || (t.startsWith('*') && !t.startsWith('**')) ? t.slice(1, -1) : t.slice(2, -2);
      if (/(\*\*|==|\+\+|!!|__|`)/.test(inner)) {
        issues++;
        console.error(`❌ ${c.id}: nested token in ${t}`);
      }
    }
  }
}

fs.writeFileSync('scripts/materiel_cards_clean.json', JSON.stringify(cards, null, 2), 'utf8');
console.log(`✅ Généré scripts/materiel_cards_clean.json (${cards.length} cartes, ${issues} erreurs).`);
