import fs from 'fs';

const cards = [
  {
    id: 'int1',
    question: 'Q1 : Quelles sont les missions générales du service de l’Intendance (attributions) ? ==CAP DOV==',
    answer:
      'Moyen mnémotechnique : ==CAP DOV==\n\n' +
      '- **Conseiller de l’autorité gouvernementale** : chargée de l’**Administration de la Défense Nationale** (`ADN`) et du **Commandement** dans les domaines **financiers**, **administratif** et **logistique** ;\n' +
      '- **Administrateur des FAR** dans tous les domaines ne relevant pas de la compétence des autres services ;\n' +
      '- **Pourvoyeur et Fournisseur des FAR** dans les domaines des **subsistances** (vivres et matériels) et de l’**habillement, couchage, campement et ameublement** (`HCCA`) ;\n' +
      '- **Délégué du commandement** pour la ++surveillance administrative++ des corps de troupe et organismes des `FAR` dotés d’attributions administratives ;\n' +
      '- **Ordonnateur secondaire** (*sous-ordonnateur*) des crédits mis à la disposition des `FAR` par l’`ADN` ;\n' +
      '- **Vérificateur des comptes** des corps de troupe et des organismes précités.',
    tags: ['Intendance', 'Missions', 'Attributions'],
  },
  {
    id: 'int2',
    question: 'Q2 : Quelles sont les missions particulières du service de l’Intendance ? ==SAMO==',
    answer:
      'Moyen mnémotechnique : ==SAMO==\n\n' +
      '- ++Soutien direct++ aux unités des `FAR` engagées dans des missions de **service public** ou d’**assistance humanitaire** ;\n' +
      '- **Assurer** la ++prise en charge directe++ des **populations en détresse** ;\n' +
      '- **Mise en place** des stations d’**épuration d’eau** et des **blocs d’hygiène mobiles** ;\n' +
      '- **Organisation des stages** pour la formation **administrative**, **comptable** et de **spécialité** au profit des unités des `FAR`.',
    tags: ['Intendance', 'Missions', 'Particulières'],
  },
  {
    id: 'int3',
    question: 'Q3 : Donner l’organisation du service de l’Intendance ?',
    answer:
      'Trois principales catégories de structures :\n' +
      '- __Organes Centraux__ ;\n' +
      '- __Organes Territoriaux__ ;\n' +
      '- __Organes de Formation__.\n\n' +
      'Les **Intendances Air et Marine** sont soumises à une !!double subordination!! :\n' +
      '- **Hiérarchique et disciplinaire** envers leurs inspections ;\n' +
      '- **Fonctionnelle** vis-à-vis du **Directeur Interarmes de l’Intendance**.',
    tags: ['Intendance', 'Organisation'],
  },
  {
    id: 'int4',
    question: 'Q4 : Quels sont les organes centraux du service de l’Intendance ? ==DCÉE==',
    answer:
      'Moyen mnémotechnique : ==DCÉE==\n\n' +
      '- **Direction Interarmes de l’Intendance** (`D.I.I`) ;\n' +
      '- **Centre Administratif des FAR** (`C.A`) ;\n' +
      '- **Établissement Central d’Approvisionnement de l’Intendance** (`E.C.A.I`) ;\n' +
      '- **Établissement de Soutien Général de l’Intendance** (`E.S.G.I`).',
    tags: ['Intendance', 'Organisation', 'Organes centraux'],
  },
  {
    id: 'int5',
    question: 'Q5 : Définir la DII et sa mission ?',
    answer:
      'Étant l’une des Directions de l’`EMG` des `FAR`, la `DII` est la !!plus haute structure!! du `SI`.\n\n' +
      'Elle a pour mission de ++réaliser l’unité de direction, d’administration et de contrôle++ de l’ensemble du `SI`.',
    tags: ['Intendance', 'DII', 'Missions'],
  },
  {
    id: 'int6',
    question: 'Q6 : Définir le Centre Administratif ? ==OR==',
    answer:
      'Moyen mnémotechnique : ==OR==\n\n' +
      '- **Organe trésorier** des `FAR` en matière des **fonds d’avance** et **allocations** au titre des **Masses** ;\n' +
      '- **Responsable de l’administration** de la **solde mensuelle** pour l’ensemble des officiers, officiers du rang et caporaux-chefs des `FAR`.',
    tags: ['Intendance', 'Organes centraux', 'Centre Administratif'],
  },
  {
    id: 'int7',
    question: 'Q7 : Quelles sont les missions de l’ECAI ? ==MaFCoRSS==',
    answer:
      'Moyen mnémotechnique : ==MaFCoRSS==\n\n' +
      '- **Maintenance** et **rénovation** du matériel ressortissant au `SI` de type *« mobilisation »* ;\n' +
      '- **Fabrication** et **ravitaillement en pain** des unités de proximité ;\n' +
      '- **Conservation** et **distribution de viande** au profit des unités de proximité ;\n' +
      '- **Réception**, **stockage** et **distribution** du matériel ressortissant au `SI` et réalisé sur les crédits centraux ;\n' +
      '- ++Soutien Intendance++ des unités de proximité ;\n' +
      '- **Soutien administratif** des `SIT` de **Casablanca**.',
    tags: ['Intendance', 'Organes centraux', 'ECAI'],
  },
  {
    id: 'int8',
    question: 'Q8 : Quelles sont les missions de l’ESGI ?',
    answer:
      'L’`ESGI` est chargée de la **même mission que l’`ECAI`**, en plus du :\n' +
      '- ++Soutien aux services centraux++ du `SI` (`D.I.I`, `C.A`, `S.I.T` de **Rabat**) ;\n' +
      '- **Soutien en personnel** apporté à certains organes de l’`A.D.N`.',
    tags: ['Intendance', 'Organes centraux', 'ESGI'],
  },
  {
    id: 'int9',
    question: 'Q9 : Quels sont les organes territoriaux du service de l’Intendance ?',
    answer:
      'Pour assurer un soutien **administratif**, **juridique**, **financier** et **logistique de proximité** au profit des différentes unités, le `SI` est représenté au niveau territorial par :\n' +
      '- **(10)** __Intendances Territoriales__ (`S.I.T`) ;\n' +
      '- **(07)** __Bataillons du Soutien de l’Intendance__ (`B.S.I`) ;\n' +
      '- **(08)** __Établissements de Soutien de Proximité Intendance__ (`E.S.P.I`).',
    tags: ['Intendance', 'Organisation', 'Organes territoriaux'],
  },
  {
    id: 'int10',
    question: 'Q10 : Quelles sont les missions des S.I.T ? ==CSD PHARS==',
    answer:
      'Moyen mnémotechnique : ==CSD PHARS==\n\n' +
      '- **Conseil** des Corps de Troupe (`C.D.T`) ;\n' +
      '- ++Surveillance administrative++ et **vérification des comptes** des `C.D.T` et des organes assimilés ;\n' +
      '- **Détermination des besoins** en deniers et en matériels Intendance des `C.D.T` ;\n' +
      '- **Passation des marchés** semestriels d’ordinaire au profit des `C.D.T` ;\n' +
      '- **Homologation** des contrats d’engagement et de rengagement ;\n' +
      '- **Authentification des actes** concernant la vie administrative des `C.D.T` ;\n' +
      '- !!Réforme et destruction!! *(ou dénaturation)* des effets et matériels ;\n' +
      '- ++Surveillance de l’état du matériel++ en compte dans les `C.D.T` et en stock à l’`ESPI`.',
    tags: ['Intendance', 'Organes territoriaux', 'SIT'],
  },
  {
    id: 'int11',
    question: 'Q11 : Donner la structure (articulation) d’un B.S.I ?',
    answer:
      'Le `B.S.I` est articulé en :\n' +
      '- **(01)** __Cie de Commandement et de Service__ (`C.C.S`) ;\n' +
      '- **(02)** __Cies de Soutien Intendance__ (`C.S.I`) ;\n' +
      '- **(01)** __Cie de Mobilisation Intendance__ (`C.M.I`).\n\n' +
      'La structure organique du `B.S.I` pourrait être **réarticulée** pour les besoins d’emploi ou de projection en **modules de soutien** ou en **structures logistiques adaptées**.',
    tags: ['Intendance', 'Organes territoriaux', 'BSI'],
  },
  {
    id: 'int12',
    question: 'Q12 : Quelles sont les missions du B.S.I ?',
    answer:
      'Le `B.S.I` est une unité **administrativement autonome** commandée par un **officier supérieur d’administration**, ayant vocation de recevoir des missions de ++soutien en temps de guerre++ au sein d’un `G/L`.\n\n' +
      '• __En temps de paix__, ses interventions concernent : ==SSI==\n' +
      '- ++Soutien logistique++ des unités de rattachement territorial ;\n' +
      '- **Soutien administratif** au profit des `S.I.T` et des `E.S.P.I` ;\n' +
      '- **Instruction** du personnel du Service et **formation** des spécialistes *« Intendance »* au profit des unités des `FAR`.\n\n' +
      '• __Occasionnellement__, le `B.S.I` peut participer aux missions communes des `FAR`, telles que : ==SS==\n' +
      '- **Soutien** aux opérations ponctuelles ;\n' +
      '- **Soutien en personnels spécialistes** des contingents des `FAR` déployés en opérations extérieures (`OPEX`).',
    tags: ['Intendance', 'Missions', 'BSI'],
  },
  {
    id: 'int13',
    question: 'Q13 : Quelles sont les missions de l’ESPI ? ==RS / F DESC==',
    answer:
      'Placé sous l’autorité du **Directeur I.I** et rattaché administrativement au `BSI`, l’`ESPI` est chargé de : ==RS==\n\n' +
      '- **Réception, stockage, entretien, réparation, maintien en condition et rénovation** des matériels *« Intendance »* ;\n' +
      '- ++Soutien des unités de rattachement territorial++ à travers : ==F DESC==\n' +
      '  • **Fabrication** et ravitaillement en pain ;\n' +
      '  • **Distribution** des matériels *« Intendance »* ;\n' +
      '  • **Entretien**, conditionnement et transformation des produits et vivres ;\n' +
      '  • **Stockage** et distribution des **rations de combat** ;\n' +
      '  • **Conservation** et distribution de la **viande congelée**.',
    tags: ['Intendance', 'Organes territoriaux', 'ESPI'],
  },
  {
    id: 'int14',
    question: 'Q14 : Quels sont les organes chargés de la formation du SI ?',
    answer:
      'La `D.I.I` dispose de **deux organismes de formation** :\n\n' +
      '- __École Royale Interarmées de l’Administration__ (`E.R.I.A`) assurant :\n' +
      '  • La **Formation des Intendants Militaires** au profit des composantes des `FAR` et pays amis ;\n' +
      '  • Toute autre **formation administrative** sur ordre du Commandement.\n\n' +
      '- __Centre d’Instruction de l’Intendance__ (`C.I.I`) assurant :\n' +
      '  • Les **formations administratives et comptables** et dans les autres **techniques Intendance**, tant de base que continues, au profit des personnels officiers et non officiers des `FAR`.',
    tags: ['Intendance', 'Formation', 'ERIA', 'CII'],
  },
  {
    id: 'int15',
    question: 'Q15 : Quelles sont les catégories du personnel du SI ?',
    answer:
      '- __Intendants Militaires__ :\n' +
      '  • **Occupent** des fonctions au sein de la `DII` et des `SIT` ;\n' +
      '  • **Peuvent être employés** au niveau de l’`ADN` et à tous les niveaux de l’`E.M.G` des `FAR` ;\n' +
      '  • **Peuvent occuper** la fonction de chef des services administratifs et financiers au sein des hôpitaux militaires d’infrastructure et dans les grandes unités ou écoles.\n\n' +
      '- __Officiers d’Administration de l’Intendance__ :\n' +
      '  • Assurent le **commandement** des `B.S.I`, des `ESPI` et les **fonctions administratives d’exécution**.\n\n' +
      '- __Personnel non officiers__ :\n' +
      '  • Occupe des fonctions de **spécialistes** dans les techniques de l’Intendance *(comptables, secrétaires, personnel de restauration et de boulangerie, froid et climatisation, etc.)*.',
    tags: ['Intendance', 'Ressources humaines'],
  },
  {
    id: 'int16',
    question: 'Q16 : Que suppose le soutien des forces et du combattant pour le SI ? ==PEA==',
    answer:
      'Moyen mnémotechnique : ==PEA==\n\n' +
      '- **Parfaite** ++réactivité++ ;\n' +
      '- **Excellente** ++anticipation++ ;\n' +
      '- **Adéquation** de ses structures aux objectifs fixés.',
    tags: ['Intendance', 'Principes d’emploi'],
  },
  {
    id: 'int17',
    question: 'Q17 : À quels principes obéit l’action du SI au sein de la chaîne RAV ? ==PARA==',
    answer:
      'Moyen mnémotechnique : ==PARA==\n\n' +
      '- **Pas** de vide, pas de plein ;\n' +
      '- **Autonomie** initiale ;\n' +
      '- Un **Ravitaillement** résulte d’une commande ;\n' +
      '- L’**Arrière** ravitaille l’avant.',
    tags: ['Intendance', 'Principes d’emploi', 'RAV'],
  },
  {
    id: 'int18',
    question: 'Q18 : Donner l’organisation d’un B.S.I (effectif et compagnies) ?',
    answer:
      'Le `B.S.I` compte un effectif global de !!450 militaires!!, il est articulé en :\n' +
      '- Une **Compagnie de Commandement et des Services** (`C.C.S`) ;\n' +
      '- Deux (**02**) **Compagnies de Soutien Intendance** (`C.S.I`) ;\n' +
      '- Une **Compagnie de Mobilisation Intendance** (`C.M.I`).\n\n' +
      '- __Compagnie de Soutien Intendance__ (`CSI`) :\n' +
      '  En mesure de ++soutenir en hébergement et en restauration++ soit des unités des `FAR`, soit une population sinistrée dans le cadre des missions humanitaires confiées aux `FAR`.\n\n' +
      '- __Compagnie de Mobilisation Intendance__ (`CMI`) :\n' +
      '  **Maillon fort** de la chaîne logistique, la `CMI` peut ++opérer loin de la base++ (`BSI`) grâce à ses moyens organiques en personnel et en matériels modulaires. Elle peut ravitailler une **grande unité** des `FAR` ou une **population sinistrée** en **vivres, pain, eau et matériels** `HCCA` lors de missions extraordinaires du `SI`.',
    tags: ['Intendance', 'BSI', 'Capacités'],
  },
  {
    id: 'int19',
    question: 'Q19 : Quelle est la mission principale du BSI ?',
    answer:
      'Le `BSI` assure le ++soutien logistique++ des unités de rattachement territorial par des **actions décentralisées**.\n\n' +
      'Il est considéré également comme unité de **« réserve générale »** pouvant être employée par le commandement au niveau de sa zone de compétence. Il est appelé à servir !!en temps de paix comme en temps de guerre!!.',
    tags: ['Intendance', 'BSI', 'Missions'],
  },
  {
    id: 'int20',
    question: 'Q20 : Quelles sont les missions du BSI en temps de paix ? ==PSSIM==',
    answer:
      'Moyen mnémotechnique : ==PSSIM==\n\n' +
      '- **Participation** aux missions communes des `FAR` telles que le `MO` ;\n' +
      '- **Soutien Intendance** des unités de rattachement territorial ;\n' +
      '- **Soutien en servitudes et manutention** des `SIT` et de l’`ESPI` ;\n' +
      '- **Instruction** du personnel et **formation** de spécialistes *« Intendance »* au profit des unités des `FAR` ;\n' +
      '- **Missions extraordinaires** :\n' +
      '  • Soutien d’opérations ponctuelles, y compris la restauration ;\n' +
      '  • Prise en charge en subsistance et hébergement du personnel militaire et des malades civils admis dans les hôpitaux militaires de campagne.',
    tags: ['Intendance', 'BSI', 'Temps de paix'],
  },
  {
    id: 'int21',
    question: 'Q21 : Quelles sont les missions du BSI en temps de guerre ? ==STR==',
    answer:
      'Moyen mnémotechnique : ==STR==\n\n' +
      '- **Soutien** en vivres et matériels Intendance au profit des unités engagées par **structure décentralisée** ;\n' +
      '- **Transformation** en module adapté à des situations conjoncturelles *(à l’intérieur et à l’extérieur du Royaume)* ;\n' +
      '- **Restauration** au profit des États-majors opérationnels.',
    tags: ['Intendance', 'BSI', 'Temps de guerre'],
  },
  {
    id: 'int22',
    question: 'Q22 : Quelles sont les capacités de soutien du BSI ?',
    answer:
      'Les capacités de soutien du `BSI` varient selon la **mission assignée** et les **ressources disponibles**. Elles peuvent être renforcées par les moyens des autres organes territoriaux (`ESPI`, `ECAI`, `ESGI` et autres `BSI`), lors des missions de grande envergure.\n\n' +
      'Les capacités moyennes de soutien sont de l’ordre de :\n' +
      '- `BSI` : !!30 000 à 40 000 hommes!! ;\n' +
      '- `CSI` / `CMI` : !!8 000 à 10 000 hommes!! ;\n' +
      '- `SFP` : !!18 000 rations / jour!!.',
    tags: ['Intendance', 'BSI', 'Capacités'],
  },
  {
    id: 'int23',
    question: 'Q23 : Quelles sont les contraintes d’emploi d’un BSI ? ==ROIE==',
    answer:
      'Moyen mnémotechnique : ==ROIE==\n\n' +
      '- **Renforcement** continuel et suffisant du `BSI` par les moyens modulaires est essentiel pour une gestion rapide des crises ;\n' +
      '- **Opérations** de déploiement et de redéploiement des structures de soutien provoquent l’!!usure excessive des moyens!! ;\n' +
      '- **Installation** des sites et des modules de soutien nécessite une !!forte mobilisation!! et parfois l’aide d’autres composantes des `FAR` ;\n' +
      '- **Entretien** permanent des moyens et formation des spécialistes Intendance.',
    tags: ['Intendance', 'BSI', 'Limites'],
  },
  {
    id: 'int24',
    question: 'Q24 : Quelle est la mission des Services de l’Intendance de Théâtre dans le cadre du soutien de l’homme en Zone Sud ?',
    answer:
      'Faisant partie intégrante de l’`EM/ZS`, les **Services de l’Intendance de Théâtre** sont chargés de la **direction** et du **pilotage** de la chaîne du soutien de l’homme et de la satisfaction des besoins des militaires en matière d’**alimentation**, d’**habillement**, de **campement** et de **couchage** ainsi que la fourniture du **matériel de subsistance**, au profit des unités relevant de la `ZS` et des contingents en opérations extérieures.',
    tags: ['Intendance', 'Zone Sud', 'Missions'],
  },
  {
    id: 'int25',
    question: 'Q25 : De quoi dépend le succès de la mission du soutien de l’homme en Zone Sud ? ==POMEG==',
    answer:
      'Moyen mnémotechnique : ==POMEG==\n\n' +
      'Elle est tributaire d’une :\n' +
      '- **Préparation** opérationnelle ;\n' +
      '- **Organisation** spécifique et réactive ;\n' +
      '- **Mise en condition** adaptée ;\n' +
      '- **Emploi** de moyens appropriés ;\n' +
      '- **Gestion** efficace des moyens.',
    tags: ['Intendance', 'Zone Sud'],
  },
  {
    id: 'int26',
    question: 'Q26 : Comment est organisée la chaîne de ravitaillement de l’Intendance ?',
    answer:
      '- Elle tient compte de la nécessité de la **permanence du soutien** ;\n' +
      '- Le `SI` est organisé de manière **déconcentrée** pour être à proximité des collectivités militaires ;\n' +
      '- Il a la capacité de **moduler son action** en fonction des effectifs à soutenir (*adaptabilité*).',
    tags: ['Intendance', 'Zone Sud', 'RAV'],
  },
  {
    id: 'int27',
    question: 'Q27 : Donner la structure de la chaîne de RAV de l’Intendance en ZS ?',
    answer:
      'La chaîne de ravitaillement de l’Intendance repose sur une **structure arborescente** articulée en !!trois échelons!! :\n\n' +
      '- __Au niveau de la Zone__ :\n' +
      '  • **Services de l’Intendance de Théâtre**.\n\n' +
      '- __Au niveau du Secteur__ :\n' +
      '  • `S/G` logistique ;\n' +
      '  • `SIT` ;\n' +
      '  • `BSI` ;\n' +
      '  • `ESPI`.\n\n' +
      '- __Au niveau du Sous-secteur__ :\n' +
      '  • **Dépôt logistique**.',
    tags: ['Intendance', 'Zone Sud', 'RAV'],
  },
  {
    id: 'int28',
    question: 'Q28 : Quelles sont les missions de SI de théâtre ?',
    answer:
      'Les `SI` de Théâtre **gèrent** les organes de soutien logistique du `SI`.\n\n' +
      'Ils disposent du **Dépôt Central de l’Intendance** (`DCI`), organisme chargé d’++approvisionner en vivres++ les unités des `FAR` déployées en zone opérationnelle.',
    tags: ['Intendance', 'Zone Sud', 'DCI'],
  },
  {
    id: 'int29',
    question: 'Q29 : Quelles sont les missions de S/GL et du DL ?',
    answer:
      '- __Sous-groupements logistiques__ (`S/GL`) :\n' +
      '  Intermédiaires entre le **Dépôt Central** et les **dépôts avancés**, maintiennent un !!stock de sécurité de 15 jours!!, gèrent les **carburants**, et approvisionnent les unités et les Dépôts Logistiques selon les commandes.\n\n' +
      '- __Dépôts Logistiques__ (`DL`) :\n' +
      '  Situés dans chaque **Sous-secteur**, assurent le ++ravitaillement des unités locales++ et maintiennent un !!stock de sécurité de 15 jours!!. Leur organisation est adaptée à la nature des denrées gérées.',
    tags: ['Intendance', 'Zone Sud', 'S/GL', 'DL'],
  },
];

