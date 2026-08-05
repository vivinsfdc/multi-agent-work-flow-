type Props = {
  progress: number;
  isRunning: boolean;
};

export const ProgressBar = ({ progress, isRunning }: Props) => (
  <div className="w-full">
    <div className="mb-2 flex items-center justify-between text-sm text-slate-400">
      <span>{isRunning ? 'Agents are collaborating…' : 'Workflow ready'}</span>
      <span>{progress}%</span>
    </div>
    <div className="h-2 overflow-hidden rounded-full bg-slate-800">
      <div className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-violet-500 to-emerald-400 transition-all duration-500" style={{ width: `${progress}%` }} />
    </div>
  </div>
);
