import { useEffect, useState } from 'react';
import { Hero } from '../components/Hero';
import { ProgressBar } from '../components/ProgressBar';
import { Workflow } from '../components/Workflow';
import { EssayViewer } from '../components/EssayViewer';
import { useWorkflow } from '../hooks/useWorkflow';

const readStoredEssays = () => {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(window.localStorage.getItem('multi-agent-essays') || '[]');
  } catch {
    return [];
  }
};

const App = () => {
  const [topic, setTopic] = useState('');
  const [savedEssays, setSavedEssays] = useState<string[]>(readStoredEssays);
  const { steps, isRunning, progress, essay, runWorkflow } = useWorkflow();

  useEffect(() => {
    if (essay) {
      const next = [essay.title, ...savedEssays].slice(0, 5);
      setSavedEssays(next);
      window.localStorage.setItem('multi-agent-essays', JSON.stringify(next));
    }
  }, [essay]);

  const handleGenerate = async () => {
    await runWorkflow(topic);
  };

  const handleCopy = async () => {
    if (!essay) return;
    await navigator.clipboard.writeText(`${essay.title}\n\n${essay.essay}`);
  };

  const handleDownload = (extension: 'md' | 'txt') => {
    if (!essay) return;
    const blob = new Blob([`${essay.title}\n\n${essay.essay}`], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `essay.${extension}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-transparent px-4 py-6 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <Hero topic={topic} setTopic={setTopic} onGenerate={handleGenerate} isRunning={isRunning} />

        <div className="rounded-[2rem] border border-white/10 bg-slate-900/50 p-6 backdrop-blur-xl">
          <ProgressBar progress={progress} isRunning={isRunning} />
          <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <Workflow steps={steps} isRunning={isRunning} />
            <div className="space-y-4 rounded-3xl border border-white/10 bg-slate-950/50 p-5">
              <h2 className="text-xl font-semibold">Recent essays</h2>
              {savedEssays.length === 0 ? (
                <p className="text-sm text-slate-400">No essays generated yet.</p>
              ) : (
                <ul className="space-y-2 text-sm text-slate-300">
                  {savedEssays.map((item, index) => (
                    <li key={`${item}-${index}`} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">{item}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {essay && <EssayViewer essay={essay} onCopy={handleCopy} onDownloadMarkdown={() => handleDownload('md')} onDownloadTxt={() => handleDownload('txt')} />}
      </div>
    </div>
  );
};

export default App;
