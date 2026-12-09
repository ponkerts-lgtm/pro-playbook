import type { FilterGroup, Play } from '../types/playbook';

export interface FilteredPlayEntry {
  play: Play;
  idx: number;
}

export type FilterCounts = Record<FilterGroup, number>;

export function matchesPlaySearch(play: Play, rawQuery: string): boolean {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return true;

  const haystack = [play.playName, play.subtitle, play.coach, play.team, play.category]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  return haystack.includes(query);
}

export function filterPlays(
  allPlays: Play[],
  filterGroup: FilterGroup,
  searchQuery: string
): FilteredPlayEntry[] {
  return allPlays
    .map((play, idx) => ({ play, idx }))
    .filter(
      ({ play }) =>
        (filterGroup === 'all' || play.group === filterGroup) &&
        matchesPlaySearch(play, searchQuery)
    );
}

export function countPlaysByGroup(allPlays: Play[]): FilterCounts {
  return {
    all: allPlays.length,
    legendary: allPlays.filter((p) => p.group === 'legendary').length,
    common: allPlays.filter((p) => p.group === 'common').length,
    custom: allPlays.filter((p) => p.group === 'custom').length,
  };
}
