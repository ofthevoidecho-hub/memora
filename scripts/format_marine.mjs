import fs from 'fs';

const cards = [
  {
    id: 'mar1',
    question: 'Q1 : Pourquoi le milieu marin est-il hostile ? ==D-CIM==',
    answer:
      'Moyen mnémotechnique : ==D-CIM==\n\n' +
      'Difficulté de :\n' +
      '- **Circulation** des hommes à cause de l’!!espace confiné!! sur les navires ;\n' +
      '- **Immobilisation** des navires qui se déplacent entre !!deux masses fluides!! ;\n' +
      '- **Maîtrise** des incidents et accidents en mer.',
    tags: ['Marine', 'Généralités', 'Milieu marin'],
  },
  {
    id: 'mar2',
    question: 'Q2 : Que représente l’environnement physique pour les forces navales (Dépendance) ? ==SGDIN-TB==',
    answer:
      'Moyen mnémotechnique : ==SGDIN-TB==\n\n' +
      '• __Au-dessus de la surface__ :\n' +
      '- Navires restent **Sensibles** à l’état de la mer par mauvais temps *(vitesse, manœuvrabilité, cap…)* ;\n' +
      '- **Gros temps** entraîne des !!avaries!! sur les équipements et réduit la capacité `OPS` de l’unité ;\n' +
      '- Capacités de **Détection** électromagnétique ou visuelle des aéronefs !!réduites!! par mauvais temps ;\n' +
      '- **Inversions** de température peuvent entraîner des anomalies de progression des ondes radar ;\n' +
      '- Couverture **Nuageuse** gêne la visée astrale et certains satellites de renseignement.\n\n' +
      '• __Au-dessous de la surface__ :\n' +
      '- **Torpilles** réglées pour naviguer au voisinage de la surface sont sensibles au gros temps ;\n' +
      '- **Bruit** des vagues et des bâtiments perturbe la portée des **sonars** et appareils d’écoute sous-marine.',
    tags: ['Marine', 'Généralités', 'Environnement'],
  },
  {
    id: 'mar3',
    question: 'Q3 : Quelles sont les ressources de l’espace maritime du Maroc ? ==R-PPT==',
    answer:
      'Moyen mnémotechnique : ==R-PPT==\n\n' +
      '- **Ressources halieutiques** potentielles du Maroc ;\n' +
      '- **Pêcherie** nationale ;\n' +
      '- **Ports** et infrastructures portuaires ;\n' +
      '- **Tourisme** balnéaire.',
    tags: ['Marine', 'Généralités', 'Maroc'],
  },
  {
    id: 'mar4',
    question: 'Q4 : Quels sont les défis auxquels fait face l’espace maritime du Maroc ? ==R-PPD==',
    answer:
      'Moyen mnémotechnique : ==R-PPD==\n\n' +
      '- **Risques naturels** aggravés par les risques d’accidents en mer ;\n' +
      '- **Pêche intensive** ;\n' +
      '- **Pollution** ;\n' +
      '- **Déversement** de !!matières dangereuses!!.',
    tags: ['Marine', 'Généralités', 'Défis'],
  },
  {
    id: 'mar5',
    question: 'Q5 : Quels sont les objectifs de l’OMI ? ==PS-FNAC==',
    answer:
      'Moyen mnémotechnique : ==PS-FNAC==\n\n' +
      '- **Prévention** des Pollutions du milieu marin ;\n' +
      '- **Sécurité** du transport maritime international ;\n' +
      '- **Facilitation** du trafic maritime international et des questions juridiques ;\n' +
      '- Veiller à l’adoption des **Normes de sécurité** ;\n' +
      '- **Abandon** des discriminations, pour mettre les ressources à disposition du commerce mondial ;\n' +
      '- **Collaboration** entre les États membres dans le domaine de la réglementation maritime.',
    tags: ['Marine', 'Cadre juridique', 'OMI'],
  },
  {
    id: 'mar6',
    question: 'Q6 : Quelles sont les structures de l’OMI ? ==PS-JCS==',
    answer:
      'Moyen mnémotechnique : ==PS-JCS==\n\n' +
      '- Le **Comité de la Protection du Milieu Marin** (`CPMM`) ;\n' +
      '- Le **Comité de la Sécurité Maritime** (`CSM`) ;\n' +
      '- Le **Comité Juridique** (`JUR`) ;\n' +
      '- Le **Comité de la Coopération Technique** (`CCT`) ;\n' +
      '- Le **Comité de la Simplification des Formalités** (`CSF`).',
    tags: ['Marine', 'Cadre juridique', 'OMI'],
  },
  {
    id: 'mar7',
    question: 'Q7 : Quelles sont les principales conventions adoptées par l’OMI ?',
    answer:
      '- Convention internationale `SOLAS` pour la ++Sauvegarde de la vie humaine en mer++ ;\n' +
      '- Convention internationale de !!1966!! sur les **Lignes de charge** ;\n' +
      '- Règlement international de !!1972!! pour prévenir les **Abordages en mer** (`COLREG`) ;\n' +
      '- Convention internationale de !!1979!! sur la **Recherche et le Sauvetage maritimes** (`SAR`).',
    tags: ['Marine', 'Cadre juridique', 'Conventions'],
  },
  {
    id: 'mar8',
    question: 'Q8 : Quelles sont les zones auxquelles a abouti la Convention de « Montego-Bay » ? ==ZDAF==',
    answer:
      'Moyen mnémotechnique : ==ZDAF==\n\n' +
      'La Convention de **Montego-Bay** a abouti à la compartimentation du droit de la mer. Elle ajoute !!4 zones maritimes!! aux zones déjà définies :\n' +
      '- **Zone Économique Exclusive** (`ZEE`) ;\n' +
      '- **Détroits navigables** ;\n' +
      '- **Eaux Archipélagiques** ;\n' +
      '- **Fonds des mers**.',
    tags: ['Marine', 'Cadre juridique', 'Montego-Bay'],
  },
  {
    id: 'mar9',
    question: 'Q9 : Quelles sont les immunités d’un bâtiment de guerre ? ==JAL==',
    answer:
      'Moyen mnémotechnique : ==JAL==\n\n' +
      'Il bénéficie d’une ++immunité complète++ en Haute Mer et dans les eaux étrangères sous réserve de respecter les règles de l’État riverain conformes au droit :\n' +
      '- **Immunité de Juridiction** : en cas de litige occasionné par un navire de guerre, il ne peut être jugé que par les tribunaux de l’État dont il relève ;\n' +
      '- **Immunité des Actes de police** : il ne peut pas faire l’objet d’investigation de police de la part d’autorités étrangères ;\n' +
      '- **Immunité de Législation** : il n’est soumis qu’aux lois de l’État dont il porte le pavillon.',
    tags: ['Marine', 'Cadre juridique', 'Immunités'],
  },
  {
    id: 'mar10',
    question: 'Q10 : Quels sont les types d’action des bâtiments de guerre ? ==PRESAVED==',
    answer:
      'Moyen mnémotechnique : ==PRESAVED==\n\n' +
      '- **Poursuite** : droit d’arrêter en Haute Mer tout navire soupçonné d’infraction *(commencée dans les eaux nationales ou `ZEE` sans interruption)* ;\n' +
      '- **Reconnaissance** : s’assurer de l’identité et de la nationalité d’un navire privé *(seul mode d’intervention admis en Haute Mer en temps de paix)* ;\n' +
      '- **Enquête de pavillon** : examen des documents de bord ;\n' +
      '- **Semonce** : tirer sans l’atteindre sur un récalcitrant pour l’amener à obéir ;\n' +
      '- **Arraisonnement** : s’informer de l’identité, nationalité, provenance et destination d’un navire ;\n' +
      '- **Visite** : examen de cargaison, complété éventuellement par interrogatoire des passagers et de l’équipage ;\n' +
      '- **Emploi des armes** : tirer sur un navire récalcitrant, sans mettre en danger la vie de l’équipage ;\n' +
      '- **Déroutement** : ordre de gagner un port imposé.',
    tags: ['Marine', 'Cadre juridique', 'Actions'],
  },
  {
    id: 'mar11',
    question: 'Q11 : Quels sont les espaces maritimes annexes aux espaces terrestres ?',
    answer:
      '- __Eaux intérieures__ : entre le rivage et la ligne de base *(ports, havres, estuaires, baies historiques)*. !!Souveraineté totale!! de l’État côtier ;\n' +
      '- __Eaux archipélagiques__ : les navires de tous les États jouissent du **droit de passage inoffensif** ou du **droit de passage archipélagique** ;\n' +
      '- __Mer territoriale__ : souveraineté de l’État jusqu’à !!12 milles!! au plus. Les navires de guerre étrangers ont droit au **passage inoffensif** ;\n' +
      '- __Zone contiguë__ : largeur maximale de !!12 milles!! au-delà de la mer territoriale ; *« espace tampon »* où l’État dispose de compétences finalisées.',
    tags: ['Marine', 'Cadre juridique', 'Espaces maritimes'],
  },
  {
    id: 'mar12',
    question: 'Q12 : Quels sont les espaces sur lesquels l’État côtier exerce des droits souverains en matière économique ?',
    answer:
      '- __Zone Économique Exclusive__ (`ZEE`) : !!200 milles!! au-delà de la ligne de base. Droits souverains d’exploration, d’exploitation, de conservation et de gestion des ressources naturelles, des eaux surjacentes, des fonds marins et de leur sous-sol ;\n' +
      '- __Plateau Continental__ : bordure immergée du littoral descendant en pente douce sous la mer. Juridiquement, tous les États en ont un de !!200 milles!! à partir des lignes de base.',
    tags: ['Marine', 'Cadre juridique', 'ZEE'],
  },
  {
    id: 'mar13',
    question: 'Q13 : Quels sont les espaces maritimes internationaux ?',
    answer:
      '- __Haute Mer__ *(au-delà de la `ZEE`)* : commence au-delà de la limite extérieure de la `ZEE` et représente !!64 %!! de la surface des océans ;\n' +
      '- __Zone Internationale des Fonds marins__ : commence là où sombrent les plateaux continentaux ; elle !!échappe à toute appropriation!!.',
    tags: ['Marine', 'Cadre juridique', 'Espaces maritimes'],
  },
  {
    id: 'mar14',
    question: 'Q14 : Quelle est l’organisation de la Marine Royale (MR) ? ==P-REAL==',
    answer:
      '- __Inspection de la MR__, organisée en **5 Pôles** : ==P-REAL==\n' +
      '  • Pôle **Plans** ;\n' +
      '  • Pôle **Ressources Humaines** ;\n' +
      '  • Pôle **Emploi** ;\n' +
      '  • Pôle **Affaires maritimes** ;\n' +
      '  • Pôle **Logistique**.\n' +
      '- __Secteurs maritimes__ : Secteurs **Nord**, **Centre** et **Zone Sud** *(sous l’`OPCON` du `CDT ZS`)* ;\n' +
      '- __Bases Navales__ : disposant des unités combattantes rattachées ;\n' +
      '- __Bataillons d’Infanterie de Marine__ (`BIMAR`) : `CCAS`, !!03 Cies de Combat!! et entités à terre rattachées ;\n' +
      '- __Écoles de Formation et de Spécialisation__ : `ERN`, `EPMR`, `CIMR`, `CSEN`.',
    tags: ['Marine', 'Organisation', 'MR'],
  },
  {
    id: 'mar15',
    question: 'Q15 : Comment est organisé le Secteur Maritime ?',
    answer:
      'Commandé par un **Commandant de Secteur** assisté par un **officier adjoint** et un `EM` de Secteur.\n\n' +
      'Il dispose :\n' +
      '- D’une **flotte de surveillance** ou de **transport** ;\n' +
      '- D’une **chaîne radar côtière** ;\n' +
      '- D’unités formant corps (`BN` et `BIMAR`) et d’organes `MEC`.',
    tags: ['Marine', 'Organisation', 'Secteur Maritime'],
  },
  {
    id: 'mar16',
    question: 'Q16 : Que comprend la Base Navale (BN) ?',
    answer:
      'Les **Bases Navales** disposent :\n' +
      '- Des **unités navales** rattachées ;\n' +
      '- Des **services à terre** pour le soutien de la flotte *(opérations, techniques, administratifs)* ;\n' +
      '- D’une **Compagnie de Protection et Défense** ainsi que des entités à terre rattachées.',
    tags: ['Marine', 'Organisation', 'Base Navale'],
  },
  {
    id: 'mar17',
    question: 'Q17 : Comment sont organisés les Bataillons d’Infanterie de Marine (BIMAR) ?',
    answer:
      'Les `BIMAR` sont organisés en :\n' +
      '- **(01)** `CCAS` ;\n' +
      '- **(03)** **Compagnies de combat** ;\n' +
      '- Des **entités à terre** rattachées *(stations radar)*.',
    tags: ['Marine', 'Organisation', 'BIMAR'],
  },
  {
    id: 'mar18',
    question: 'Q18 : Donner le potentiel Naval de la MR. ==TASC==',
    answer:
      'Moyen mnémotechnique : ==TASC==\n\n' +
      '- Un Groupe de **Transport** ;\n' +
      '- Un Groupe des **Auxiliaires** ;\n' +
      '- Un Groupe de **Surveillance** ;\n' +
      '- Un Groupe de **Combat**.',
    tags: ['Marine', 'Organisation', 'Potentiel'],
  },
  {
    id: 'mar19',
    question: 'Q19 : Donner le potentiel Aéronaval de la MR.',
    answer:
      '- **Avions** ;\n' +
      '- **Hélicoptères** ;\n' +
      '- **Hélicoptères à vocation** `ASM` ;\n' +
      '- **Drones**.',
    tags: ['Marine', 'Organisation', 'Aéronaval'],
  },
  {
    id: 'mar20',
    question: 'Q20 : Quelles sont les grandes missions de la Marine Royale ?',
    answer:
      '- **Missions de Défense nationale** ;\n' +
      '- **Missions de Représentation Diplomatique** ;\n' +
      '- **Missions de Service public en mer** ;\n' +
      '- **Missions Scientifiques**.',
    tags: ['Marine', 'Missions'],
  },
  {
    id: 'mar21',
    question: 'Q21 : Quelles sont les missions de défense nationale de la MR ?',
    answer:
      '- **Maîtrise militaire de l’espace maritime** ;\n' +
      '- **Combat naval** ;\n' +
      '- ++Soutien opérationnel++ aux forces maritimes ;\n' +
      '- **Soutien renseignement** ;\n' +
      '- **Soutien logistique** ;\n' +
      '- **Soutien « Guerre Électronique »** ;\n' +
      '- **Soutien** `METOC` ;\n' +
      '- ++Soutien et appui opérationnels++ aux opérations interarmées.',
    tags: ['Marine', 'Missions', 'Défense nationale'],
  },
  {
    id: 'mar22',
    question: 'Q22 : Comment s’exerce la Maîtrise militaire de l’espace maritime par la MR ?',
    answer:
      '- **Maîtrise de la mer** : utiliser les mers et en ++interdire l’usage++ à l’adversaire ;\n' +
      '- **Contrôle de la mer** : implique la maîtrise des !!03 domaines!! : **aérien**, **surface** et **sous-marin** de la zone considérée ;\n' +
      '- **Interdiction** : empêcher un adversaire de contrôler une zone maritime *(mode dégradé de contrôle)*.',
    tags: ['Marine', 'Missions', 'Maîtrise de la mer'],
  },
  {
    id: 'mar23',
    question: 'Q23 : Quelles sont les formes de combat naval ?',
    answer:
      '- **Actions en mer** : les forces aéronavales amies s’engagent en mer et se défendent contre l’ennemi ;\n' +
      '- **Actions de la mer vers la terre** : relient étroitement la mise en œuvre des forces maritimes aux opérations à terre.',
    tags: ['Marine', 'Combat naval'],
  },
  {
    id: 'mar24',
    question: 'Q24 : Quelles sont les opérations de combat en mer de la MR ?',
    answer:
      '- **Lutte Antisurface** ;\n' +
      '- **Lutte Anti-air** ;\n' +
      '- **Lutte Anti-sous-marine** (`ASM`) ;\n' +
      '- **Guerre des Mines**.',
    tags: ['Marine', 'Combat naval'],
  },
  {
    id: 'mar25',
    question: 'Q25 : Quels sont les principes de lutte Antisurface ? ==3D-CS==',
    answer:
      'Moyen mnémotechnique : ==3D-CS==\n\n' +
      '- **Discrétion** ;\n' +
      '- **Diversion** ;\n' +
      '- **Déception** ;\n' +
      '- **Concentration des forces** ;\n' +
      '- **Sûreté**.',
    tags: ['Marine', 'Lutte Antisurface'],
  },
  {
    id: 'mar26',
    question: 'Q26 : Quelles sont les caractéristiques de la menace Antisurface ? ==MBLI==',
    answer:
      'Moyen mnémotechnique : ==MBLI==\n\n' +
      '- **Menace des forces côtières** : peuvent se protéger dans des abris côtiers ;\n' +
      '- **Brutalité et Surprise** : !!forte probabilité de coup au but!! et grande puissance de destruction ;\n' +
      '- **Limitation de nombre de coups à tirer** : faible nombre de missiles embarqués ;\n' +
      '- **Identification difficile** de l’ennemi : en raison de l’environnement ou de l’imprévisibilité de sa tactique.',
    tags: ['Marine', 'Lutte Antisurface', 'Menace'],
  },
  {
    id: 'mar27',
    question: 'Q27 : Quels sont les moyens de lutte Antisurface ? ==TMAM==',
    answer:
      'Moyen mnémotechnique : ==TMAM==\n\n' +
      '- **Torpilles** ;\n' +
      '- **Missiles mer-mer** ;\n' +
      '- **Artillerie navale** ;\n' +
      '- **Mines**.',
    tags: ['Marine', 'Lutte Antisurface', 'Moyens'],
  },
  {
    id: 'mar28',
    question: 'Q28 : Expliquez brièvement la coopération aérienne en lutte de surface.',
    answer:
      'Les **moyens aériens**, en soutien de la lutte antisurface, peuvent effectuer des missions de :\n' +
      '- **Surveillance** ;\n' +
      '- **Reconnaissance** *(armée ou non)* ;\n' +
      '- **Attaque** ;\n' +
      '- **Relais de désignation d’objectifs** (`DO`).',
    tags: ['Marine', 'Lutte Antisurface', 'Coopération aérienne'],
  },
  {
    id: 'mar29',
    question: 'Q29 : Quels sont les principes de lutte Anti-air ? ==4D-SECC==',
    answer:
      'Moyen mnémotechnique : ==4D-SECC==\n\n' +
      '- **Déni** de l’identification par les moyens de Guerre Électronique ;\n' +
      '- **Destruction** des aéronefs, missiles et intercepteurs ;\n' +
      '- **Disposition** d’un plus grand préavis possible devant une attaque ;\n' +
      '- **Disposition** optimale des forces et des formations ;\n' +
      '- **Surveillance** par radars, systèmes d’identification et capteurs acoustiques ;\n' +
      '- **Éloignement** des moyens ennemis *(de plus en plus difficile)* ;\n' +
      '- **Coordination aérienne** pour empêcher les interférences entre unités de surface et aériennes amies ;\n' +
      '- **Camouflage** de sa position, ses mouvements et son dispositif.',
    tags: ['Marine', 'Lutte Anti-air'],
  },
  {
    id: 'mar30',
    question: 'Q30 : Quelles sont les caractéristiques de la menace Anti-air ? ==P-POIRES==',
    answer:
      'Moyen mnémotechnique : ==P-POIRES==\n\n' +
      '- **Permanence** ;\n' +
      '- **Potentiel destructeur élevé** d’un seul avion ;\n' +
      '- **Omni-directionnalité** *(avions à long rayon d’action, missiles lancés de sous-marins)* ;\n' +
      '- **Initiative** de l’ennemi qui choisit le moment, les armes et le type d’attaque ;\n' +
      '- **Rapidité** et durée limitée de l’action ;\n' +
      '- **Efficacité** des armes ;\n' +
      '- **Soudaineté et effet de saturation** *(nombre et différentiation des vecteurs)*.',
    tags: ['Marine', 'Lutte Anti-air', 'Menace'],
  },
  {
    id: 'mar31',
    question: 'Q31 : Quels sont les moyens de lutte Anti-air ? ==MCSSL==',
    answer:
      'Moyen mnémotechnique : ==MCSSL==\n\n' +
      '- **Missiles mer-air** de moyenne portée (`MP`) ;\n' +
      '- **Canons** ;\n' +
      '- **Systèmes missiles** à courte portée (`CP`) et très courte portée (`TCP`) ;\n' +
      '- **Systèmes d’armes de proximité** ;\n' +
      '- **Leurres** et **brouilleurs électroniques**.',
    tags: ['Marine', 'Lutte Anti-air', 'Moyens'],
  },
  {
    id: 'mar32',
    question: 'Q32 : Quels sont les procédés tactiques retenus en lutte Anti-air (Concept) ? ==MCDO==',
    answer:
      'Moyen mnémotechnique : ==MCDO==\n\n' +
      '- **Mobilité** et décentralisation pour favoriser la rapidité d’emploi des systèmes d’armes ;\n' +
      '- **Coordination** pour éviter les interférences ;\n' +
      '- **Dispersion** des objectifs et leur protection en profondeur ;\n' +
      '- **Optimisation** de l’emploi des armes et de la Guerre Électronique.',
    tags: ['Marine', 'Lutte Anti-air', 'Tactique'],
  },
  {
    id: 'mar33',
    question: 'Q33 : Quels sont les principes de la lutte Anti-sous-marine (ASM) ? ==D-PCR==',
    answer:
      'Moyen mnémotechnique : ==D-PCR==\n\n' +
      '- Action mise sur la **Déception** ;\n' +
      '- **Puissance** des armes et sonars ;\n' +
      '- **Coopération** entre les différents moyens ;\n' +
      '- **Recherche** des dispositifs favorisant l’exploitation des moyens de détection.',
    tags: ['Marine', 'Lutte ASM'],
  },
  {
    id: 'mar34',
    question: 'Q34 : Quelles sont les caractéristiques de la menace Anti-sous-marine ? ==DIF==',
    answer:
      'Moyen mnémotechnique : ==DIF==\n\n' +
      '- **Dépendance** de l’environnement ;\n' +
      '- **Imperceptible** par les moyens optiques et les moyens de détection ;\n' +
      '- **Faible portée**.',
    tags: ['Marine', 'Lutte ASM', 'Menace'],
  },
  {
    id: 'mar35',
    question: 'Q35 : Quels sont les moyens de lutte Anti-sous-marine ? ==NAHS==',
    answer:
      'Moyen mnémotechnique : ==NAHS==\n\n' +
      '- **Navires** ;\n' +
      '- **Avions** de patrouille maritime ;\n' +
      '- **Hélicoptères** ;\n' +
      '- **Sous-marins** amis.',
    tags: ['Marine', 'Lutte ASM', 'Moyens'],
  },
  {
    id: 'mar36',
    question: 'Q36 : Quels sont les moyens de détection Anti-sous-marine ? ==SHRABE==',
    answer:
      'Moyen mnémotechnique : ==SHRABE==\n\n' +
      '- **Sonars** ;\n' +
      '- **Hélicoptères** ;\n' +
      '- **Radars** de veille surface ;\n' +
      '- **Avions** de patrouille maritime ;\n' +
      '- **Bâtiments** de lutte `ASM` ;\n' +
      '- **Équipements** de recherche électronique.',
    tags: ['Marine', 'Lutte ASM', 'Détection'],
  },
  {
    id: 'mar37',
    question: 'Q37 : Quels sont les principes de la guerre des mines ?',
    answer:
      'Les mines sont mouillées par groupes :\n' +
      '- **Minage offensif** : vise les eaux territoriales ennemies ou placées sous son contrôle ;\n' +
      '- **Minage défensif** : vise les eaux internationales non placées sous le contrôle d’un belligérant ou certains passages obligés ;\n' +
      '- **Minage de protection** : conçu pour assurer la protection des points névralgiques sur la côte.',
    tags: ['Marine', 'Guerre des mines'],
  },
  {
    id: 'mar38',
    question: 'Q38 : Quelles sont les caractéristiques de la menace des mines utilisées contre les bâtiments ?',
    answer:
      '- **De fonds (fixes)** : grande importance *(jusqu’à !!1 tonne!!)* pouvant être mouillées discrètement jusqu’aux fonds de !!200 m!! ;\n' +
      '- **À orin (fixes)** : durée de vie limitée (!!1 an!!) avec charge réduite mais pouvant être mouillées jusqu’aux fonds de !!1000 m!! ;\n' +
      '- **Mobiles (dynamiques)** : d’immersion variable, dotées de capteurs acoustiques et capables de se diriger vers leurs cibles *(rayon d’action avoisinant !!1000 m!!)* .',
    tags: ['Marine', 'Guerre des mines', 'Menace'],
  },
  {
    id: 'mar39',
    question: 'Q39 : Quels sont les moyens de lutte contre les mines ?',
    answer:
      '- __Procédés actifs__ de recherche des mines, divisés en deux voies :\n' +
      '  • **Recherche directe** : dragage mécanique, chasse aux mines par sonar de coque ou remorqué et plongeurs démineurs ;\n' +
      '  • **Simulation** : tout dragage à influence *(acoustique ou magnétique)*.\n\n' +
      '- __Procédés passifs__ visant à diminuer le risque couru par les bâtiments :\n' +
      '  • En diminuant leurs **signatures électromagnétique et acoustique** ;\n' +
      '  • En adoptant des **mesures tactiques** *(espacement des unités, vitesse de sécurité, choix des routes, surveillance et renseignement)*.',
    tags: ['Marine', 'Guerre des mines', 'Moyens'],
  },
  {
    id: 'mar40',
    question: 'Q40 : Quelles sont les opérations de combat depuis la mer ? (À ne pas confondre avec Q24)',
    answer:
      '- **Opérations Amphibies** ;\n' +
      '- **Opérations d’Appui Feu naval** ;\n' +
      '- **Opérations Maritimes Spéciales**.',
    tags: ['Marine', 'Combat depuis la mer'],
  },
  {
    id: 'mar41',
    question: 'Q41 : Définir une opération Amphibie.',
    answer:
      'Action conduite **à partir de la mer**, mettant en œuvre des **forces interarmées** et exécutée sur une **côte hostile ou potentiellement hostile**.\n\n' +
      'Impliquant un changement de milieu, cette opération se déroule à la fois **en mer, sur terre et dans l’air**.',
    tags: ['Marine', 'Opérations Amphibies'],
  },
  {
    id: 'mar42',
    question: 'Q42 : Quelles sont les catégories d’opérations Amphibies ? ==DRDV==',
    answer:
      'Moyen mnémotechnique : ==DRDV==\n\n' +
      '- **Débarquement** ;\n' +
      '- **Réembarquement** ;\n' +
      '- Manœuvre de **Déception** ;\n' +
      '- **Va-et-vient**.',
    tags: ['Marine', 'Opérations Amphibies'],
  },
  {
    id: 'mar43',
    question: 'Q43 : Quelles sont les phases des opérations Amphibies ? ==PERTAR==',
    answer:
      'Moyen mnémotechnique : ==PERTAR==\n\n' +
      '- **Planification** ;\n' +
      '- **Embarquement** ;\n' +
      '- **Répétition** ;\n' +
      '- **Transit** ;\n' +
      '- **Assaut** ;\n' +
      '- **Réembarquement**.',
    tags: ['Marine', 'Opérations Amphibies', 'Phases'],
  },
  {
    id: 'mar44',
    question: 'Q44 : Définir les opérations d’Appui Feu naval.',
    answer:
      'Technique militaire qui consiste à **délivrer des feux d’artillerie navale**, la plupart du temps de manière indirecte, pour ++appuyer les troupes au sol++ *(offensives ou défensives)*.',
    tags: ['Marine', 'Appui Feu naval'],
  },
  {
    id: 'mar45',
    question: 'Q45 : Quelles sont les catégories des opérations d’Appui Feu naval ? ==HIND==',
    answer:
      'Moyen mnémotechnique : ==HIND==\n\n' +
      '- **Harcèlement** ;\n' +
      '- **Interdiction** ;\n' +
      '- **Neutralisation** ;\n' +
      '- **Destruction**.',
    tags: ['Marine', 'Appui Feu naval'],
  },
  {
    id: 'mar46',
    question: 'Q46 : Quel est le but des opérations Maritimes Spéciales (Commandos) ?',
    answer:
      'Les opérations commandos, menées en force ou en souplesse, ont pour but, par des actions d’envergure limitée :\n' +
      '- D’**Affaiblir** le potentiel ennemi et d’en **Désorganiser** le dispositif ;\n' +
      '- Ou de **Recueillir le renseignement** nécessaire à la préparation d’opérations plus importantes.',
    tags: ['Marine', 'Commandos'],
  },
  {
    id: 'mar47',
    question: 'Q47 : Quelles sont les missions remplies par les Commandos ?',
    answer:
      'Missions d’**Environnement**, de **Renseignement** et d’**Action**.',
    tags: ['Marine', 'Commandos', 'Missions'],
  },
  {
    id: 'mar48',
    question: 'Q48 : Quelles sont les actions de la Défense Maritime du Territoire (DMT) ?',
    answer:
      '- **Surveiller** dans la profondeur les approches du territoire national ;\n' +
      '- **Déceler et évaluer** la menace qui peut s’y exercer sur ou dans la mer ;\n' +
      '- **Renseigner** sur les activités suspectes ou hostiles en mer et les menaces d’origine maritime ;\n' +
      '- **S’opposer** aux actions maritimes ou contre les intérêts nationaux.',
    tags: ['Marine', 'DMT'],
  },
  {
    id: 'mar49',
    question: 'Q49 : Quels sont les moyens du soutien logistique de la MR ?',
    answer:
      '- **Bâtiments de Transport Léger** (`BATRAL`) ;\n' +
      '- **Bâtiments de Soutien Logistique** (`BSL`).',
    tags: ['Marine', 'Logistique', 'Moyens'],
  },
  {
    id: 'mar50',
    question: 'Q50 : Quelles sont les fonctions opérationnelles assurées par la composante maritime ? ==DPR-LE==',
    answer:
      'Moyen mnémotechnique : ==DPR-LE==\n\n' +
      '- **Déployabilité** et mobilité ;\n' +
      '- **Protection** des forces ;\n' +
      '- **Renseignement** ;\n' +
      '- **Logistique** et **Engagement**.',
    tags: ['Marine', 'Fonctions opérationnelles'],
  },
  {
    id: 'mar51',
    question: 'Q51 : Quelles sont les missions du Service Public en mer ? ==2-SLP==',
    answer:
      'Moyen mnémotechnique : ==2-SLP==\n\n' +
      '- **Recherche et Sauvetage en mer** (`SAR`) ;\n' +
      '- **Sûreté et sécurité** maritimes ;\n' +
      '- **Lutte** contre les activités et trafics illicites par voie maritime ;\n' +
      '- **Lutte** contre l’immigration irrégulière ;\n' +
      '- **Protection** de l’environnement marin contre les pollutions ;\n' +
      '- **Police en mer**, surveillance et contrôle des activités de pêche.',
    tags: ['Marine', 'Service public'],
  },
  {
    id: 'mar52',
    question: 'Q52 : En quoi consiste la Recherche Scientifique marine ?',
    answer:
      'La recherche scientifique marine désigne les activités menées dans les eaux océaniques et côtières en vue de ++développer la connaissance scientifique++ du milieu marin et de ses processus.',
    tags: ['Marine', 'Recherche scientifique'],
  },
  {
    id: 'mar53',
    question: 'Q53 : Quels sont les moyens de la recherche scientifique marine ?',
    answer:
      '- **Bâtiment Auxiliaire** de la `MR` (`ABOU AL BARAKATE AL BARBARI`) ;\n' +
      '- **Patrouilleur** (`EL LAHIQ`) ;\n' +
      '- **Vedette hydrographique** (`HYDRO 01`).',
    tags: ['Marine', 'Recherche scientifique', 'Moyens'],
  },
  {
    id: 'mar54',
    question: 'Q54 : Quels sont les travaux de recherche scientifique marine ? ==CML==',
    answer:
      'Moyen mnémotechnique : ==CML==\n\n' +
      '- **Campagnes** océanographiques ;\n' +
      '- **Mesures** du niveau de la mer ;\n' +
      '- **Levés** hydrographiques.',
    tags: ['Marine', 'Recherche scientifique', 'Travaux'],
  },
  {
    id: 'mar55',
    question: 'Q55 : Quelles sont les subdivisions de la Diplomatie Navale ?',
    answer:
      '- **Diplomatie Permanente** : vise à renforcer les relations diplomatiques avec les États partenaires ;\n' +
      '- **Diplomatie Navale de Crise** : intervient dans une situation de !!risque ou d’urgence!!.',
    tags: ['Marine', 'Diplomatie navale'],
  },
  {
    id: 'mar56',
    question: 'Q56 : Quels sont les types d’organisation des Unités Opérationnelles ? ==CTM==',
    answer:
      'Moyen mnémotechnique : ==CTM==\n\n' +
      '- Organisation de **Combat** ;\n' +
      '- Organisation par **Type d’Unité** ;\n' +
      '- Organisation pour **Mission**.',
    tags: ['Marine', 'Organisation', 'Unités opérationnelles'],
  },
  {
    id: 'mar57',
    question: 'Q57 : Quelle est la structure du Commandement en mer ?',
    answer:
      '- **Commandement** ;\n' +
      '- **Coordination** ;\n' +
      '- **Contrôle**.',
    tags: ['Marine', 'Commandement'],
  },
];

