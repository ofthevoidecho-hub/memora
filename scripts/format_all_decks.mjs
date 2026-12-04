import fs from 'fs';

const SNAPSHOT_PATH =
  'C:/Users/DAM/.gemini/antigravity/brain/bee27251-fab4-4c20-8f9a-223f508b4671/scratch/supabase_cards_snapshot.json';

const snapshot = JSON.parse(fs.readFileSync(SNAPSHOT_PATH, 'utf8'));

const STRAY_ALLCAPS = new Set([
  'PROTECTION',
  'IV- NOTIONS SUR LE RRC',
  'SOUPLESSE',
  'MISSIONS DANS LE COMBAT DEFENSIF',
  'III-NOTIONS SUR LA BRB',
  'PUISSANCE',
  'MISSIONS DE COMBAT OFFENSIF',
  'VITESSE',
  'MISSIONS DE RENSEIGNEMENT',
  'II-EMPLOI ET MISSIONS',
  'AUTRES FORMES DE COMBAT',
]);

const ACRONYMS = [
  'FAR', 'EMG', 'GAR', 'GSA', 'ERART', 'BRB', 'BMI', 'RRC', 'GEB', 'GEM', 'ERB', 'ECS', 'GCAS',
  'GR', 'MO', 'PJ', 'PA', 'PM', 'BSI', 'TIJ', 'BJ', 'PGTA', 'CPGM', 'GEH', 'GSI', 'ORSEC', 'SAR',
  'SATER', 'SAMER', 'CSAR', 'FA', 'FDA', 'FAT', 'TAM', 'CAO', 'OCA', 'DCA', 'AI', 'CAS', 'ASFAO',
  'ISTAR', 'AWACS', 'TASMO', 'SEAD', 'DEAD', 'COMAO', 'ATO', 'ACO', 'C2', 'ASA', 'AT', 'AC', 'AA',
  'AP', 'DL', 'DLO', 'ELO', 'ATLAS', 'CAESAR', 'PULS', 'SITTA', 'CCG', 'CFT', 'ESG', 'ECMG', 'CIG',
  'CFQP', 'NRBC', 'NEDEX', 'BRIMOTO', 'BRIMECA', 'BIMOTO', 'BIMECA', 'BIP', 'BPAG', 'GOS', 'COS',
  'CEC', 'CI/TAP', 'TAP', 'BCA', 'BIS', 'BSF', 'BLS', 'GLS', 'DLS', 'REGLIR', 'BLIR', 'GTIA',
  'BCAS', 'CCAS', 'DCAS', 'CML', 'CAC', 'DIR', 'CLB', 'VAB', 'VTT', 'EDIC', 'BATRAL', 'C-130',
  'CN 235', 'C27 J', 'KORNET-E', 'MILAN', 'LRAC', 'FLG', 'ATL', 'UF', 'PC', 'GU', 'ENI', 'AMI',
  'ZN', 'ZS', 'ZE', 'MEO', 'MEC', 'SACP', 'SAC', 'PREM', 'CCS', 'CTT', 'CSSE', 'CTO', 'BGE',
  'COGE', 'CIGE', 'CIT', 'CECYBER', 'COSSIC', 'CEGE', 'ECT', 'BST', 'DTA', 'SCA', 'SCG', 'SCAS',
  'SCME', 'CST', 'CVE', 'CAVO', 'COMTRANS', 'OBT', 'OBC', 'ORDOPE', 'GUDP', 'MAPLAY', 'SLIDEX',
  'RIFAR', 'NOC', 'SSE', 'PIDS', 'FH', 'IR', 'SQL', 'GT', 'GELT', 'GST', 'BQG', 'BSTH', 'BSS',
  'BSL', 'ERTL', 'CFC', 'PLGD', 'ONEE', 'ONCF', 'OPSR', 'PSR', 'TRN', 'ALEM', 'DLET',
  'DRII', 'DSSE', 'DPSIC', 'DEE', 'DGE', 'AD', 'AG', 'DHR', 'S/A', 'A/A', 'S/S', 'C/R', 'CR',
  'PV', 'VIP', 'ZEE', 'SN', 'CIM', 'CIR', 'BCS', 'GLG', 'S/Secteurs', 'EM/ZS', 'EM',
  'IA', 'CDI', 'GF', 'EELT', 'ECR', 'ETA', 'ESP', 'CFQC', 'SIC', 'L.P', 'M.P', 'SR',
  'FRA', 'MR', 'C.ARR', 'C.ATT', 'RECO', 'COUV', 'GE', 'RD', 'RH', 'GCD', 'MCPO',
];

