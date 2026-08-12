import type { Story } from '@/lib/story/types';
import { asyncRestaurantStory, blockingRestaurantStory } from './csharp-async';
import {
  boxingStory,
  equalityStory,
  nullStory,
  stringImmutableStory,
  valueVsReferenceStory,
} from './csharp-basics';
import { valueTaskStory } from './csharp-advanced-async';
import { authStory, solidStory } from './csharp-enterprise';
import {
  controlFlowStory,
  dotnetIntroStory,
  parametersStory,
  stackQueueStory,
  tryCatchStory,
} from './csharp-foundations';
import {
  classesObjectsStory,
  encapsulationStory,
  extensionMethodStory,
  lambdaStory,
  unitTestStory,
} from './csharp-oop-tools';
import { diHotelStory } from './csharp-di';
import { eventsStory, throwStory } from './csharp-errors-events';
import { deferredExecutionStory, expressionTreeStory } from './csharp-linq';
import { disposableStory, gcGenerationsStory, spanStory } from './csharp-memory';
import { interfaceVsAbstractStory, overrideVsNewStory } from './csharp-oop';
import { dictionaryStory, recordsStory } from './csharp-records-collections';
import { raceConditionStory } from './csharp-threading';
import { sqlIndexStory, sqlOrderStory } from './sql';
import { gilKnifeStory } from './python';
import { keysCoatCheckStory, staleClosureStory } from './react';
import { changeDetectionClassroomStory } from './angular';
import { agentLoopStory } from './agentic';

/**
 * Every cartoon in the app, grouped by concept.
 *
 * A concept with two stories renders them as tabs — that is how "the right way
 * / the wrong way" is taught without turning it into two separate pages.
 */
const ALL: Story[] = [
  // C# — the ladder, beginner first.
  dotnetIntroStory,
  valueVsReferenceStory,
  controlFlowStory,
  parametersStory,
  stackQueueStory,
  tryCatchStory,
  stringImmutableStory,
  boxingStory,
  nullStory,
  equalityStory,
  classesObjectsStory,
  interfaceVsAbstractStory,
  overrideVsNewStory,
  encapsulationStory,
  lambdaStory,
  extensionMethodStory,
  unitTestStory,
  deferredExecutionStory,
  asyncRestaurantStory,
  blockingRestaurantStory,
  diHotelStory,
  throwStory,
  eventsStory,
  dictionaryStory,
  recordsStory,
  gcGenerationsStory,
  disposableStory,
  raceConditionStory,
  valueTaskStory,
  expressionTreeStory,
  spanStory,
  solidStory,
  authStory,
  // Everything else.
  sqlOrderStory,
  sqlIndexStory,
  gilKnifeStory,
  keysCoatCheckStory,
  staleClosureStory,
  changeDetectionClassroomStory,
  agentLoopStory,
];

const BY_CONCEPT = new Map<string, Story[]>();
for (const story of ALL) {
  const list = BY_CONCEPT.get(story.conceptId);
  if (list) list.push(story);
  else BY_CONCEPT.set(story.conceptId, [story]);
}

export const ALL_STORIES = ALL;

export function storiesFor(conceptId: string): Story[] | undefined {
  return BY_CONCEPT.get(conceptId);
}

export function hasStory(conceptId: string): boolean {
  return BY_CONCEPT.has(conceptId);
}

export const STORY_CONCEPT_IDS: string[] = [...BY_CONCEPT.keys()];