fs.writeFileSync('scripts/marine_cards_clean.json', JSON.stringify(cards, null, 2), 'utf8');
console.log(`Generated ${cards.length} formatted Marine cards.`);

if (process.argv.includes('--inject')) {
  let demo = fs.readFileSync('src/data/demoData.ts', 'utf8');
  if (!demo.includes("createCardItem(\"mar1\", 'deck-marine'")) {
    const eol = demo.includes('\r\n') ? '\r\n' : '\n';
    const marker = `];${eol}${eol}export const INITIAL_SETTINGS`;
    const idx = demo.indexOf(marker);
    if (idx === -1) throw new Error('Marker not found in demoData.ts');
    const header =
      `  // ============================================================${eol}` +
      `  // --- MARINE ROYALE (${cards.length} cartes) ---${eol}` +
      `  // ============================================================${eol}${eol}`;
    const lines = cards
      .map(
        (c) =>
          `  createCardItem(${JSON.stringify(c.id)}, 'deck-marine', ${JSON.stringify(c.question)}, ${JSON.stringify(c.answer)}, ${JSON.stringify(c.tags)}),`
      )
      .join(eol);
    demo = demo.slice(0, idx) + eol + header + lines + eol + demo.slice(idx);
    fs.writeFileSync('src/data/demoData.ts', demo, 'utf8');
    console.log(`Injected ${cards.length} Marine cards into src/data/demoData.ts`);
  }
}
