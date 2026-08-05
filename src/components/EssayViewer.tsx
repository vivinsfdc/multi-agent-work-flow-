import type { EssayResult } from '../types';

type Props = {
  essay: EssayResult;
  onCopy: () => void;
  onDownloadMarkdown: () => void;
  onDownloadTxt: () => void;
};

export const EssayViewer = ({ essay, onCopy, onDownloadMarkdown, onDownloadTxt }: Props) => (
  <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-6 shadow-2xl shadow-black/20">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Final output</p>
        <h3 className="mt-2 text-2xl font-semibold text-white">{essay.title}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        <button onClick={onCopy} className="rounded-full border border-white/15 px-4 py-2 text-sm transition hover:bg-white/10">Copy</button>
        <button onClick={onDownloadMarkdown} className="rounded-full border border-white/15 px-4 py-2 text-sm transition hover:bg-white/10">Download .md</button>
        <button onClick={onDownloadTxt} className="rounded-full border border-white/15 px-4 py-2 text-sm transition hover:bg-white/10">Download .txt</button>
      </div>
    </div>

    <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-400">
      <span>Word count: {essay.wordCount}</span>
      <span>Reading time: {essay.readingTime}</span>
    </div>

    <article className="mt-6 whitespace-pre-line text-[1rem] leading-8 text-slate-200">{essay.essay}</article>
  </div>
);
