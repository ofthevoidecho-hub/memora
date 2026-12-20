import fs from 'fs';

const cards = [
  {
    id: 'san1',
    question: '1. Comment est organisé le SS/ F.A.R. ? ==OSFUSÉ==',
    answer:
      'Le Service de Santé constitue un **service interarmes et interarmées** des Forces Armées Royales. Disposant d’une organisation adaptée à ses missions de **soutien aux forces et des populations**. Il s’articule en :\n' +
      '- **Organe Central de Direction** : l’Inspection du Service de Santé ;\n' +
      '- **Services Déconcentrés Rattachés** aux différentes composantes des FAR ;\n' +
      '- **Formations de Traitement**, de Soins et d’Expertise ;\n' +
      '- **Unités de Soutien** et de Mobilisation ;\n' +
      '- **Service Vétérinaire** ;\n' +
      '- **Établissements de Formation** des Cadres et du Personnel Technique Santé ;',
    tags: ['Santé Militaire', 'Organisation'],
  },
  {
    id: 'san2',
    question: '2. Qu’est-ce que les Formations De Traitement de Soins Et d’Expertise du SS/F.A.R ?',
    answer:
      'Ces formations sont classées par niveau de soins, comme suit :\n\n' +
      '- __Niveau IV__ :\n' +
      '  Représenté par l’**Hôpital Militaire d’Instruction Mohammed V** (`HMIMV`) à Rabat, cette formation hospitalière d’une grande envergure, est dotée d’un **Centre d’Expertise Médicale du Personnel Navigant** `CEMPN`.\n\n' +
      '- __Niveau III__ :\n' +
      '  Représenté par l’**H.M Avicenne** de « Marrakech », l’**H.M Moulay Ismail** de « Meknès », l’**H.M Hassan II** de Laâyoune, l’**H.M Mohammed VI** de Dakhla et l’**H.M Moulay El Hassan** de Guelmim.\n\n' +
      '- __Niveau II__ :\n' +
      '  Représenté par les **Centres Médico-Chirurgicaux** (`CMC`). Les `CMC` sont des formations de soins employées dans un cadre interarmées. Ils assurent le soutien des Secteurs opérationnels et des grandes agglomérations d’unités.\n\n' +
      '- __Niveau I__ :\n' +
      '  Les soins de **Niveau I** sont assurés par les **infirmeries de garnison** et les **infirmeries de corps de troupes**. Elles assurent des prestations ambulatoires, sous la tutelle du **Commandant d’Armes Délégué**.',
    tags: ['Santé Militaire', 'Formations de soins'],
  },
  {
    id: 'san3',
    question: '3. Quelles sont les unités de soutien et de mobilisation du SS/FAR ?',
    answer:
      '- Les **Bataillons de Mobilisation Sanitaire** (`BMS`).\n' +
      '- Le **Bataillon de Soutien Logistique de Santé** (`BSLS`).\n' +
      '- Le **1°Chenil des F.A.R.**',
    tags: ['Santé Militaire', 'Unités de soutien'],
  },
  {
    id: 'san4',
    question: '4. Quelles sont les missions des BSLS ? ==SRS FEI==',
    answer:
      'Moyen mnémotechnique : ==SRS FEI==\n\n' +
      '- **Soutien logistique** et l’approvisionnement au profit des formations du `SS/FAR` et des autres unités des FAR ;\n' +
      '- **Ravitaillement sanitaire** des infirmeries, des cabinets dentaires et des dépôts régionaux ;\n' +
      '- **Stockage**, la vérification, le recomplètement et la livraison des lots de mobilisation à toutes les unités des FAR ;\n' +
      '- **Fabrication** d’une gamme de produits pharmaceutiques ;\n' +
      '- **Entretien**, la réparation ou la réforme du matériel technique santé ;\n' +
      '- **Instruction** technique et militaire du personnel du `SSM` et des autres unités/FAR.',
    tags: ['Santé Militaire', 'BSLS', 'Missions'],
  },
  {
    id: 'san5',
    question: '5. Quelles sont les missions des BMS ?',
    answer:
      'Les `BMS` sont des unités de **soutien santé**, chargés d’assurer la mobilisation et le **déploiement opérationnel** des hôpitaux médicochirurgicaux de campagne (`HMCC`). Ils sont composés d’une `CCS` et (03) Compagnies de soutien et mobilisation santé `CSMS`.\n\n' +
      '__En temps de paix__, ils assurent :\n' +
      '- **L’instruction militaire et technique** des caducées et la **formation des équipes d’hygiène** au profit des unités des F.A.R ;\n' +
      '- **Des actions sanitaires** de prévention, de dépistage radiographique et de dératisation, désinfection et désinsectisation.\n\n' +
      '__En temps de crise__, ils sont chargés de **déployer** leurs moyens de mobilisation pour le **soutien** des unités engagées, et pour **porter assistance aux populations sinistrées** en cas de catastrophes.\n\n' +
      'Par ailleurs, **en tout temps**, les `BMS` assurent des **missions à caractère humanitaire**.',
    tags: ['Santé Militaire', 'BMS', 'Missions'],
  },
  {
    id: 'san6',
    question: '6. Quelles sont les missions du 1°CHENIL des F.A.R et de son laboratoire de contrôle ? ==PRIF==',
    answer:
      'Le 1°chenil des F.A.R : ==PRIF==\n\n' +
      '- **Protection (canine) des installations** névralgiques des unités des F.A.R.\n' +
      '- **Reproduction** canine.\n' +
      '- **Intervenir** dans des situations de **catastrophes naturelles** et de **maintien de l’ordre** ;\n' +
      '- **Formation cynotechnique** des militaires de l’unité et ceux des F.A.R.\n\n' +
      'Il dispose par ailleurs d’un **Laboratoire de contrôle et de sécurité alimentaire**.',
    tags: ['Santé Militaire', '1°Chenil'],
  },
  {
    id: 'san7',
    question: '7. Quels sont Les Établissements De Formation du SS/FAR ?',
    answer:
      'En collaboration avec les facultés et instituts du Royaume, les établissements de formation du `SS/FAR` sont :\n\n' +
      '- __L’École Royale du Service de Santé Militaire__ : (`E.R.S.S.M`) assure la formation continue des officiers du `SSM` et celle des élèves officiers *(y compris ceux des pays frères et amis)* :\n' +
      '  • Médecins,\n' +
      '  • Pharmaciens,\n' +
      '  • Chirurgiens-dentistes,\n' +
      '  • Vétérinaires.\n\n' +
      '- __L’École Royale du Personnel Paramédical Lalla Meryem__ : (`E.R.P.P.L.M`) la formation initiale et continue des :\n' +
      '  • Élèves `ODR` infirmiers\n' +
      '  • `ODR`,',
    tags: ['Santé Militaire', 'Formation'],
  },
  {
    id: 'san8',
    question: '8. Qu’est-ce que les services déconcentrés du SS/FAR ?',
    answer:
      'Ce sont des **organismes sanitaires déconcentrés** rattachés aux différentes composantes des FAR, à savoir, `FA`, `GR`, `GE R`, `MR`, `FRA` et l’**Armée de Terre**. Ils relèvent **techniquement** de l’Inspection du `SS` et **administrativement** de leurs **corps d’emploi**.',
    tags: ['Santé Militaire', 'Services déconcentrés'],
  },
  {
    id: 'san9',
    question: '9. Qui ce que le Service Vétérinaire du SS/FAR ?',
    answer:
      'Le **service vétérinaire** est l’organe chargé du **maintien en condition** des animaux affectés à l’unité et du **suivi de l’hygiène alimentaire**.',
    tags: ['Santé Militaire', 'Service vétérinaire'],
  },
  {
    id: 'san10',
    question: '10. Quelle est la Mission Générale du SS/FAR ?',
    answer:
      'Elle consiste à assurer en toutes circonstances, le **soutien santé interarmées** de l’ensemble des structures des FAR.',
    tags: ['Santé Militaire', 'Missions'],
  },
  {
    id: 'san11',
    question: '11. Comment le SS/FAR assure le Soutien Des Forces ? ==SIMMCER==',
    answer:
      'Moyen mnémotechnique : ==SIMMCER==\n\n' +
      'Le `SS` assure, **dès le temps de paix** et **en toutes circonstances**, le soutien sanitaire des forces armées, couvrant les domaines de l’**hygiène**, de la **prévention**, de l’**expertise**, des **soins**, de l’**enseignement** et de la **recherche**. Il intervient également dans le soutien **vétérinaire**.',
    tags: ['Santé Militaire', 'Soutien des forces'],
  },
  {
    id: 'san12',
    question: '12. Quelles sont les Missions Extérieures du SS/FAR ?',
    answer:
      'Le service de santé assure des **missions à l’extérieur** du Royaume dans le cadre de :\n' +
      '- La **coopération bilatérale** avec des pays amis.\n' +
      '- Les opérations de maintien de la paix (`OMP`).\n' +
      '- Les **actions humanitaires** sous l’égide des **Nations Unies** ou d’autres **organismes internationaux**.',
    tags: ['Santé Militaire', 'Missions extérieures'],
  },
  {
    id: 'san13',
    question: '13. Quelles sont les autres Missions Subsidiaires du SS/FAR « autres missions » ? ==ERS==',
    answer:
      'Moyen mnémotechnique : ==ERS==\n\n' +
      '- **Enseignement** et la formation ;\n' +
      '- **Recherche** ;\n' +
      '- **Soutien vétérinaire**.',
    tags: ['Santé Militaire', 'Missions subsidiaires'],
  },
  {
    id: 'san14',
    question: '14. Quelle est le rôle du SSO ? « Comment est conçu le soutien santé en opérations »',
    answer:
      '- __En temps de paix__, le `SSO` a été **conçu** avec le maximum de **souplesse**, pour que son adaptation se fasse à tout moment **sans modification radicale** de ses structures.\n\n' +
      '- __En temps de crise__, le service de santé :\n' +
      '  • **Met en exécution** un **plan d’intervention sanitaire** adapté aux circonstances.\n' +
      '  • **Procède à l’unification** et la **standardisation** des moyens de secours.\n' +
      '  • **Assure l’évacuation** rapide des blessés vers les hôpitaux d’infrastructure et de campagne.',
    tags: ['Santé Militaire', 'SSO', 'Opérations'],
  },
  {
    id: 'san15',
    question: '15. Quels sont les Principes Fondamentaux D’organisation du soutien de santé en opérations ? « Quelle sont les nécessités à laquelle répond le concept du SSO ? »',
    answer:
      'Le **concept adopté** est fondé sur des principes qui répondent à la double nécessité de :\n' +
      '- **Assurer** une prise en charge médico-chirurgicale **précoce** et **continue**.\n' +
      '- **Éloigner** de la zone de combat le maximum de blessés en assurant un **conditionnement médical** au plutôt et des **évacuations sanitaires** systématiques.',
    tags: ['Santé Militaire', 'SSO', 'Principes'],
  },
  {
    id: 'san16',
    question: '16. Quelle est la structure du soutien sante en opérations ? « Comment est organisé le dispositif du SSO »',
    answer:
      'Le **dispositif de soutien** de santé en opérations est échelonné de l’avant vers l’arrière comme suit :\n' +
      '- **Élément sanitaire** au niveau de l’unité élémentaire type compagnie.\n' +
      '- **Groupe** de ramassage et de soin (`GRS`).\n' +
      '- **Poste** de secours.\n' +
      '- **Hôpital** médico chirurgical de compagne (`HMCC`).\n' +
      '- **Hôpitaux** d’infrastructure militaires (**niveau III et IV**).\n' +
      '- **Sections** avancées de **ravitaillement sanitaire**.\n' +
      '- **Dépôts** avancés de **ravitaillement sanitaire**.\n' +
      '- **Organe de commandement du SS des FAR** demeure intégré à État-Major de la Zone d’Opérations.',
    tags: ['Santé Militaire', 'SSO', 'Structure'],
  },
  {
    id: 'san17',
    question: '17. Quels sont les impératifs techniques et opérationnels du soutien de santé ?',
    answer:
      'Le `SSO` doit concilier entre des impératifs techniques et des nécessités d’ordre militaire et opérationnel.\n\n' +
      '__Impératifs d’ordre technique__ :\n' +
      'Traiter les blessés dans les meilleures conditions de sécurité, sans rupture ni dans l’espace, ni dans le temps :\n' +
      '- **Grace à l’emploi des moyens**\n' +
      '- **Dans les meilleurs délais**\n' +
      '- **Autant que possible à l’abri des risques**\n\n' +
      '__Nécessités d’ordre militaire et opérationnel__ :\n' +
      'En s’adaptant à la nature des opérations, aux caractéristiques, aux missions et à la mobilité tactique des forces à soutenir, il faut :\n' +
      '- **Éviter l’encombrement de la zone l’avant** pour assurer la liberté d’action des forces engagées.\n' +
      '- **Réaliser un dispositif** capable de suivre à tout instant la manœuvre décidée.',
    tags: ['Santé Militaire', 'SSO', 'Impératifs'],
  },
  {
    id: 'san18',
    question: '18. Sur quoi est fondée l’action du SS en opérations ? ==PTRMS==',
    answer:
      'Moyen mnémotechnique : ==PTRMS==\n\n' +
      '- **Précocité** des premiers soins d’urgence.\n' +
      '- **Triage** chirurgical rigoureux.\n' +
      '- **Rapidité** et efficacité des évacuations sanitaires.\n' +
      '- **Mobilité** des formations de campagne.\n' +
      '- **Souplesse** du dispositif de soutien santé.',
    tags: ['Santé Militaire', 'SSO', 'Action'],
  },
  {
    id: 'san19',
    question: '19. Quelles sont les actions du soutien sanitaire des forces en opérations ?',
    answer:
      '__Avant l’engagement__ : ==RM==\n' +
      '- **Recueil** de l’information sanitaire\n' +
      '- **Mise** en condition sanitaire des combattants\n\n' +
      '__Pendant l’engagement__ : ==PROM==\n' +
      '- **Prévention** sanitaire\n' +
      '- **Ravitaillement** et l’approvisionnement sanitaires\n' +
      '- **Opérations** de maintenance des matériels sanitaires\n' +
      '- **Mise** en œuvre des soins médicaux courants.\n\n' +
      '__Après l’engagement__ : ==SP==\n' +
      '- **Suivi** médical et médico-administratif du personnel engagé sur le théâtre d’opérations.\n' +
      '- **Participe** aux études du `RETEX`.',
    tags: ['Santé Militaire', 'SSO', 'Actions'],
  },
  {
    id: 'san20',
    question: '20. Quels sont les Principes Fondamentaux de la prise en charge des blessés ?',
    answer:
      '- **Médicalisation de l’avant** qui implique de porter au plus près des combattants les moyens mobiles, performants et adaptés aux conditions de l’engagement ;\n' +
      '- **Systématisation des évacuations sanitaires** précoces vers les hôpitaux de traitement définitif.',
    tags: ['Santé Militaire', 'Prise en charge'],
  },
  {
    id: 'san21',
    question: '21. Quels sont niveaux de prise en charge des blessés ?',
    answer:
      '- __Niveau 1__ : Traitement médical d’urgence réalisé par les **postes médicaux des unités** ;\n' +
      '- __Niveau 2__ : Traitement chirurgical mis en œuvre par les **Antennes Chirurgicales Avancées** (`ACA`) et les `HMCC` ;\n' +
      '- __Niveau 3__ : Traitement des blessés sur le théâtre dans une **formation hospitalière médico-chirurgicale**.\n' +
      '- __Niveau 4__ : Évacuations médicales stratégiques, Traitement définitif et Rééducation, pratiqués dans des hôpitaux spécialisés relevant des `CHU`.',
    tags: ['Santé Militaire', 'Prise en charge', 'Niveaux'],
  },
  {
    id: 'san22',
    question: '22. Quelles sont les règles de la mise en œuvre du SSO ? (Sur quoi s’appuie la mise en œuvre du SS en opération ?) ==SPF==',
    answer:
      'Moyen mnémotechnique : ==SPF==\n\n' +
      '- Le **Soutien sanitaire est une responsabilité nationale** : par la mise en œuvre d’une chaîne nationale ou s’intégrer à une organisation multinationale ou au sein d’une coalition de circonstance.\n' +
      '- La **Prise en charge des blessés** doit être continue dans l’espace/temps ;\n' +
      '- Le **Fonctionnement de la chaîne/SSO** doit concilier **les impératifs techniques** et les **nécessités d’ordre militaire**.',
    tags: ['Santé Militaire', 'SSO', 'Mise en œuvre'],
  },
  {
    id: 'san23',
    question: '23. Quelles sont les Actions Constitutives du SSO en phase classique ? ==RTÉTÉ==',
    answer:
      'Moyen mnémotechnique : ==RTÉTÉ==\n\n' +
      '**Les opérations à accomplir** par la chaîne santé pour assurer le soutien des forces, comprennent :\n' +
      '- **Ramassage**\n' +
      '- **Triage**\n' +
      '- **Évacuation primaire**\n' +
      '- **Traitement** dans des formations sanitaires de campagne\n' +
      '- **Évacuation secondaire** vers les hôpitaux d’infrastructure civils ou militaires',
    tags: ['Santé Militaire', 'SSO', 'Actions constitutives'],
  },
  {
    id: 'san24',
    question: '24. Quelles sont les organes responsables du Ramassage ?',
    answer:
      'Le **ramassage** est confié aux `GRS` (**Groupe de ramassage et soins**) de la `GU` ou du **Sous-Secteurs** et aux `GRE` (**Groupe de ramassage et évacuation**) donnés en renforcement par les `BMS` aux unités engagées.',
    tags: ['Santé Militaire', 'Ramassage'],
  },
  {
    id: 'san25',
    question: '25. Quelles sont les différentes phases du ramassage ?',
    answer:
      'Le ramassage va de la relève du blessé jusqu’à son arrivée au centre de triage :\n' +
      '- Relève.\n' +
      '- Transport au `PS`.\n' +
      '- Passage au `PS`.',
    tags: ['Santé Militaire', 'Ramassage'],
  },
  {
    id: 'san26',
    question: '26. Expliquer la relève ?',
    answer:
      'Le plus vite possible, le blessé est mis à l’abri et reçoit les premiers soins de secourisme.',
    tags: ['Santé Militaire', 'Ramassage'],
  },
  {
    id: 'san27',
    question: '27. Par quels moyens s’effectue le transport au poste de secours ?',
    answer:
      'Il s’effectue, aussitôt après la **relève avec les véhicules sanitaires (ou tout autre)** de la formation à laquelle les blessés appartiennent.',
    tags: ['Santé Militaire', 'Ramassage'],
  },
  {
    id: 'san28',
    question: '28. Définir un Poste de secours PS ?',
    answer:
      '- Le `P.S` est le **premier maillon** de la chaîne d’évacuation où.\n' +
      '- Le **blessé** reçoit les **premiers soins en milieu médical**.',
    tags: ['Santé Militaire', 'Poste de secours'],
  },
  {
    id: 'san29',
    question: '29. Définir le Triage du SSO ?',
    answer:
      'Le triage médico-chirurgical consiste à **classer les blessés** en fonction de l’urgence du traitement à pratiquer et à les **mettre en condition d’évacuation**. Il repose sur les **délais préopératoires** et sur l’éloignement du théâtre d’opérations.',
    tags: ['Santé Militaire', 'Triage'],
  },
  {
    id: 'san30',
    question: '30. Quel est le procédé de triage des blessés ?',
    answer:
      '- Le triage qui commence au plus tôt dès la relève du blessé, **s’effectue dans la section de triage de l’hôpital de campagne**.\n' +
      '- À ce niveau, le blessé subit un examen médico chirurgical qui permet de faire le bilan clinique des lésions et **de classer le blessé en catégories d’urgence**.',
    tags: ['Santé Militaire', 'Triage'],
  },
  {
    id: 'san31',
    question: '31. Quelles sont Catégories d’urgence ?',
    answer:
      '- __Les urgences absolues (UA)__ : représentent !!30%!! des urgences et comprennent les extrêmes urgences et les premières urgences ;\n' +
      '- __Les urgences relatives (UR)__ : représentent !!70%!! et comprennent les blessés classés en 2èmes et 3èmes urgences.',
    tags: ['Santé Militaire', 'Triage', 'Catégories d’urgence'],
  },
  {
    id: 'san32',
    question: '32. Qu’est-ce que Les évacuations sanitaires (EVASAN) ?',
    answer:
      'Ce sont des transferts de blessés entre **formations de prise en charge thérapeutique**, effectués **sous surveillance médicale ou paramédicale**, après une mise en condition adaptée au moyen de transport retenu.',
    tags: ['Santé Militaire', 'EVASAN'],
  },
  {
    id: 'san33',
    question: '33. Quels sont les catégories des évacuations sanitaires ?',
    answer:
      '__Les évacuations sanitaires tactiques__ :\n' +
      '- **Réalisées** dans les limites géographiques du théâtre d’opérations.\n' +
      '- **Permettent** d’acheminer les blessés d’un `PS` à un `CT` et de ceux-ci vers un échelon de traitement en vue d’une évacuation stratégique.\n' +
      '- **Empruntent** la voie de surface, maritime et/ou aérienne.\n\n' +
      '__Les évacuations sanitaires stratégiques__ :\n' +
      '- **Exécutées** à partir du théâtre d’opérations vers la zone d’intérieure.\n' +
      '- **Effectuées exclusivement** par voie aérienne lorsqu’elles s’adressent à des blessés non traités sur le théâtre (`EVASAN primaires`) ou à des blessés traités sur le théâtre et évacués précocement (`EVASAN secondaires précoces`).\n' +
      '- **Peuvent** aussi s’effectuer, dans les autres cas, par voie de surface ou maritime.',
    tags: ['Santé Militaire', 'EVASAN'],
  },
  {
    id: 'san34',
    question: '34. Quelle est la différence entre l’évacuation primaire et l’évacuation secondaire ?',
    answer:
      '- L’évacuation **primaire** s’effectue par **voie aérienne** entre les groupes sanitaires (`GRS`) et l’hôpital de campagne.\n' +
      '- L’évacuation **secondaire** s’effectue par **voie aérienne, maritime ou routière**, entre l’hôpital de campagne et l’hôpital d’infrastructure.',
    tags: ['Santé Militaire', 'EVASAN'],
  },
  {
    id: 'san35',
    question: '35. Le traitement ?',
    answer:
      'Les blessés sont dirigés vers une formation de traitement **correspondant au degré d’urgence de leurs blessures**.\n' +
      '- Les **formations de traitement de la zone des combats** prennent en charge des **blessés les plus urgents**.\n' +
      '- Au niveau **du secteur ou sous-secteur**, les moyens de traitement permettent la prise en charge des **blessés ne pouvant pas être évacués sur l’infrastructure** en raison de la brièveté de leurs délais préopératoires ou de l’insuffisance de moyens d’évacuation ;\n' +
      '- Les **méthodes de traitement et les procédures opératoires** sont **standardisées**, afin d’assurer la continuité de traitement.',
    tags: ['Santé Militaire', 'Traitement'],
  },
];

