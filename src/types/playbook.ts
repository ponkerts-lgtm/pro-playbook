export type PlayerId = 1 | 2 | 3 | 4 | 5;
export type TeamSide = 'offense' | 'defense';
export type CourtTheme = 'whiteboard' | 'hardwood';
export type CourtMode = 'half' | 'full' | 'blob' | 'slob';
export type CourtLogoMode = 'none' | 'monogram' | 'emblem' | 'image';
export type CourtLogoShape = 'auto' | 'circle' | 'rounded' | 'free';
export type CourtEmblemId = 'basketball' | 'shield' | 'crown' | 'star' | 'bolt';

export interface CourtColors {
  floor: string;
  paint: string;
  line: string;
  apron: string;
}

export interface CourtLogoConfig {
  mode: CourtLogoMode;
  text: string;
  emblem: CourtEmblemId;
  imageDataUrl: string | null;
  imageShape: CourtLogoShape;
  imageAspectRatio: number;
  color: string;
  opacity: number;
  scale: number;
}

export interface CourtAppearance {
  presetId: string;
  colors: CourtColors;
  logo: CourtLogoConfig;
}
export type PlayGroup = 'legendary' | 'common' | 'custom';
export type FilterGroup = 'all' | PlayGroup;
export type CounterPerspective = 'offense' | 'defense';
export type DiagramType = 'cut' | 'pass' | 'dribble' | 'screen' | 'counter' | 'defCut';
export type BuilderKind = 'play' | 'counter';
export type BuilderToolMode = 'move' | 'arrow';

export interface Point {
  x: number;
  y: number;
}

export type PlayerPose = Record<PlayerId, Point>;

export interface DiagramItem {
  type: DiagramType;
  from: Point;
  to: Point;
  ctrl?: Point;
  angle?: number;
  trimStart?: number;
  trimEnd?: number;
}

export interface PlayStep {
  label: string;
  title: string;
  desc: string;
  cues: string[];
  ballHolder: PlayerId;
  passWindow?: [number, number];
  curves?: Partial<Record<PlayerId, Point>>;
  offense: PlayerPose;
  defense: PlayerPose;
  diagrams: DiagramItem[];
}

export interface StaticCounterNote {
  label: string;
  text: string;
}

export interface CounterPlay {
  id: string;
  name: string;
  perspective: CounterPerspective;
  trigger?: string;
  whyItWorks?: string;
  isCustom?: boolean;
  steps: PlayStep[];
}

export interface Play {
  id: string;
  group: PlayGroup;
  courtMode?: CourtMode;
  isCustom?: boolean;
  coach: string;
  team: string;
  playName: string;
  subtitle: string;
  category: string;
  badgeClass?: string;
  whyItWorks: string;
  counters?: StaticCounterNote[];
  counterPlays?: CounterPlay[];
  steps: PlayStep[];
}

export interface PlaySequence {
  steps: PlayStep[];
  whyItWorks?: string;
}

export interface AnimationFrame {
  offense: PlayerPose;
  defense: PlayerPose;
  ball: Point;
  ballScale: number;
}

export type RosterLabels = Record<PlayerId, string>;
export type CustomCountersMap = Record<string, CounterPlay[]>;

export interface StrokePoint {
  nx: number;
  ny: number;
}

export type DryEraseTool = 'marker' | 'eraser';

export interface DryEraseStroke {
  tool?: DryEraseTool;
  color: string;
  width: number;
  points: StrokePoint[];
}

export interface ToastItem {
  id: string;
  message: string;
}

export interface QuizQuestion {
  promptStepIndex: number;
  answerStepIndex: number;
  promptTitle: string;
  correctOption: string;
  explanation: string;
  options: string[];
}

export interface QuizScore {
  correct: number;
  total: number;
}

export interface PlaybookBackupPayload {
  version?: number;
  exportedAt?: string;
  customPlays: Play[];
  customCountersByPlay: CustomCountersMap;
  rosterLabels: Partial<RosterLabels> | null;
}

export interface DefaultCourtPose {
  ballHolder: PlayerId;
  offense: PlayerPose;
  defense: PlayerPose;
}
