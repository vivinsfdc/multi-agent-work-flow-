import type { AgentDefinition, WorkflowContext, AgentResult } from '../types';

const fallbackTopics = [
  'Surviving Monday mornings',
  'Grocery shopping while hungry',
  'The mystery of missing socks',
  'Trying to fold a fitted sheet',
  'Talking to customer support',
  'Forgetting why you entered a room',
];

const pickTopic = (input: string) => {
  const trimmed = input.trim();
  if (trimmed) return trimmed;
  return fallbackTopics[Math.floor(Math.random() * fallbackTopics.length)];
};

const buildEssay = (topic: string) => {
  const title = `${topic} and the Fine Art of Chaos`;
  const topicPhrase = topic.toLowerCase();
  const essay = `There is a special kind of optimism that arrives right before ${topicPhrase}. You tell yourself it will be simple, quick, and mildly annoying in the way all ordinary tasks are. Then, almost immediately, ${topicPhrase} proves you wrong. What should have been a harmless little errand becomes a full-scale personal drama, complete with overconfidence, confusion, and the quiet suspicion that the universe is enjoying this.

The first problem with ${topicPhrase} is that it always begins with a false sense of control. You walk in believing you know exactly what you are doing. You have a plan. You have a goal. You have a reasonable amount of patience. Then one tiny detail goes sideways and suddenly you are conducting a private investigation into why this has become so emotionally complicated. A simple situation turns into a story, and the story quickly becomes a performance with you as the lead actor and the nearest object as the supporting cast.

The second problem is that ${topicPhrase} has a way of making ordinary people sound dramatic. You are not just dealing with the task; you are dealing with the idea of the task. You are standing there, breathing a little too heavily, muttering things that sound like speeches from a very tired hero. A normal inconvenience becomes a crisis. A minor delay becomes a personal betrayal. Somewhere between the first mistake and the second, your confidence is replaced by a determined shrug and a snack.

And yet, that is why ${topicPhrase} is so strangely memorable. It reminds you that life is not always organized, efficient, or sensible, and that is probably fine. The world keeps asking you to handle awkward moments with grace, and most of the time you do it with a little stubbornness, a little humor, and a lot of pretending you knew what you were doing all along. So the next time ${topicPhrase} appears, you may not be prepared, but at least you will be familiar with the ritual.`;

  return { title, essay };
};

export const agentDefinitions: AgentDefinition[] = [
  {
    id: 'topic',
    name: 'Topic Agent',
    icon: '🧠',
    description: 'Chooses a witty topic or uses the user input.',
    run: async (context: WorkflowContext) => ({
      output: pickTopic(context.topic),
    }),
  },
  {
    id: 'idea',
    name: 'Idea Agent',
    icon: '💡',
    description: 'Turns the topic into funny observations and punchlines.',
    run: async (context: WorkflowContext) => ({
      output: `A playful set of ideas for ${context.topic || 'the topic'}.`,
      bullets: [
        'The topic feels like a tiny personal disaster with excellent timing.',
        'Every complication becomes a dramatic monologue delivered to the nearest mirror.',
        'The stakes are low, but the emotional investment is suspiciously high.',
        'A normal inconvenience becomes a full-blown character study.',
      ],
    }),
  },
  {
    id: 'outline',
    name: 'Outline Agent',
    icon: '🗂️',
    description: 'Creates a simple structure for the essay.',
    run: async () => ({
      output: 'A cheerful outline for the essay.',
      sections: ['Introduction: open with a relatable panic', 'Body 1: describe the chaos', 'Body 2: turn the mess into a running joke', 'Conclusion: end with a wry wink'],
    }),
  },
  {
    id: 'writing',
    name: 'Writing Agent',
    icon: '✍️',
    description: 'Writes the full humorous essay.',
    run: async (context: WorkflowContext) => {
      const { title, essay } = buildEssay(context.topic);
      return {
        title,
        output: essay,
        wordCount: essay.split(/\s+/).filter(Boolean).length,
        readingTime: `${Math.max(1, Math.ceil(essay.split(/\s+/).filter(Boolean).length / 200))} min read`,
      };
    },
  },
  {
    id: 'comedy',
    name: 'Comedy Editor Agent',
    icon: '🎭',
    description: 'Polishes the punchlines and flow.',
    run: async () => ({
      output: 'The draft was sharpened with stronger timing, callbacks, and a more confident rhythm.',
      summary: 'Added sharper punchlines, tightened repeated beats, and made the ending land better.',
    }),
  },
  {
    id: 'final',
    name: 'Final Editor Agent',
    icon: '✨',
    description: 'Applies final grammar and clarity polish.',
    run: async () => ({
      output: 'The final version is polished, clear, and ready to share.',
    }),
  },
];
