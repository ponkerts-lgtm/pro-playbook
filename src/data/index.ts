import type { Play } from '../types/playbook';
import { LEGENDARY_PLAYS } from './legendaryPlays';
import { COMMON_PLAYS } from './commonPlays';

export const PLAYBOOK: Play[] = [...LEGENDARY_PLAYS, ...COMMON_PLAYS];
export { LEGENDARY_PLAYS, COMMON_PLAYS };
