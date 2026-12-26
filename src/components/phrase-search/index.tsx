import { fetchData } from "@/lib/api";
import type { SearchPhrase, SearchPhraseDraft } from "@/lib/types";

import { LetterSearch } from "./letter";

export async function PhraseSearch() {
  let phrases: SearchPhraseDraft[];
  try {
    ({ data: phrases } = await fetchData<{ data: SearchPhraseDraft[] }>(
      "items/phrases",
    ));
  } catch (error) {
    console.error("Could not load the phrases", error);
    return null;
  }
  const currentTime = Date.now();
  const currentPhrase = phrases
    .filter(
      (phrase): phrase is SearchPhrase =>
        phrase.word != null &&
        phrase.startDate != null &&
        phrase.intervalHours != null,
    )
    .map((phrase) => ({
      ...phrase,
      startDateTime: new Date(phrase.startDate).getTime(),
    }))
    .filter(
      (phrase) =>
        phrase.startDateTime < currentTime &&
        phrase.startDateTime +
          phrase.word.length * phrase.intervalHours * 3600 * 1000 >
          currentTime,
    )
    // In case there are two overlapping phrases, we want to display the one that was started the latest.
    .toSorted((a, b) => b.startDateTime - a.startDateTime)
    .at(0);
  if (currentPhrase == null) {
    console.warn("No started phrases found.");
    return null;
  }
  const elapsedHours =
    (currentTime - currentPhrase.startDateTime) / 3600 / 1000;
  const currentLetterIndex = Math.floor(
    elapsedHours / currentPhrase.intervalHours,
  );
  return (
    <LetterSearch phrase={currentPhrase} currentIndex={currentLetterIndex} />
  );
}
