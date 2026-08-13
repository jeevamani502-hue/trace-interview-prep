import { ALL_CONCEPTS } from '../content/curriculum';
import { writtenLesson } from '../content/lessons';
import { storiesFor } from '../content/stories';

let paired = 0, derived = 0;
const seen = new Set<string>();
for (const c of ALL_CONCEPTS) {
  const lesson = writtenLesson(c.id);
  for (const p of lesson?.qa ?? []) {
    if (seen.has(p.q)) continue;
    seen.add(p.q); paired++;
  }
  const answers = lesson?.remember ?? storiesFor(c.id)?.[0]?.sayThis ?? [];
  for (const q of c.prompts ?? []) {
    if (seen.has(q) || !answers.length) continue;
    seen.add(q); derived++;
  }
}
console.log(`drill cards: ${paired + derived}  (${paired} written Q&A, ${derived} from concept prompts)`);
