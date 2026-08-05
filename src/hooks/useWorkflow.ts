import { useMemo, useState } from 'react';
import { agentDefinitions } from '../services/agents';
import type { EssayResult, WorkflowStep, AgentStatus } from '../types';

const createInitialSteps = (): WorkflowStep[] =>
  agentDefinitions.map((agent) => ({
    id: agent.id,
    name: agent.name,
    icon: agent.icon,
    status: 'waiting' as AgentStatus,
    output: '',
  }));

export const useWorkflow = () => {
  const [steps, setSteps] = useState<WorkflowStep[]>(() => createInitialSteps());
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [essay, setEssay] = useState<EssayResult | null>(null);

  const resetWorkflow = () => {
    setSteps(createInitialSteps());
    setProgress(0);
    setEssay(null);
    setIsRunning(false);
  };

  const runWorkflow = async (topic: string) => {
    const initialSteps = createInitialSteps();
    setSteps(initialSteps);
    setProgress(0);
    setEssay(null);
    setIsRunning(true);

    let workflowSteps = initialSteps;
    const startedAt = Date.now();

    for (let index = 0; index < agentDefinitions.length; index += 1) {
      const agent = agentDefinitions[index];
      workflowSteps = workflowSteps.map((step, stepIndex) =>
        stepIndex === index ? { ...step, status: 'running' as AgentStatus, output: 'Thinking…' } : step,
      );
      setSteps(workflowSteps);
      setProgress(Math.round(((index + 1) / agentDefinitions.length) * 100));

      const result = await agent.run({ topic });

      workflowSteps = workflowSteps.map((step, stepIndex) =>
        stepIndex === index
          ? {
              ...step,
              status: 'completed' as AgentStatus,
              output: result.output,
              summary: result.summary,
              bullets: result.bullets,
              sections: result.sections,
            }
          : step,
      );
      setSteps(workflowSteps);

      if (agent.id === 'writing' && result.title && result.output) {
        setEssay({
          title: result.title,
          essay: result.output,
          wordCount: result.wordCount ?? 0,
          readingTime: result.readingTime ?? '1 min read',
        });
      }

      if (index < agentDefinitions.length - 1) {
        await new Promise((resolve) => window.setTimeout(resolve, 700));
      }
    }

    const elapsed = Date.now() - startedAt;
    const finalDelay = Math.max(0, 500 - elapsed);
    if (finalDelay > 0) {
      await new Promise((resolve) => window.setTimeout(resolve, finalDelay));
    }

    setIsRunning(false);
    setProgress(100);
  };

  const currentStep = useMemo(() => steps.find((step) => step.status === 'running'), [steps]);

  return { steps, isRunning, progress, essay, currentStep, runWorkflow, resetWorkflow };
};
