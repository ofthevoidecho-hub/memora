import fs from 'fs';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://rwcdvoliowjmoaunarod.supabase.co';
const SUPABASE_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ3Y2R2b2xpb3dqbW9hdW5hcm9kIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4NjYwNjE4OCwiZXhwIjoyMTAyMTgyMTg4fQ.yOQm8Ujs_QU4PrkCLVFARTg-Is6lt-nWgY_RmFuEn7s';

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const PREVIEW_PATH =
  'C:/Users/DAM/.gemini/antigravity/brain/bee27251-fab4-4c20-8f9a-223f508b4671/scratch/formatted_all_decks_preview.json';

const cards = JSON.parse(fs.readFileSync(PREVIEW_PATH, 'utf8')).filter((c) => !c.skipped);

async function main() {
  console.log(`🚀 Mise à jour de ${cards.length} cartes dans Supabase (en conservant la progression SRS)...\n`);
  const now = new Date().toISOString();
  const CONCURRENCY = 15;
  let updated = 0;
  let failed = 0;

  for (let i = 0; i < cards.length; i += CONCURRENCY) {
    const slice = cards.slice(i, i + CONCURRENCY);
    const results = await Promise.all(
      slice.map((c) =>
        supabase
          .from('cards')
          .update({
            question: c.question,
            answer: c.answer,
            updated_at: now,
          })
          .eq('id', c.id)
      )
    );

    for (let j = 0; j < results.length; j++) {
      if (results[j].error) {
        failed++;
        console.error(`❌ Erreur carte ${slice[j].id}:`, results[j].error.message);
      } else {
        updated++;
      }
    }
    if ((i / CONCURRENCY) % 5 === 0 || i + CONCURRENCY >= cards.length) {
      console.log(`  ✅ Progression : ${updated}/${cards.length} mises à jour (${failed} erreurs)`);
    }
  }

  console.log(`\n🎉 Terminé : ${updated}/${cards.length} cartes mises à jour avec succès (${failed} erreurs).`);
}

main().catch(console.error);

