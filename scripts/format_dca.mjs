import fs from 'fs';

const cards = [
  // CHAPITRE I : PRINCIPES ET RÈGLES DE BASE
  {
    id: 'dca1',
    question: 'Q1 : Définition : DIH et DCA (définition du CICR et ambition du DIH).',
    answer:
      '- **Deux termes** : le **Droit International Humanitaire** (`DIH`) et le **Droit des Conflits Armés** (`DCA`). L’`ONU` utilise de préférence le terme `DCA`.\n\n' +
      '- __Définition du CICR (DIH)__ :\n' +
      '  Ensemble des **règles internationales**, d’origine conventionnelle ou coutumière, spécialement destinées à régler les **problèmes humanitaires** découlant directement des conflits armés *(internationaux ou non)*, et qui !!restreignent le droit des parties!! d’utiliser les méthodes et moyens de guerre de leur choix.\n\n' +
      '- __Ambition du DIH__ :\n' +
      '  ++Atténuer les souffrances++ des victimes au pouvoir de l’ennemi *(blessés, malades, prisonniers de guerre)* et ++protéger les personnes++ qui ne participent pas à l’usage de la force, surtout la **population civile**.',
    tags: ['DCA', 'Chapitre I', 'Définition'],
  },
  {
    id: 'dca2',
    question: 'Q2 : Quelles sont les étapes historiques du droit humanitaire ?',
    answer:
      '- !!1859!! : **Henri Dunant** est horrifié par les blessés abandonnés après la bataille de **Solferino**, et la **Croix-Rouge** est créée en !!1863!! ;\n' +
      '- !!Août 1864!! : la **première convention de Genève** améliore le sort des militaires blessés en campagne ;\n' +
      '- !!1868!! : la **déclaration de Saint-Pétersbourg** interdit les !!balles explosives!! ;\n' +
      '- !!1899!! : !!26 États!! adoptent à **La Haye** le règlement sur les lois et coutumes de la guerre sur terre et sur mer, complété en !!1907!! ;\n' +
      '- **Après la 1re guerre mondiale** : règles de la guerre aérienne (!!1923!!) et **protocole de Genève** de !!1925!! interdisant les !!armes chimiques et bactériologiques!! ;\n' +
      '- **Après la 2e guerre mondiale** : adoption des !!4 conventions de Genève!! (!!août 1949!!), puis des **protocoles additionnels** de !!1977!!.\n\n' +
      '*Remarque : Le cours date les conventions sur les armes classiques de 1977 ; d’autres sources citent 1980 (à confirmer avec l’instructeur).*',
    tags: ['DCA', 'Chapitre I', 'Historique'],
  },
  {
    id: 'dca3',
    question: 'Q3 : Quels sont les textes en vigueur du DCA ?',
    answer:
      'Le `DCA` est une branche du **droit des gens**. Il comprend !!27 conventions internationales!! totalisant !!1 115 articles!!, réparties en **2 blocs** :\n' +
      '- Le __droit de Genève__ ;\n' +
      '- Le __droit de La Haye__.\n\n' +
      '- Quand plusieurs traités traitent de la même question, ce sont les !!mesures les plus contraignantes!! qui s’appliquent.\n' +
      '- Quand un domaine n’est pas réglementé, les principes jouent : le bombardement d’un **objectif militaire** est licite, l’anéantissement d’une agglomération sans distinction !!ne l’est pas!!.',
    tags: ['DCA', 'Chapitre I', 'Textes'],
  },
  {
    id: 'dca4',
    question: 'Q4 : Qu’est-ce que le droit de Genève ? ==RESPECTÉES, PROTÉGÉES, TRAITÉES HUMAINEMENT==',
    answer:
      'Le **droit de Genève** repose sur les !!4 conventions du 12 août 1949!! et les !!2 protocoles additionnels du 10 juin 1977!! :\n' +
      '- **1re et 2e conventions** : protègent les **blessés, malades et naufragés** ;\n' +
      '- **3e convention** : protège les **prisonniers de guerre** ;\n' +
      '- **4e convention** : protège les **civils** ;\n' +
      '- **Protocole I** : conflits **internationaux** ;\n' +
      '- **Protocole II** : conflits **non internationaux**.\n\n' +
      '==À RETENIR== : Les personnes hors de combat et celles qui ne participent pas aux hostilités doivent être ++RESPECTÉES++, ++PROTÉGÉES++ et ++TRAITÉES HUMAINEMENT++.',
    tags: ['DCA', 'Chapitre I', 'Droit de Genève'],
  },
  {
    id: 'dca5',
    question: 'Q5 : Qu’est-ce que le droit de La Haye ? ==T – M – A – N – A==',
    answer:
      'Moyen mnémotechnique (5 parties) : ==T – M – A – N – A== (*Terre et généralités, Mer, Air, Neutralité, Armes*)\n\n' +
      'Le **droit de La Haye** comprend !!21 traités!! (!!1868 à 1980!!) qui fixent les **droits et devoirs des belligérants** dans la conduite des opérations. Les belligérants n’ont !!pas un choix illimité!! des moyens de nuire à l’ennemi :\n' +
      '- **Principe de discrimination** : laisser les non-combattants hors d’atteinte et n’attaquer que des **objectifs militaires** ;\n' +
      '- **Principe de proportionnalité** : sont proscrites les armes et méthodes qui causent des !!souffrances excessives!!.',
    tags: ['DCA', 'Chapitre I', 'Droit de La Haye'],
  },
  {
    id: 'dca6',
    question: 'Q6 : Quelle est la différence entre le droit de Genève et le droit de La Haye ?',
    answer:
      '- __Droit de Genève__ : ++protège les personnes++ *(blessés, naufragés, prisonniers de guerre et civils)* ;\n' +
      '- __Droit de La Haye__ : **régit la conduite des hostilités**, c’est-à-dire les **moyens et méthodes de combat**.',
    tags: ['DCA', 'Chapitre I', 'Comparaison'],
  },

  // CHAPITRE II : DÉFINITIONS DE BASE
  {
    id: 'dca7',
    question: 'Q7 : Comment définit-on le combattant ? ==C – S – A – L==',
    answer:
      'Moyen mnémotechnique : ==C – S – A – L==\n\n' +
      'À l’exception du **personnel sanitaire et religieux**, le **combattant** est un individu appartenant à une force armée, milice ou corps de volontaires *(y compris les mouvements de résistance organisés)* qui remplit **toutes** les conditions suivantes :\n' +
      '- Avoir à sa tête un **Chef responsable** de ses subordonnés ;\n' +
      '- Avoir un **Signe distinctif** reconnaissable à distance ;\n' +
      '- Porter les **Armes ouvertement** ;\n' +
      '- Se conformer aux **Lois et coutumes de la guerre**.\n\n' +
      '- Il est !!interdit de recruter!! des personnes de !!moins de 15 ans!!.\n' +
      '- Un combattant qui se rend a droit au ++statut de prisonnier de guerre++.',
    tags: ['DCA', 'Chapitre II', 'Combattant'],
  },
  {
    id: 'dca8',
    question: 'Q8 : Comment définit-on la personne civile ?',
    answer:
      'La **personne civile** est un individu qui **n’est pas un combattant**.\n\n' +
      'En cas de !!doute!! sur le statut d’une personne, celle-ci est ++considérée comme civile++.',
    tags: ['DCA', 'Chapitre II', 'Personne civile'],
  },
  {
    id: 'dca9',
    question: 'Q9 : Quelles sont les personnes protégées ?',
    answer:
      'Sont des **personnes protégées** :\n' +
      '- Les **blessés, malades et naufragés** ayant cessé le combat ;\n' +
      '- Les **prisonniers de guerre** ;\n' +
      '- Les **civils** au pouvoir d’une partie adverse ;\n' +
      '- Le **personnel sanitaire et religieux** ;\n' +
      '- Les **parlementaires** ;\n' +
      '- Le **personnel de la protection civile** ;\n' +
      '- Le **personnel affecté aux biens culturels**.',
    tags: ['DCA', 'Chapitre II', 'Personnes protégées'],
  },
  {
    id: 'dca10',
    question: 'Q10 : Comment définit-on l’objectif militaire ?',
    answer:
      'Est un **objectif militaire** tout bien qui, par sa **nature**, son **emplacement**, son **but** ou son **usage**, contribue effectivement à l’action militaire et dont la destruction totale ou partielle, la capture ou la neutralisation, dans les circonstances du moment, offre un **avantage militaire certain**.\n\n' +
      'Les !!civils!! qui se trouvent à l’intérieur d’un objectif militaire !!partagent le danger!! auquel il est exposé.',
    tags: ['DCA', 'Chapitre II', 'Objectif militaire'],
  },
  {
    id: 'dca11',
    question: 'Q11 : Comment définit-on les biens civils ?',
    answer:
      'Sont des **biens civils** tous les biens qui **ne sont pas des objectifs militaires**.\n\n' +
      'Ils ne doivent être l’objet !!ni d’attaques, ni de représailles!!.',
    tags: ['DCA', 'Chapitre II', 'Biens civils'],
  },
  {
    id: 'dca12',
    question: 'Q12 : Que sont les biens culturels et quel est leur régime de protection ?',
    answer:
      'Les **biens culturels** sont les biens meubles ou immeubles constituant le **patrimoine culturel de l’humanité**, quels que soient leur origine et leur propriétaire : *monuments historiques, œuvres d’art, lieux de culte, sites archéologiques, musées, bibliothèques et archives*.\n\n' +
      '- Les parties doivent les ++respecter et les sauvegarder++ ; le !!pillage, le vol, le vandalisme et les représailles!! sont interdits ;\n' +
      '- Une dérogation n’est possible qu’en cas de **nécessité militaire**, sur décision d’un commandant d’une formation au moins égale à une __division__ ;\n' +
      '- Ils sont signalés par un **signe distinctif spécial**.',
    tags: ['DCA', 'Chapitre II', 'Biens culturels'],
  },
  {
    id: 'dca13',
    question: 'Q13 : Qu’est-ce que le crime contre l’humanité ?',
    answer:
      'Le **crime contre l’humanité** est commis dans le cadre d’une !!attaque généralisée et systématique!! dirigée contre une **population civile**, en raison de son appartenance nationale, politique, ethnique, raciale ou religieuse.\n\n' +
      '**Actes** : *assassinat, extermination, réduction en esclavage, expulsion, emprisonnement, torture, viol, persécutions et autres actes inhumains*.',
    tags: ['DCA', 'Chapitre II', 'Crime contre l’humanité'],
  },
  {
    id: 'dca14',
    question: 'Q14 : Qu’est-ce que le crime de guerre ?',
    answer:
      'Les **crimes de guerre** sont les !!infractions graves aux conventions de Genève de 1949!! et les **violations des lois ou coutumes de la guerre**.\n\n' +
      '- __Infractions graves__ : homicide intentionnel, torture, grandes souffrances, destructions non justifiées par la nécessité militaire, contrainte de servir dans les forces ennemies, privation d’un procès équitable, déportation ou détention illégale, prise d’otages ;\n' +
      '- __Violations des lois de la guerre__ : armes causant des maux superflus, destruction sans motif, attaque de lieux non défendus, atteinte aux biens culturels et pillage.',
    tags: ['DCA', 'Chapitre II', 'Crime de guerre'],
  },

  // CHAPITRE III : OBLIGATIONS ET RESPONSABILITÉS
  {
    id: 'dca15',
    question: 'Q15 : Comment qualifie-t-on les conflits (critères du Protocole II) ? ==A – T – O==',
    answer:
      '- __Conflit international__ : oppose deux États. Les partisans ont le statut de **combattant** s’ils portent ouvertement les armes ; le **mercenaire** n’est !!ni combattant ni prisonnier de guerre!!.\n' +
      '- __Conflit interne__ : distinguer le **maintien de l’ordre** *(régi par le droit interne)* du **conflit armé**.\n\n' +
      '- __Critères du Protocole II__ : ==A – T – O==\n' +
      '  S’applique si le conflit se déroule dans un pays signataire et oppose les forces armées de l’État à des forces dissidentes ayant :\n' +
      '  • Une **Autorité responsable** ;\n' +
      '  • Le contrôle d’une partie du **Territoire** ;\n' +
      '  • La capacité de mener des **Opérations militaires continues et concertées**.',
    tags: ['DCA', 'Chapitre III', 'Qualification des conflits'],
  },
  {
    id: 'dca16',
    question: 'Q16 : Quelles sont les règles sur les moyens et méthodes de combat (perfidie vs ruses) ?',
    answer:
      '- Il est !!interdit!! d’employer des armes causant des **souffrances inutiles** ou des **maux superflus** ;\n' +
      '- La !!perfidie est interdite!! : feindre de négocier ou de se rendre, d’être blessé ou malade, d’avoir le statut de civil ou un statut privilégié *(neutre, Croix-Rouge, `ONU`)* ;\n' +
      '- Les ++ruses de guerre sont licites++ : *camouflage, leurre, faux renseignement* ;\n' +
      '- Il est !!interdit!! de massacrer un prisonnier, de tirer sur un pilote éjecté et de torturer, **même un espion**.',
    tags: ['DCA', 'Chapitre III', 'Moyens et méthodes'],
  },
  {
    id: 'dca17',
    question: 'Q17 : Quelles sont les interdictions pour la protection des populations civiles ?',
    answer:
      'Il est !!interdit!! de :\n' +
      '- **Répandre la terreur** ;\n' +
      '- **Attaquer sans discrimination** ;\n' +
      '- Pratiquer des **représailles** ;\n' +
      '- Utiliser la **famine** ;\n' +
      '- Utiliser des civils comme **boucliers humains** ;\n' +
      '- Prendre des **otages** ;\n' +
      '- **Menacer** de commettre ces actes.',
    tags: ['DCA', 'Chapitre III', 'Population civile'],
  },
  {
    id: 'dca18',
    question: 'Q18 : Que sont les biens indispensables à la survie de la population ?',
    answer:
      'Les **biens indispensables** à la survie de la population sont :\n' +
      '- Les **denrées alimentaires** ;\n' +
      '- Les **terres agricoles** et **récoltes** ;\n' +
      '- Le **bétail** ;\n' +
      '- Les **installations d’eau potable et d’irrigation**.\n\n' +
      'L’autorité militaire peut en réquisitionner une partie pour ses forces, mais !!sans provoquer de famine!!.',
    tags: ['DCA', 'Chapitre III', 'Biens indispensables'],
  },
  {
    id: 'dca19',
    question: 'Q19 : Quel est le régime des installations contenant des forces dangereuses ?',
    answer:
      'Les **centrales nucléaires**, les **centrales électriques**, les **barrages** et les **digues** sont ++protégés contre les attaques et les représailles++.\n\n' +
      'Cette protection !!cesse!! s’ils servent d’**appui aux opérations militaires**.',
    tags: ['DCA', 'Chapitre III', 'Forces dangereuses'],
  },
  {
    id: 'dca20',
    question: 'Q20 : Quelle est la protection des biens culturels et des lieux de culte ?',
    answer:
      'Ils sont ++protégés contre la destruction et le pillage++, tant qu’ils **ne servent pas directement à l’effort de guerre**.',
    tags: ['DCA', 'Chapitre III', 'Biens culturels'],
  },
  {
    id: 'dca21',
    question: 'Q21 : Que sont les zones protégées et les localités non défendues ?',
    answer:
      '- __Zones protégées__ : les **zones sanitaires, neutralisées et démilitarisées** sont créées d’un **commun accord** entre les belligérants.\n\n' +
      '- __Localité non défendue__ *(Protocole I)* : une partie peut la déclarer **unilatéralement**, à !!4 conditions!! :\n' +
      '  • **Évacuer** les combattants et le matériel mobile ;\n' +
      '  • Ne faire **aucun usage hostile** des installations militaires fixes ;\n' +
      '  • Ne commettre **aucune agression** contre l’adversaire ;\n' +
      '  • N’y mener **aucune activité de soutien militaire**.\n\n' +
      '- Les **hôpitaux** sont ++protégés++ s’ils sont **identifiables** et ne servent pas à agir contre l’adversaire.',
    tags: ['DCA', 'Chapitre III', 'Zones protégées'],
  },
  {
    id: 'dca22',
    question: 'Q22 : Quels sont les droits du blessé, du malade et du naufragé ?',
    answer:
      '- Ils doivent être ++traités avec humanité et sans discrimination++ ; le !!seul critère de priorité!! est l’**urgence médicale** ;\n' +
      '- Il est !!interdit!! de les massacrer, de les torturer ou d’exercer sur eux des représailles, à condition qu’ils **s’abstiennent de tout acte hostile** ;\n' +
      '- Leur identité est transmise à l’**Agence Centrale de Recherches** à **Genève**.',
    tags: ['DCA', 'Chapitre III', 'Blessés et malades'],
  },
  {
    id: 'dca23',
    question: 'Q23 : Quel est le statut des organisations sanitaires ?',
    answer:
      '- Le **personnel sanitaire** reste ++non combattant++, même s’il porte des **armes légères** pour sa défense ou celle des blessés ;\n' +
      '- Capturé, il n’est **pas prisonnier de guerre**, mais il bénéficie de **tous les avantages de ce statut** ;\n' +
      '- Les **hôpitaux, unités et transports sanitaires** sont ++protégés++ s’ils servent **exclusivement à des fins sanitaires** et sont **identifiés**.',
    tags: ['DCA', 'Chapitre III', 'Organisations sanitaires'],
  },
  {
    id: 'dca24',
    question: 'Q24 : Quel est le statut du prisonnier de guerre ?',
    answer:
      'Le statut est fixé par la !!3e convention de Genève (1949)!! : il règle le **statut**, les **conditions de captivité** et la **libération**.\n\n' +
      'Il !!ne s’applique pas aux conflits internes!!, sauf **accord explicite** entre les belligérants.',
    tags: ['DCA', 'Chapitre III', 'Prisonnier de guerre'],
  },
  {
    id: 'dca25',
    question: 'Q25 : Quelles sont les règles de captivité et de libération du prisonnier de guerre ?',
    answer:
      '- Doit être ++traité avec humanité++ et son **honneur respecté** ; la !!torture, la contrainte et l’exposition à la curiosité publique!! sont interdites ;\n' +
      '- Ne peut pas être astreint à un **travail militaire** : le !!déminage est interdit!!, les **sous-officiers** ne font que de la **surveillance** et les **officiers** ne sont **pas obligés de travailler** ;\n' +
      '- L’**évasion** est admise ; les sanctions judiciaires relèvent d’un **tribunal militaire** ;\n' +
      '- Les **grands blessés et malades** peuvent être libérés ; sinon le prisonnier est **rapatrié après les hostilités actives**.',
    tags: ['DCA', 'Chapitre III', 'Prisonnier de guerre'],
  },
  {
    id: 'dca26',
    question: 'Q26 : Comment est protégée la population civile (catégories exposées et journalistes) ?',
    answer:
      'La !!4e convention!! impose un **traitement humain**, une **protection contre la violence** et le **maintien des liens familiaux**.\n\n' +
      '- **Catégories particulièrement exposées** : l’**étranger**, la **femme**, l’**enfant** et le **journaliste** ;\n' +
      '- Le **journaliste** est un **civil sans garanties spécifiques** ;\n' +
      '- Le **correspondant de guerre accrédité** est considéré comme **prisonnier de guerre** s’il est capturé.',
    tags: ['DCA', 'Chapitre III', 'Population civile'],
  },
  {
    id: 'dca27',
    question: 'Q27 : Quelles sont les règles du régime d’occupation ?',
    answer:
      '- L’occupation !!n’est pas une annexion!! : il n’y a **aucun transfert de souveraineté**, et l’occupant doit assurer l’**ordre public** ;\n' +
      '- Les **déplacements de population** ne sont possibles que pour des **impérieuses nécessités** ; l’occupant doit assurer le **ravitaillement** et peut interner ;\n' +
      '- Les **réquisitions** donnent lieu à **indemnisation** ; l’occupant maintient **fonctionnaires, magistrats, services de santé et protection civile**.',
    tags: ['DCA', 'Chapitre III', 'Occupation'],
  },

  // CHAPITRE IV : CONDUITE DES OPÉRATIONS
  {
    id: 'dca28',
    question: 'Q28 : Que sont les règles d’engagement (ROE) ? ==EXAMEN 2024==',
    answer:
      '==EXAMEN 2024==\n\n' +
      'Les **règles d’engagement** (`ROE`) sont des instructions élaborées par l’**autorité politique ou militaire compétente** afin de définir les **circonstances et limitations de l’emploi de la force** par ses forces armées, pour initier et/ou continuer l’engagement armé face à d’autres forces.\n\n' +
      '- Elles imposent des limitations **légales, politiques et militaires** ;\n' +
      '- Elles fixent des **procédures** et non des méthodes tactiques *(garde des `QG`, escortes, patrouilles, points de contrôle)* ;\n' +
      '- Elles donnent au chef l’assurance de **respecter le `DCA`** et expriment la volonté des autorités politiques.\n\n' +
      '==À RETENIR== : Chaque individu conserve la ++LÉGITIME DÉFENSE INDIVIDUELLE++, et chaque commandant le devoir de ++LÉGITIME DÉFENSE COLLECTIVE++.',
    tags: ['DCA', 'Chapitre IV', 'ROE', 'EXAMEN 2024'],
  },
  {
    id: 'dca29',
    question: 'Q29 : Que sont les règles de comportement et quelle est leur différence avec les ROE ? ==EXAMEN 2024==',
    answer:
      '==EXAMEN 2024==\n\n' +
      'Les **règles de comportement** fixent le comportement à adopter vis-à-vis :\n' +
      '- Des **autorités politiques, religieuses et coutumières locales** ;\n' +
      '- De la **population** *(traditions, coutumes, croyances)* ;\n' +
      '- Des **représentants des médias**.\n\n' +
      '- __Différence__ :\n' +
      '  • Les `ROE` encadrent l’**usage de la force** ;\n' +
      '  • Les **règles de comportement** encadrent les **relations** avec la population, les autorités locales et les médias.',
    tags: ['DCA', 'Chapitre IV', 'Règles de comportement', 'EXAMEN 2024'],
  },
  {
    id: 'dca30',
    question: 'Q30 : Comment s’applique le DCA dans le travail en état-major ?',
    answer:
      'Le **chef** :\n' +
      '- Donne des missions **conformes au droit de la guerre** ;\n' +
      '- Prend des **précautions** pour limiter les pertes et dommages ;\n' +
      '- **Concilie nécessité militaire et exigences humanitaires** ;\n' +
      '- **Contrôle** l’exécution de la mission.\n\n' +
      'La **nécessité militaire** !!n’est pas un principe absolu!! qui permettrait des infractions.',
    tags: ['DCA', 'Chapitre IV', 'État-major'],
  },
  {
    id: 'dca31',
    question: 'Q31 : Quels sont les trois principes de la conduite des opérations ?',
    answer:
      '- **Discrimination** : toujours distinguer les civils des combattants et les biens civils des objectifs militaires, et n’attaquer que des **objectifs désignés et identifiés** ;\n' +
      '- **Proportionnalité** : s’abstenir de toute attaque qui causerait incidemment des !!pertes civiles excessives!! par rapport à l’**avantage militaire concret et direct** attendu ;\n' +
      '- **Préservation** : veiller constamment à ++épargner la population et les biens civils++, prendre toutes les précautions pratiquement possibles et choisir le mode d’action le moins dangereux pour les civils *(le renseignement permet de vérifier les objectifs)*.',
    tags: ['DCA', 'Chapitre IV', 'Principes'],
  },
  {
    id: 'dca32',
    question: 'Q32 : Comment s’exerce la répression des violations du DCA ?',
    answer:
      '- Face à une **infraction grave**, l’État la fait sanctionner par ses **propres tribunaux** ou veille à ce que l’auteur soit traduit devant une **juridiction étrangère ou internationale** ;\n' +
      '- **Trois types d’infractions** : crimes **contre la paix** *(guerre d’agression)*, **contre l’humanité** et **de guerre** ;\n' +
      '- Le **commandant** est !!responsable!! s’il **ordonne l’infraction** ou s’il **ne réagit pas** à celle qui va se commettre ;\n' +
      '- La **prescription** des crimes de guerre est contestée par une partie importante de la communauté internationale.',
    tags: ['DCA', 'Chapitre IV', 'Répression'],
  },

  // CHAPITRE V : MOUVEMENT CROIX-ROUGE / CROISSANT-ROUGE
  {
    id: 'dca33',
    question: 'Q33 : Présentation du Mouvement de la Croix-Rouge et du Croissant-Rouge.',
    answer:
      'Né en !!1863!!, le Mouvement est **laïque et universel** ; il cherche à **humaniser la guerre** et agit aussi lors de **catastrophes naturelles**.\n\n' +
      '- Il comprend : le `CICR`, les **sociétés nationales** et la **Ligue**, dont les sièges sont à **Genève** ;\n' +
      '- La **Conférence internationale**, organe suprême, se réunit !!tous les 4 ans!!.',
    tags: ['DCA', 'Chapitre V', 'Mouvement'],
  },
  {
    id: 'dca34',
    question: 'Q34 : Quels sont les sept principes fondamentaux du Mouvement ? ==H – I – N – I – V – U – U==',
    answer:
      'Moyen mnémotechnique : ==H – I – N – I – V – U – U==\n\n' +
      '- **Humanité** : prévenir et alléger les souffrances humaines ;\n' +
      '- **Impartialité** : aucune distinction ; on secourt selon l’**urgence de la détresse** ;\n' +
      '- **Neutralité** : ne pas prendre part aux hostilités ni aux controverses politiques, raciales, religieuses ou idéologiques ;\n' +
      '- **Indépendance** : les sociétés nationales conservent leur **autonomie** ;\n' +
      '- **Volontariat** : secours volontaire et désintéressé ;\n' +
      '- **Unité** : il n’y a qu’!!une seule société par pays!! ;\n' +
      '- **Universalité** : toutes les sociétés ont des **droits égaux** et le **devoir de s’entraider**.',
    tags: ['DCA', 'Chapitre V', 'Principes fondamentaux'],
  },
  {
    id: 'dca35',
    question: 'Q35 : Quel est le statut du CICR ?',
    answer:
      'Le `CICR` a été fondé en !!1863!! à **Genève** par **Henry Dunant** et quatre autres Genevois.\n\n' +
      'C’est une **institution privée suisse**, **indépendante** et **apolitique**, dont tous les membres sont **suisses** (*mononationalité*) : cela garantit son **indépendance** et sa **confidentialité**.',
    tags: ['DCA', 'Chapitre V', 'CICR'],
  },
  {
    id: 'dca36',
    question: 'Q36 : Quelles sont la mission et la règle de discrétion du CICR ?',
    answer:
      '- Assure la ++protection et l’assistance++ des victimes *(prisonniers de guerre, détenus, blessés et civils)* ; il **visite les détenus** ;\n' +
      '- Veille à l’application des **conventions de 1949**, les développe et les diffuse, et **reconnaît les sociétés nationales** ;\n' +
      '- Il agit dans la **discrétion** et s’interdit d’!!accuser publiquement!! ; l’++accès aux détenus++ prime sur toute autre considération.',
    tags: ['DCA', 'Chapitre V', 'CICR'],
  },
  {
    id: 'dca37',
    question: 'Q37 : Quel est le rôle de la Ligue ?',
    answer:
      'La **Ligue** est la **fédération des sociétés nationales**, avec siège à **Genève**.\n\n' +
      'Elle encourage et facilite leur action et ++coordonne les secours aux victimes de catastrophes++.',
    tags: ['DCA', 'Chapitre V', 'Ligue'],
  },
  {
    id: 'dca38',
    question: 'Q38 : Que prévoit l’Accord CICR – Ligue du 20 octobre 1989 ?',
    answer:
      '- En cas de **conflit armé** : la direction de l’action internationale revient au `CICR` ;\n' +
      '- En **temps de paix** et lors de **catastrophes** : la **Ligue** coordonne les secours ;\n' +
      '- Dans les situations exigeant une **institution neutre et indépendante** : la direction revient au `CICR`.',
    tags: ['DCA', 'Chapitre V', 'Accord CICR-Ligue'],
  },
  {
    id: 'dca39',
    question: 'Q39 : Que sont les sociétés nationales (Croix-Rouge / Croissant-Rouge) ?',
    answer:
      '- Elles sont présentes dans !!193 pays!! ; on utilise le **Croissant-Rouge** dans les pays islamiques ;\n' +
      '- En **temps de guerre**, elles sont les **auxiliaires des services sanitaires de l’armée** ;\n' +
      '- Pour être reconnue, une société nationale doit **respecter les principes** *(surtout l’impartialité et la neutralité)* et être **reconnue par son gouvernement** comme auxiliaire des pouvoirs publics.',
    tags: ['DCA', 'Chapitre V', 'Sociétés nationales'],
  },
];

