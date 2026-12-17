// push_dca.mjs
import fs from 'fs';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.SUPABASE_URL || 'https://rwcdvoliowjmoaunarod.supabase.co';
const SUPABASE_KEY = process.env.SUPABASE_KEY;

if (!SUPABASE_KEY) {
  throw new Error('SUPABASE_KEY environment variable is required');
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const DECK_ID = 'deck-dca';
const USER_ID = 'user_3HjjzpAUtcVDhMKLO8L3GcCw3Dv';
const now = new Date().toISOString();

const rawCards = JSON.parse(fs.readFileSync('scripts/dca_cards_clean.json', 'utf8'));

const DECK = {
  id: DECK_ID,
  user_id: USER_ID,
  title: 'Droit des Conflits Armés (DCA)',
  description:
    'Questionnaire de révision corrigé (Édition 2026, chapitres 1 à 5) : Principes et règles de base (DIH/DCA, Genève/La Haye), Définitions, Obligations et responsabilités, Conduite des opérations (ROE) et Mouvement Croix-Rouge / Croissant-Rouge (39 cartes).',
  folder: 'DCA',
  color: 'rose',
  icon: 'Scale',
  telegram_reminder_enabled: false,
  created_at: now,
};

const CARDS = rawCards.map((c) => ({
  id: c.id,
  user_id: USER_ID,
  deck_id: DECK_ID,
  question: c.question,
  answer: c.answer,
  tags: c.tags,
  difficulty: 5,
  ease: 2.5,
  interval: 0,
  repetitions: 0,
  lapses: 0,
  stability: 2.0,
  state: 'new',
  favorite: false,
  flagged: false,
  due_date: now,
  created_at: now,
  updated_at: now,
}));

async function main() {
  console.log('🚀 Démarrage de la synchronisation DCA -> Supabase\n');

  console.log('📁 Upsert du deck...');
  const { error: deckError } = await supabase
    .from('decks')
    .upsert(DECK, { onConflict: 'id' });

  if (deckError) {
    console.error('❌ Erreur deck:', deckError.message);
  } else {
    console.log(`✅ Deck "${DECK.title}" upserted avec succès.`);
  }

  console.log(`\n🃏 Upsert de ${CARDS.length} cartes...`);
  const BATCH = 20;
  let successCount = 0;

  for (let i = 0; i < CARDS.length; i += BATCH) {
    const batch = CARDS.slice(i, i + BATCH);
    const { error } = await supabase
      .from('cards')
      .upsert(batch, { onConflict: 'id' });

    if (error) {
      console.error(`❌ Erreur batch ${i / BATCH + 1}:`, error.message);
    } else {
      successCount += batch.length;
      console.log(`  ✅ Batch ${i / BATCH + 1}: ${batch.length} cartes (${successCount}/${CARDS.length})`);
    }
  }

  console.log(`\n✅ Synchronisation terminée : ${successCount}/${CARDS.length} cartes poussées.`);

  const { data, error: fetchError } = await supabase
    .from('cards')
    .select('id', { count: 'exact' })
    .eq('deck_id', DECK_ID);

  if (!fetchError && data) {
    console.log(`\n📊 Vérification : ${data.length} cartes trouvées dans Supabase pour le deck DCA.`);
  }
}

main().catch(console.error);