fs.writeFileSync('scripts/intendance_cards_clean.json', JSON.stringify(cards, null, 2), 'utf8');
console.log(`Generated ${cards.length} formatted Intendance cards.`);

if (process.argv.includes('--inject')) {
  let demo = fs.readFileSync('src/data/demoData.ts', 'utf8');
  if (!demo.includes("createCardItem(\"int1\", 'deck-intendance'")) {
    const eol = demo.includes('\r\n') ? '\r\n' : '\n';
    const marker = `];${eol}${eol}export const INITIAL_SETTINGS`;
    const idx = demo.indexOf(marker);
    if (idx === -1) throw new Error('Marker not found in demoData.ts');
    const header =
      `  // ============================================================${eol}` +
      `  // --- INTENDANCE (${cards.length} cartes) ---${eol}` +
      `  // ============================================================${eol}${eol}`;
    const lines = cards
      .map(
        (c) =>
          `  createCardItem(${JSON.stringify(c.id)}, 'deck-intendance', ${JSON.stringify(c.question)}, ${JSON.stringify(c.answer)}, ${JSON.stringify(c.tags)}),`
      )
      .join(eol);
    demo = demo.slice(0, idx) + eol + header + lines + eol + demo.slice(idx);
    fs.writeFileSync('src/data/demoData.ts', demo, 'utf8');
    console.log(`Injected ${cards.length} Intendance cards into src/data/demoData.ts`);
  }
}
