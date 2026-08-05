type Props = {
  topic: string;
  setTopic: (value: string) => void;
  onGenerate: () => void;
  isRunning: boolean;
};

export const Hero = ({ topic, setTopic, onGenerate, isRunning }: Props) => (
  <section className="rounded-[2rem] border border-white/10 bg-slate-900/60 p-8 shadow-2xl shadow-black/20 backdrop-blur-xl">
    <div className="max-w-3xl">
      <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Multi-agent writing studio</p>
      <h1 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Watch AI agents collaborate to produce a funny essay.</h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-300">
        Enter a topic or leave it blank for the Topic Agent to pick something delightfully ridiculous. Then watch the workflow unfold from idea to final draft.
      </p>
    </div>

    <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_auto]">
      <input
        value={topic}
        onChange={(event) => setTopic(event.target.value)}
        placeholder="Try: surviving Monday mornings, missing socks, or customer support"
        className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-base text-slate-100 outline-none ring-0 placeholder:text-slate-500"
      />
      <button
        onClick={onGenerate}
        disabled={isRunning}
        className="rounded-2xl bg-gradient-to-r from-cyan-500 via-violet-500 to-emerald-400 px-6 py-3 font-semibold text-slate-950 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isRunning ? 'Generating…' : 'Generate Essay'}
      </button>
    </div>
  </section>
);
