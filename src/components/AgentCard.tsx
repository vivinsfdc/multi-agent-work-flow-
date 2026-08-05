import type { WorkflowStep } from '../types';

type Props = {
  step: WorkflowStep;
  isActive: boolean;
  isLast: boolean;
};

const statusStyles = {
  waiting: 'border-slate-700/70 bg-slate-900/50 text-slate-300',
  running: 'border-cyan-400/70 bg-cyan-500/10 text-cyan-100 shadow-[0_0_30px_rgba(34,211,238,0.2)]',
  completed: 'border-emerald-400/70 bg-emerald-500/10 text-emerald-100',
};

export const AgentCard = ({ step, isActive, isLast }: Props) => {
  const isRunning = step.status === 'running';

  return (
    <div className="relative">
      <div className={`rounded-2xl border p-4 transition-all duration-300 ${statusStyles[step.status]} ${isActive ? 'scale-[1.01]' : ''}`}>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-xl">
              {step.icon}
            </div>
            <div>
              <p className="font-semibold">{step.name}</p>
              <p className="text-sm opacity-80">{step.status === 'completed' ? 'Completed' : step.status === 'running' ? 'Running' : 'Waiting'}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {step.status === 'completed' && <span className="text-xl">✅</span>}
            {isRunning && <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-cyan-300" />}
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-white/10 bg-slate-950/40 p-3 text-sm leading-6">
          {step.status === 'waiting' && <p className="opacity-70">Waiting for the next step...</p>}
          {step.status === 'running' && <p className="text-cyan-100">Thinking creatively…</p>}
          {step.status === 'completed' && (
            <div className="space-y-3">
              {step.summary && <p className="text-emerald-100">{step.summary}</p>}
              {step.bullets && (
                <ul className="list-disc space-y-1 pl-5">
                  {step.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
              {step.sections && (
                <ul className="space-y-1">
                  {step.sections.map((section) => (
                    <li key={section} className="rounded-lg bg-white/5 px-3 py-2">{section}</li>
                  ))}
                </ul>
              )}
              {step.output && !step.bullets && !step.sections && <p>{step.output}</p>}
            </div>
          )}
        </div>
      </div>
      {!isLast && <div className="my-3 flex justify-center text-slate-500">↓</div>}
    </div>
  );
};
