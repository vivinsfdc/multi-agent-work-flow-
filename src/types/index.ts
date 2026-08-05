export type AgentStatus = 'waiting' | 'running' | 'completed';

export interface AgentDefinition {
  id: string;
  name: string;
  icon: string;
  description: string;
  run: (context: WorkflowContext) => Promise<AgentResult>;
}

export interface WorkflowContext {
  topic: string;
  previousOutput?: string;
}

export interface AgentResult {
  title?: string;
  output: string;
  summary?: string;
  bullets?: string[];
  sections?: string[];
  wordCount?: number;
  readingTime?: string;
}

export interface WorkflowStep {
  id: string;
  name: string;
  icon: string;
  status: AgentStatus;
  output: string;
  summary?: string;
  bullets?: string[];
  sections?: string[];
}

export interface EssayResult {
  title: string;
  essay: string;
  wordCount: number;
  readingTime: string;
}
