import { AgentCard } from './AgentCard';
import type { WorkflowStep } from '../types';

type Props = {
  steps: WorkflowStep[];
  isRunning: boolean;
};

export const Workflow = ({ steps, isRunning }: Props) => (
  <div className="space-y-4">
    {steps.map((step, index) => (
      <AgentCard key={step.id} step={step} isActive={step.status === 'running'} isLast={index === steps.length - 1} />
    ))}
    {isRunning && <p className="text-center text-sm text-cyan-200">The agents are working in sequence. Please wait…</p>}
  </div>
);
