import { ieltsReadingArticles } from './ieltsReadingData';

export const readingArticles = [
  {
    id: 'r1',
    title: 'Why Small Daily Habits Beat Intensive Cramming',
    level: 'B2',
    readTime: 4,
    topic: 'Learning Science',
    summary: 'Research on memory shows why fifteen focused minutes every day outperforms a single weekend marathon.',
    paragraphs: [
      'Many language learners start with huge enthusiasm, spending three hours on a Sunday memorizing lists of words. By Wednesday, however, most of those new expressions have faded. Cognitive scientists call this the spacing effect: our brains retain information far better when exposure is spread over time.',
      'When you revisit a grammar pattern or phrase a day or two after first seeing it, your brain has to work slightly harder to retrieve it. That effort strengthens the neural pathway. In contrast, cramming creates an illusion of mastery because the material feels familiar in short-term memory.',
      'Building a sustainable routine does not require dramatic lifestyle changes. Listening to a short podcast during your commute, reading one article over coffee, or writing three sentences before bed keeps English woven into daily life.',
    ],
    keyWords: [
      { word: 'enthusiasm', definition: 'Strong excitement and active interest in something.' },
      { word: 'retain', definition: 'To keep or continue to hold information in memory.' },
      { word: 'retrieve', definition: 'To bring information back from memory when needed.' },
      { word: 'sustainable', definition: 'Able to be maintained steadily over a long period.' },
    ],
    questions: [
      {
        id: 'r1-q1',
        prompt: 'What is the main advantage of the spacing effect?',
        options: [
          'It lets you memorize 100 words in one evening.',
          'Your brain remembers information better when practice is spread out.',
          'It removes the need to review vocabulary.',
        ],
        answer: 'Your brain remembers information better when practice is spread out.',
      },
      {
        id: 'r1-q2',
        prompt: 'Why does cramming create an illusion of mastery?',
        options: [
          'Because material feels familiar in short-term memory.',
          'Because podcasts are easier than books.',
          'Because weekend study is always stressful.',
        ],
        answer: 'Because material feels familiar in short-term memory.',
      },
    ],
  },
  {
    id: 'r2',
    title: 'Designing Calm Workspaces in a Hybrid World',
    level: 'B2–C1',
    readTime: 5,
    topic: 'Modern Work',
    summary: 'As teams split time between offices and home desks, intentional design shapes focus and collaboration.',
    paragraphs: [
      'Over the past decade, the traditional open-plan office promised effortless collaboration, yet many employees found themselves distracted by constant background noise. Today, organizations are rethinking physical and digital workspaces to balance deep focus with spontaneous conversation.',
      'Architects now favour modular layouts: quiet zones for analytical tasks, phone booths for quick calls, and bright communal tables for brainstorming. Equally important is lighting and acoustics, which subtly influence energy levels throughout the afternoon.',
      'Remote workers apply similar principles at home. Separating a dedicated desk from spaces meant for rest helps the mind switch cleanly between work mode and personal time.',
    ],
    keyWords: [
      { word: 'spontaneous', definition: 'Happening naturally without being planned in advance.' },
      { word: 'modular', definition: 'Built from separate units that can be arranged in different ways.' },
      { word: 'subtly', definition: 'In a quiet, delicate, or not immediately obvious way.' },
      { word: 'dedicated', definition: 'Reserved for one specific purpose.' },
    ],
    questions: [
      {
        id: 'r2-q1',
        prompt: 'What problem did many employees experience in traditional open-plan offices?',
        options: [
          'Too many private phone booths.',
          'Distraction from constant background noise.',
          'Lack of communal tables.',
        ],
        answer: 'Distraction from constant background noise.',
      },
      {
        id: 'r2-q2',
        prompt: 'Why do remote workers benefit from a dedicated desk?',
        options: [
          'It helps separate work mode from personal rest.',
          'It replaces the need for natural lighting.',
          'It eliminates all video calls.',
        ],
        answer: 'It helps separate work mode from personal rest.',
      },
    ],
  },
  {
    id: 'r3',
    title: 'The Art of Asking Better Questions',
    level: 'C1',
    readTime: 4,
    topic: 'Communication',
    summary: 'In interviews, meetings, and everyday conversations, open-ended questions unlock deeper insight.',
    paragraphs: [
      'Most people prepare what they want to say before an important conversation, but far fewer prepare what they want to ask. Yet a well-crafted question can shift an entire discussion from surface-level small talk to genuine understanding.',
      'Closed questions—those answered with a simple yes or no—are useful for confirming facts. Open questions starting with "how" or "what", however, invite the other person to share context, reasoning, and perspective.',
      'Equally powerful is the pause that follows. Giving someone a few extra seconds to think often leads to a more thoughtful, candid answer than rushing to fill the silence.',
    ],
    keyWords: [
      { word: 'genuine', definition: 'Real, sincere, and authentic.' },
      { word: 'perspective', definition: 'A particular way of viewing or thinking about something.' },
      { word: 'candid', definition: 'Honest, direct, and open in expression.' },
    ],
    questions: [
      {
        id: 'r3-q1',
        prompt: 'When are closed questions most useful?',
        options: [
          'For confirming specific facts.',
          'For encouraging long stories.',
          'For avoiding any silence.',
        ],
        answer: 'For confirming specific facts.',
      },
      {
        id: 'r3-q2',
        prompt: 'What happens when you pause after asking a question?',
        options: [
          'The conversation immediately ends.',
          'The other person often gives a more thoughtful, honest answer.',
          'It turns an open question into a closed one.',
        ],
        answer: 'The other person often gives a more thoughtful, honest answer.',
      },
    ],
  },
  ...ieltsReadingArticles,
];