fs.writeFileSync('scripts/dca_cards_clean.json', JSON.stringify(cards, null, 2), 'utf8');
console.log(`Generated ${cards.length} formatted DCA cards.`);

if (process.argv.includes('--inject')) {
  let demo = fs.readFileSync('src/data/demoData.ts', 'utf8');
  if (!demo.includes("createCardItem(\"dca1\", 'deck-dca'")) {
    const eol = demo.includes('\r\n') ? '\r\n' : '\n';
    const marker = `];${eol}${eol}export const INITIAL_SETTINGS`;
    const idx = demo.indexOf(marker);
    if (idx === -1) throw new Error('Marker not found in demoData.ts');
    const header =
      `  // ============================================================${eol}` +
      `  // --- DROIT DES CONFLITS ARMES - DCA (${cards.length} cartes) ---${eol}` +
      `  // ============================================================${eol}${eol}`;
    const lines = cards
      .map(
        (c) =>
          `  createCardItem(${JSON.stringify(c.id)}, 'deck-dca', ${JSON.stringify(c.question)}, ${JSON.stringify(c.answer)}, ${JSON.stringify(c.tags)}),`
      )
      .join(eol);
    demo = demo.slice(0, idx) + eol + header + lines + eol + demo.slice(idx);
    fs.writeFileSync('src/data/demoData.ts', demo, 'utf8');
    console.log(`Injected ${cards.length} DCA cards into src/data/demoData.ts`);
  }
}