const KNOWN_SHORT_MNEMS = new Set([
  'EP', 'TAG', 'P-RCC', 'C-DRISCL', 'GMED-MSFR', 'ASIE', 'SAC-MED-ZC', 'ASCT-SCT',
  '3MVA-PD', 'DEPAR', 'PUBI', 'LiP-Att', 'PICI', 'RASE-CAF', 'RIAGA', '3RS', 'FeRMaL',
  'FEMMS', 'D-MCOM', 'CAARMMUS', 'NVA-L', 'FDM', 'TASM', 'REA', '2RAGB', '3RCP', 'RFDNCC',
  'RAC', '3CoFRA', '2Co3RA', 'CLARS', 'C-3PERT-FAGO', 'C-3PERT', 'APAPP-ASA-RC-FDOS',
  'CASSAF', 'SDF', 'CÉDÉ', 'GPS-CARR', 'SMIC', 'T-RADAR', 'DMR', 'UP', 'CDD',
  'VSPP', 'V-TOCF', 'A-CECRAP', 'ARC', 'Q-RASPC', 'Q-POM', 'MAF-MAP', 'PPR', 'TD-SP',
  'JDR-C', 'RAPE-DFCCC-ZN', 'G-SAC', 'RC-PVD', '3P2RD', 'FOD-PROD', 'OS-PBCD-RSS-12SN',
  'Ex-PRS', 'CDoP-ARNAC', 'RAD-V4C', 'R-RCL-S', 'B-DOPP', 'RE-DMM-CSD', 'DisCoTE',
  'M-3C', 'ANE', 'CRCAS', 'POMMM-DRAFT', 'PPAMI', 'RRFFISSSAT', 'RIALiTE-4S', 'BPE',
  'CCS-DPE', 'VERR', 'PMS', 'MAN', 'DARAR', 'TRRIIP-GM', 'FOIS',
  'DAM', 'ODSOU', 'SATNS', 'TRIG', 'CS', '2SAID', 'IGR', 'MASE', 'AR', 'CEI', 'RDC', 'SD',
  'CEM SM', 'DST-SPOP', 'FLER-TMP-AMES', 'CS2E-SSP', '2R2C', 'MR-DO', 'SMR', 'PRAM', 'REM-SUP',
  'RESS', '2CSL-3PDN', 'BAP', 'D3C-RRS', 'S-STEP', 'A.CCES.EE', 'SL', 'PHEES', 'CRRED',
  '4S-PAPE', 'DAGOO', '2R-SPA', 'SDC', 'RAM', 'VARID', 'CASR', 'TT-MFIEC', 'SICR',
]);

const EXISTING_TOKEN_SPLIT =
  /(\*\*[^*\n]+\*\*|==[^=\n]+==|\+\+[^+\n]+\+\+|!![^!\n]+!!|__[^_\n]+__|`[^`\n]+`|\*[^*\n]+\*)/g;

function mapOutsideTokens(str, fn) {
  const parts = str.split(EXISTING_TOKEN_SPLIT);
  return parts
    .map((part, i) => {
      if (!part) return '';
      if (i % 2 === 1) return part;
      return fn(part);
    })
    .join('');
}

function stripInnerFormatting(str) {
  return str
    .replace(/\*\*/g, '')
    .replace(/__/g, '')
    .replace(/==/g, '')
    .replace(/\+\+/g, '')
    .replace(/!!/g, '')
    .replace(/`/g, '');
}

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const ACRONYM_PATTERN = new RegExp(
  `(?<![A-Za-zÀ-ÿ0-9/\`])(${[...new Set(ACRONYMS)]
    .sort((a, b) => b.length - a.length)
    .map(escapeRegex)
    .join('|')})(?![A-Za-zÀ-ÿ0-9\`])`,
  'g'
);

