export type ProvenanceTag = "verified_fact" | "illustrative_scenario";

export interface Claim {
  text: string;
  provenance: ProvenanceTag;
  source?: string; 
}

export interface WhatIfControl {
  key: string;
  label: string;
  type: "toggle" | "select";
  defaultValue: boolean | string;
  options?: Array<{ value: string; label: string }>; 
  description?: string;
}

export interface ModuleSpec {
  id: string;
  title: string;
  subtitle?: string;
  role: "protagonist" | "supporting";
  layer: number;            
  position: [number, number, number]; 
  subLayers?: string[];     
  summary: string;
  sandbox: {
    plugin: string;         
    config: Record<string, unknown>;
  };
  inspector: {
    concept: Claim;
    mechanism: Claim;
    example: Claim;
    insight: Claim;
  };
  microWalkthrough?: Array<{ id: string; label: string; question: string; badge?: string }>;
  handoffTo?: { moduleId: string; label: string };
  whatIf?: WhatIfControl[];
}

export interface EdgeSpec {
  id: string;
  from: string;             
  to: string;               
  kind: "data" | "normative" | "decision" | "feedback";
  label?: string;
}

export interface ChapterSpec {
  id: string;
  title: string;
  subtitle?: string;
  phase: "macro" | "exploded" | "micro" | "case" | "macro-return";
  view: "macro" | "exploded" | "micro" | "assemble";
  focus: string[];          
  caseId: string;
  variantId?: string;
  stepIndex?: number;       
  narrative: Claim;         
}

export interface CaseEventSpec {
  id: string;
  time: number;             
  title: string;
  moduleId: string;         
  edgeId?: string;          
  summary: string;
  provenance: ProvenanceTag;
  source?: string;
  payload: Record<string, unknown>; 
}

export interface CaseVariantSpec {
  id: string;
  label: string;
  description?: string;
  events: CaseEventSpec[];
}

export interface CaseSpec {
  id: string;
  title: string;
  summary: string;
  defaultVariantId: string;
  variants: CaseVariantSpec[];
}

export interface ExplorerSpec {
  version: "1.0";
  meta: {
    title: string;
    subtitle: string;
    heroHook?: { badge?: string; title: string; packetLabel: string; normalOutcome: string; hiddenEffect: string };
    language?: "zh-CN" | "en";
    thesis: Claim;          
    contrast?: Array<{
      baseline: string;
      limitation: Claim;
    }>;
  };
  modules: ModuleSpec[];
  edges: EdgeSpec[];
  chapters: ChapterSpec[];
  cases: CaseSpec[];
  assets?: Record<string, string>; 
}

export type ExplorerMode = "guided" | "explore";
export type ViewMode = "macro" | "exploded" | "micro" | "assemble";

export interface BreadcrumbItem {
  label: string;
  view: ViewMode;
  focus: string[];
  chapterId?: string;
}

export interface ExplorerState {
  microStep: Record<string, number>;
  revision: number;
  mode: ExplorerMode;
  view: ViewMode;
  focus: string[];                  
  traceModuleId: string | null;     
  chapterId: string;
  caseId: string;
  variantId: string;
  stepIndex: number;                
  playing: boolean;
  whatIf: Record<string, Record<string, boolean | string>>; 
  breadcrumb: BreadcrumbItem[];
}

export type ExplorerCommand =
  | { type: "micro/step"; moduleId: string; index: number }
  | { type: "mode/set"; mode: ExplorerMode }
  | { type: "view/set"; view: ViewMode }
  | { type: "focus/set"; ids: string[]; openMicro?: boolean }
  | { type: "trace/set"; moduleId: string | null }
  | { type: "chapter/select"; id: string }
  | { type: "case/select"; caseId: string; variantId?: string }
  | { type: "transport/play" }
  | { type: "transport/pause" }
  | { type: "transport/reset" }
  | { type: "transport/step"; direction: -1 | 1 }
  | { type: "transport/seek"; stepIndex: number }
  | { type: "whatif/set"; moduleId: string; key: string; value: boolean | string }
  | { type: "whatif/reset"; moduleId?: string };

export interface ExplorerBus {
  dispatch(command: ExplorerCommand): void;
  getState(): Readonly<ExplorerState>;
  subscribe(fn: (state: Readonly<ExplorerState>) => void): () => void;
}

export interface SandboxContext {
  moduleId: string;
  moduleSpec: ModuleSpec;
  spec: ExplorerSpec;
  bus: ExplorerBus;
  reducedMotion: boolean;
}

export interface SandboxPlugin {
  mount(container: HTMLElement, ctx: SandboxContext): void;
  update(state: Readonly<ExplorerState>): void;
  destroy(): void;
}

export type SandboxFactory = () => SandboxPlugin;
