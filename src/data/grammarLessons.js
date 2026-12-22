import { grammarLessonsPart1 } from './grammarLessonsPart1';
import { grammarLessonsPart2 } from './grammarLessonsPart2';
import { grammarLessonsPart3 } from './grammarLessonsPart3';

export const grammarCategories = [
  { id: 'all', label: { en: 'All Topics', ka: 'ყველა თემა' } },
  { id: 'tenses', label: { en: 'Tenses & Time', ka: 'დროები' } },
  { id: 'modals', label: { en: 'Conditionals & Modals', ka: 'პირობითი და მოდალური' } },
  { id: 'structures', label: { en: 'Sentence Structures', ka: 'წინადადების სტრუქტურა' } },
  { id: 'determiners', label: { en: 'Articles & Comparisons', ka: 'არტიკლები და შედარება' } },
  { id: 'emphasis', label: { en: 'Emphasis & Style', ka: 'აქცენტი და სტილი' } },
];

const categoryById = {
  1: 'tenses',
  2: 'tenses',
  3: 'tenses',
  4: 'modals',
  5: 'modals',
  6: 'structures',
  7: 'structures',
  8: 'modals',
  9: 'structures',
  10: 'structures',
  11: 'emphasis',
  12: 'structures',
  13: 'tenses',
  14: 'tenses',
  15: 'modals',
  16: 'determiners',
  17: 'determiners',
  18: 'emphasis',
};

export const grammarLessons = [
  ...grammarLessonsPart1,
  ...grammarLessonsPart2,
  ...grammarLessonsPart3,
].map((lesson) => ({
  ...lesson,
  category: lesson.category || categoryById[lesson.id] || 'structures',
}));