const METRIC_THREAT_PATTERN =
  /\b(\d+(?:[.,]\d+)?(?:\s*(?:à|-)\s*\d+(?:[.,]\d+)?)?\s*(?:km\/h|km|m|UF\/J|UF|mm|min|h|H|%)|(?:1er|2e|2ème|3e|3ème|4e|4ème)\s+échelon|échelons?\s+[\d\set]+|menaces?|vulnérables?|vulnérabilité|cyberattaques?|hostiles?|brutale?s?|violente?s?|limites?|faiblesses?|interdiction|détruire|destruction|neutralisation|pertes?|désertion|déserteurs?|insoumis|rébellion|danger(?:eux|euse)?|obstacles?|mines|pièges)\b/gi;

const POSITIVE_ACTION_PATTERN =
  /\b(Appui\s+[Dd]irect|Appui\s+[Gg]énéral|Appui\s+à\s+la\s+[Mm]obilité|Contre[- ]mobilité|Assistance\s+et\s+Secours|Maintien\s+de\s+l['’]ordre|Rétablissement\s+de\s+l['’]ordre|Liberté\s+d['’]action|Protection|Sûreté|Sureté|Prévention|Sauvegarde|Continuité|Permanence|Polyvalence|Souplesse|Autonomie|Maîtrise|Secourir|Soutenir|Soutien\s+technique|Soutien\s+logistique|Aéromobilité|Coopération)\b/g;

const PRIMARY_KEYWORD_PATTERN =
  /\b(Commandement|Renseignement|Artillerie|Infanterie|Génie|Arme Blindée|Gendarmerie|Forces Aériennes|Manœuvre|Franchissement|Reconnaissance|Exploitation|Contre-attaques?|Contre-attaque|Coups d['’]arrêt|Déploiement|Stationnement|Observation|Puissance de feu|Mobilité|Vitesse|Feux|Ravitaillement|Logistique|Communication|Détection|Identification|Surveillance|Escorte|Barrage|Charge|Dissuasion|Interdiction|Supériorité aérienne|Défense aérienne)\b/g;

function highlightInlineTokens(line, opts = {}) {
  let out = line;
  out = mapOutsideTokens(out, (seg) => seg.replace(ACRONYM_PATTERN, '`$1`'));
  if (opts.acronymsOnly) return out;
  out = mapOutsideTokens(out, (seg) => seg.replace(METRIC_THREAT_PATTERN, '!!$1!!'));
  out = mapOutsideTokens(out, (seg) => seg.replace(POSITIVE_ACTION_PATTERN, '++$1++'));
  out = mapOutsideTokens(out, (seg) => seg.replace(PRIMARY_KEYWORD_PATTERN, '**$1**'));
  return out;
}

function formatQuestion(qStr) {
  let q = qStr.trim();
  let num = null;
  let rest = q;

  const mQ = q.match(/^Q\s*(\d+)\s*[:.\-]\s*(.*)$/i);
  const mNumDot = q.match(/^(\d+)\s*[.\-]\s*(.*)$/);
  if (mQ) {
    num = mQ[1];
    rest = mQ[2].trim();
  } else if (mNumDot) {
    num = mNumDot[1];
    rest = mNumDot[2].trim();
  }

  rest = rest.replace(/\(([A-Za-z0-9\-\.]{2,20})\)\s*$/, (_, mnem) => {
    if (KNOWN_SHORT_MNEMS.has(mnem) || /^[A-Z0-9\-]+$/.test(mnem)) {
      return `==${mnem}==`;
    }
    return `(${mnem})`;
  });
  rest = rest.replace(/([:?])\s+([A-Z0-9][A-Za-z0-9\-\s]{1,18})\s*$/, (full, punc, mnem) => {
    const cleanMnem = mnem.trim();
    if (KNOWN_SHORT_MNEMS.has(cleanMnem)) {
      return `${punc} ==${cleanMnem}==`;
    }
    return full;
  });

  // Do not run acronym wrapping on ALL-CAPS questions (e.g. Gendarmerie Royale) except obvious standalone ones
  const isAllCaps = rest === rest.toUpperCase() && /[A-Z]{4,}/.test(rest);
  if (!isAllCaps) {
    rest = highlightInlineTokens(rest, { acronymsOnly: true });
  }
  return num ? `Q${num} : ${rest}` : rest;
}

function formatHeaderLine(headerRaw, mnem) {
  const cleanHeader = stripInnerFormatting(headerRaw).replace(/\s*:\s*$/, '').trim();
  const mParen = cleanHeader.match(/^(.*?)\s*\(([A-Z0-9\-]{2,15})\)\s*$/);
  if (mParen) {
    return `• __${mParen[1].trim()}__ : ==${mParen[2]}==`;
  }
  const mColonMnem = cleanHeader.match(/^(.*?)\s*:\s*([A-Z0-9\-]{2,15})\s*$/);
  if (mColonMnem && KNOWN_SHORT_MNEMS.has(mColonMnem[2])) {
    return `• __${mColonMnem[1].trim()}__ : ==${mColonMnem[2]}==`;
  }
  const mnemPart = mnem ? ` ==${mnem}==` : '';
  return `• __${cleanHeader}__ :${mnemPart}`;
}

function cleanAndColorAnswer(rawAnswer, deckId, cardId) {
  let lines = rawAnswer.replace(/\r\n/g, '\n').split('\n');

  while (lines.length > 0 && STRAY_ALLCAPS.has(lines[lines.length - 1].trim())) {
    lines.pop();
  }
  while (lines.length > 0 && !lines[0].trim()) lines.shift();
  while (lines.length > 0 && !lines[lines.length - 1].trim()) lines.pop();

  const expanded = [];
  for (const rawLine of lines) {
    const mCat = rawLine.match(/^\s*([A-Za-zÀ-ÿ0-9\/\s\-]+?)\t+\s*•\s*(.+)$/);
    if (mCat) {
      expanded.push(`• ${mCat[1].trim()} :`);
      expanded.push(`- ${mCat[2].trim()}`);
    } else {
      expanded.push(rawLine);
    }
  }
  lines = expanded;

  const topMnemonics = [];
  const processedLines = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const isIndentedSub = /^\s{2,}[-•▪]/.test(line) || /^\s*[o*]\s+/.test(line);

    let trimmed = line.replace(/\t+/g, ' ').trim();
    if (!trimmed) {
      processedLines.push('');
      continue;
    }

    let extractedMnem = null;

    const mSpacesMnem = trimmed.match(/^(.*?)\s{3,}([A-Za-z0-9À-ÿ][A-Za-z0-9À-ÿ\-]{1,22})\s*$/);
    if (mSpacesMnem) {
      const candidate = mSpacesMnem[2];
      if (
        /[A-Z0-9]/.test(candidate) &&
        !/^(FAR|ENI|AMI|GAR|BRB|BMI|RRC|CIT|ERB|BGE|ECT|BST|GR|MO|PJ|PA|PM|ZN|ZS|UF)$/.test(candidate)
      ) {
        trimmed = mSpacesMnem[1].trim();
        extractedMnem = candidate;
      }
    }

    if (!extractedMnem) {
      const mShort = trimmed.match(/^(.*?[:;.])\s+([A-Za-z0-9À-ÿ\-]{2,20})\s*$/);
      if (mShort && KNOWN_SHORT_MNEMS.has(mShort[2])) {
        trimmed = mShort[1].trim();
        extractedMnem = mShort[2];
      }
    }

    trimmed = trimmed.replace(/\s{2,}/g, ' ');

    if (cardId === 'art29' && /^Nature\s+Volume\s+Attitude\s+Localisation/i.test(trimmed)) {
      trimmed = '**Nature** • **Volume** • **Attitude** • **Localisation**';
    }

    const mStandaloneMnem = trimmed.match(/^\*\*([A-Z0-9\-\s]{2,15})\*\*\s*:$/);
    if (mStandaloneMnem && (KNOWN_SHORT_MNEMS.has(mStandaloneMnem[1].trim()) || /^[A-Z0-9\- ]+$/.test(mStandaloneMnem[1].trim()))) {
      processedLines.push(`Moyen mnémotechnique : ==${mStandaloneMnem[1].trim()}==`);
      continue;
    }

    // Bold standalone header lines: "**Subdivisions :**" or "**Opérations de Support : TRIG**"
    if (/^\*\*[^*]+\*\*\s*:?\s*$/.test(trimmed)) {
      const mBoldMnem = trimmed.match(/^\*\*([^*]+?)\s*:\s*([A-Z0-9\-]{2,15})\*\*\s*$/);
      if (mBoldMnem && KNOWN_SHORT_MNEMS.has(mBoldMnem[2])) {
        processedLines.push(`• __${stripInnerFormatting(mBoldMnem[1]).trim()}__ : ==${mBoldMnem[2]}==`);
        continue;
      }
      if (trimmed.endsWith(':') || trimmed.endsWith(':**')) {
        processedLines.push(formatHeaderLine(trimmed, extractedMnem));
        continue;
      }
    }

    if (/^TABLEAU COMPARATIF\s*:$/i.test(trimmed)) {
      processedLines.push(`__TABLEAU COMPARATIF__ :`);
      continue;
    }

    const startsWithSectionBullet = /^[❖•]\s*/.test(trimmed);
    const startsWithItemBullet = /^(?:[➢▪✓➔\-]|(?:\*(?!\*))|(?:o\s))\s*/.test(trimmed);

    const nextNonEmpty = lines.slice(i + 1).find((l) => l.trim().length > 0)?.trim() || '';
    const nextIsBullet = /^[➢▪❖✓➔•\-*o]\s*/.test(nextNonEmpty);

    if (startsWithSectionBullet) {
      const inner = trimmed.replace(/^[❖•]\s*/, '').trim();
      const mInnerMnem = inner.match(/^\*\*([^*]+?)\s*:\s*([A-Z0-9\-]{2,15})\*\*\s*$/);
      if (mInnerMnem && KNOWN_SHORT_MNEMS.has(mInnerMnem[2])) {
        processedLines.push(`• __${stripInnerFormatting(mInnerMnem[1]).trim()}__ : ==${mInnerMnem[2]}==`);
        continue;
      }
      if (inner.endsWith(':') || inner.endsWith(':**')) {
        processedLines.push(formatHeaderLine(inner, extractedMnem));
        continue;
      } else {
        trimmed = (isIndentedSub ? '  • ' : '- ') + inner;
        if (extractedMnem) {
          // Attach to immediately preceding section header if present, else topMnemonics
          const prevIdx = processedLines.length - 1;
          if (prevIdx >= 0 && processedLines[prevIdx].startsWith('• __')) {
            processedLines[prevIdx] = `${processedLines[prevIdx]} ==${extractedMnem}==`;
          } else {
            topMnemonics.push(extractedMnem);
          }
          extractedMnem = null;
        }
      }
    } else if (startsWithItemBullet) {
      const cleanedItem = trimmed.replace(/^(?:[➢▪✓➔\-]|(?:\*(?!\*))|(?:o\s))\s*/, '').trim();
      const mBoldMnemItem = cleanedItem.match(/^\*\*([^*]+?)\s*:\s*([A-Z0-9\-]{2,15})\*\*\s*$/);
      if (mBoldMnemItem && KNOWN_SHORT_MNEMS.has(mBoldMnemItem[2])) {
        processedLines.push(`• __${stripInnerFormatting(mBoldMnemItem[1]).trim()}__ : ==${mBoldMnemItem[2]}==`);
        continue;
      }
      const mItemInlineSub = cleanedItem.match(/^([A-Za-zÀ-ÿ0-9\(\)\s]{2,25}?)\s*:\s*-\s*(.+)$/);
      if (mItemInlineSub) {
        const mnemSuffix = extractedMnem ? ` ==${extractedMnem}==` : '';
        extractedMnem = null;
        processedLines.push(`  • **${mItemInlineSub[1].trim()}** :${mnemSuffix}`);
        processedLines.push(`    - ${highlightInlineTokens(mItemInlineSub[2].trim())}`);
        continue;
      }
      const hasSubBulletsAfter =
        (cleanedItem.endsWith(':') || cleanedItem.endsWith(':**')) &&
        (/^[•▪\-o*]/.test(nextNonEmpty) || /^\s{2,}/.test(lines[i + 1] || ''));

      if (hasSubBulletsAfter && !isIndentedSub) {
        processedLines.push(formatHeaderLine(cleanedItem, extractedMnem));
        continue;
      }

      trimmed = (isIndentedSub ? '  • ' : '- ') + cleanedItem;
      if (extractedMnem) {
        topMnemonics.push(extractedMnem);
        extractedMnem = null;
      }
    } else {
      if ((trimmed.endsWith(':') || trimmed.endsWith(':**')) && nextIsBullet && trimmed.length < 90) {
        processedLines.push(formatHeaderLine(trimmed, extractedMnem));
        continue;
      }
      if (extractedMnem) {
        topMnemonics.push(extractedMnem);
        extractedMnem = null;
      }
    }

    trimmed = trimmed.replace(/^(- |  • )-(?=[A-Za-zÀ-ÿ])/, '$1');

    // Clean any nested formatting if a lead-in term before ":" is wrapped
    trimmed = trimmed.replace(/^((?:- |  • ))([^:\n]{2,55}?)\s+:\s+(.+)$/, (full, pfx, term, rest) => {
      if (term.includes('**') || term.includes('__') || term.includes('==') || term.split(' ').length > 7) {
        return `${pfx}${term} : ${rest}`;
      }
      return `${pfx}**${stripInnerFormatting(term)}** : ${rest}`;
    });

    trimmed = highlightInlineTokens(trimmed);
    processedLines.push(trimmed);
  }

  const compact = [];
  for (const l of processedLines) {
    if (l === '' && (compact.length === 0 || compact[compact.length - 1] === '')) continue;
    compact.push(l);
  }
  while (compact.length > 0 && compact[compact.length - 1] === '') compact.pop();

  const spaced = [];
  for (let i = 0; i < compact.length; i++) {
    const cur = compact[i];
    if (cur.startsWith('• __') && spaced.length > 0 && spaced[spaced.length - 1] !== '') {
      spaced.push('');
    }
    spaced.push(cur);
  }

  const uniqueMnems = [...new Set(topMnemonics)];
  if (uniqueMnems.length > 0) {
    const mnemStr = uniqueMnems.map((m) => `==${m}==`).join('  ');
    return `Moyen mnémotechnique : ${mnemStr}\n\n${spaced.join('\n')}`;
  }

  return spaced.join('\n');
}

function validateFormatting(text) {
  const issues = [];
  for (const delim of ['**', '==', '++', '!!', '__']) {
    const count = text.split(delim).length - 1;
    if (count % 2 !== 0) issues.push(`Unclosed ${delim} (count=${count})`);
  }
  const backticks = text.split('`').length - 1;
  if (backticks % 2 !== 0) issues.push(`Unclosed backtick (count=${backticks})`);

  const tokens = text.match(EXISTING_TOKEN_SPLIT) || [];
  for (const tok of tokens) {
    const inner =
      tok.startsWith('`') || (tok.startsWith('*') && !tok.startsWith('**'))
        ? tok.slice(1, -1)
        : tok.slice(2, -2);
    if (/(\*\*|==|\+\+|!!|__|`)/.test(inner)) {
      issues.push(`Nested token inside ${tok}`);
    }
  }
  return issues;
}

const formattedCards = [];
let totalIssues = 0;

for (const card of snapshot.cards) {
  if (card.deck_id === 'deck-transmissions') {
    formattedCards.push({ ...card, skipped: true });
    continue;
  }

  const newQ = formatQuestion(card.question);
  const newA = cleanAndColorAnswer(card.answer, card.deck_id, card.id);

  const qIssues = validateFormatting(newQ);
  const aIssues = validateFormatting(newA);
  if (qIssues.length || aIssues.length) {
    totalIssues++;
    console.warn(`⚠️ Formatting issue on ${card.id}:`, { qIssues, aIssues });
  }

  formattedCards.push({
    id: card.id,
    deck_id: card.deck_id,
    question: newQ,
    answer: newA,
    tags: card.tags,
  });
}

const outPath =
  'C:/Users/DAM/.gemini/antigravity/brain/bee27251-fab4-4c20-8f9a-223f508b4671/scratch/formatted_all_decks_preview.json';
fs.writeFileSync(outPath, JSON.stringify(formattedCards, null, 2), 'utf8');
console.log(`✅ Formatted ${formattedCards.length} cards (${totalIssues} delimiter/nesting issues).`);