fs.writeFileSync('scripts/sante_cards_clean.json', JSON.stringify(cards, null, 2), 'utf8');
console.log(`Generated ${cards.length} formatted Santé Militaire cards.`);

if (process.argv.includes('--inject')) {
  let demo = fs.readFileSync('src/data/demoData.ts', 'utf8');
  if (!demo.includes("createCardItem(\"san1\", 'deck-sante'")) {
    const eol = demo.includes('\r\n') ? '\r\n' : '\n';
    const marker = `];${eol}${eol}export const INITIAL_SETTINGS`;
    const idx = demo.indexOf(marker);
    if (idx === -1) throw new Error('Marker not found in demoData.ts');
    const header =
      `  // ============================================================${eol}` +
      `  // --- SANTE MILITAIRE (${cards.length} cartes) ---${eol}` +
      `  // ============================================================${eol}${eol}`;
    const lines = cards
      .map(
        (c) =>
          `  createCardItem(${JSON.stringify(c.id)}, 'deck-sante', ${JSON.stringify(c.question)}, ${JSON.stringify(c.answer)}, ${JSON.stringify(c.tags)}),`
      )
      .join(eol);
    demo = demo.slice(0, idx) + eol + header + lines + eol + demo.slice(idx);
    fs.writeFileSync('src/data/demoData.ts', demo, 'utf8');
    console.log(`Injected ${cards.length} Santé Militaire cards into src/data/demoData.ts`);
  }
}
