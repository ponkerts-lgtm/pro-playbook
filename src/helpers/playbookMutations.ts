import type { CounterPlay, CustomCountersMap, Play } from '../types/playbook';

export function upsertCustomPlay(
  existingPlays: Play[],
  playObj: Play,
  builtInCount: number
): { nextPlays: Play[]; targetIndex: number } {
  const existingIdx = existingPlays.findIndex((p) => p.id === playObj.id);
  if (existingIdx >= 0) {
    const next = [...existingPlays];
    next[existingIdx] = playObj;
    return { nextPlays: next, targetIndex: builtInCount + existingIdx };
  }

  const next = [...existingPlays, playObj];
  return { nextPlays: next, targetIndex: builtInCount + next.length - 1 };
}

export function upsertCustomCounter(
  countersMap: CustomCountersMap,
  playId: string,
  counterObj: CounterPlay
): CustomCountersMap {
  const existingList = Array.isArray(countersMap[playId]) ? [...countersMap[playId]] : [];
  const existingIdx = existingList.findIndex((c) => c.id === counterObj.id);

  if (existingIdx >= 0) {
    existingList[existingIdx] = counterObj;
  } else {
    existingList.push(counterObj);
  }

  return { ...countersMap, [playId]: existingList };
}

export function mergeImportedPlays(existingPlays: Play[], incomingPlays: Play[]): Play[] {
  const byId = new Map(existingPlays.map((p) => [p.id, p]));
  for (const play of incomingPlays) {
    if (!play?.id || !play?.playName || !Array.isArray(play.steps)) continue;
    byId.set(play.id, { ...play, group: 'custom', isCustom: true });
  }
  return [...byId.values()];
}

export function mergeImportedCounters(
  existingMap: CustomCountersMap,
  incomingMap: CustomCountersMap
): CustomCountersMap {
  const next: CustomCountersMap = { ...existingMap };
  for (const [playId, list] of Object.entries(incomingMap)) {
    if (!Array.isArray(list)) continue;
    const byId = new Map((next[playId] || []).map((c) => [c.id, c]));
    for (const counter of list) {
      if (!counter?.id || !counter?.name || !Array.isArray(counter.steps)) continue;
      byId.set(counter.id, { ...counter, isCustom: true });
    }
    next[playId] = [...byId.values()];
  }
  return next;
}
