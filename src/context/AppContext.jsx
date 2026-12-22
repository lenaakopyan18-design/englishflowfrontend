import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { translations } from '../i18n/translations';
import { loadStorage, saveStorage } from '../utils/storage';
import { ToastList } from '../components/ui/Feedback';

const AppContext = createContext(null);

const DEFAULT_USER = {
  name: 'Nino Beridze',
  email: 'nino.beridze@example.com',
  level: 'B2 Upper-Intermediate',
  streakDays: 6,
};

const DEFAULT_COMPLETED_LESSONS = [1, 2];
const DEFAULT_KNOWN_WORDS = [];
const DEFAULT_READ_ARTICLES = ['r1'];
const DEFAULT_ACTIVITY = [
  { id: 'act-1', text: 'Completed Grammar Lesson 1: Narrative Tenses', date: '2026-12-19' },
  { id: 'act-2', text: 'Completed Grammar Lesson 2: Present Perfect', date: '2026-12-20' },
];

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('ef_theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('ef_lang');
    return saved === 'ka' ? 'ka' : 'en';
  });

  const [user, setUser] = useState(() => loadStorage('ef_user', DEFAULT_USER));
  const [isAuthenticated, setIsAuthenticated] = useState(() =>
    loadStorage('ef_auth', false)
  );
  const [accounts, setAccounts] = useState(() =>
    loadStorage('ef_accounts', [DEFAULT_USER])
  );

  const [completedLessons, setCompletedLessons] = useState(() =>
    loadStorage('ef_completed_lessons', DEFAULT_COMPLETED_LESSONS)
  );
  const [savedLessons, setSavedLessons] = useState(() => {
    const seededReset = localStorage.getItem('ef_saved_lessons_v2');
    const stored = loadStorage('ef_saved_lessons', []);
    if (!seededReset) {
      localStorage.setItem('ef_saved_lessons_v2', '1');
      if (stored.length === 1 && stored[0] === 1) return [];
    }
    return stored;
  });
  const [grammarProgress, setGrammarProgress] = useState(() =>
    loadStorage('ef_grammar_progress', {})
  );

  const [knownWords, setKnownWords] = useState(() =>
    loadStorage('ef_known_words', DEFAULT_KNOWN_WORDS).filter((id) => !/^w\d+$/.test(id))
  );
  const [savedWords, setSavedWords] = useState(() =>
    loadStorage('ef_saved_words', []).filter((id) => !/^w\d+$/.test(id))
  );
  const [customWords, setCustomWords] = useState(() =>
    loadStorage('ef_custom_words', [])
  );

  const [readArticles, setReadArticles] = useState(() =>
    loadStorage('ef_read_articles', DEFAULT_READ_ARTICLES)
  );
  const [savedArticles, setSavedArticles] = useState(() =>
    loadStorage('ef_saved_articles', [])
  );
  const [readingProgress, setReadingProgress] = useState(() =>
    loadStorage('ef_reading_progress', {})
  );

  const [exerciseResults, setExerciseResults] = useState(() =>
    loadStorage('ef_exercise_results', {})
  );

  const [chatMessages, setChatMessages] = useState(() =>
    loadStorage('ef_chat_messages', null)
  );

  const [recentActivity, setRecentActivity] = useState(() =>
    loadStorage('ef_recent_activity', DEFAULT_ACTIVITY)
  );

  const [toasts, setToasts] = useState([]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const notify = useCallback((message, type = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3000);
  }, []);

  const addActivity = useCallback((text) => {
    const entry = {
      id: `act-${Date.now()}`,
      text,
      date: new Date().toISOString().slice(0, 10),
    };
    setRecentActivity((prev) => [entry, ...prev].slice(0, 12));
  }, []);

  // Persist theme & lang
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('ef_theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    localStorage.setItem('ef_lang', lang);
  }, [lang]);

  // Persist user, auth & accounts
  useEffect(() => saveStorage('ef_user', user), [user]);
  useEffect(() => saveStorage('ef_auth', isAuthenticated), [isAuthenticated]);
  useEffect(() => saveStorage('ef_accounts', accounts), [accounts]);

  // Persist learning progress
  useEffect(() => saveStorage('ef_completed_lessons', completedLessons), [completedLessons]);
  useEffect(() => saveStorage('ef_saved_lessons', savedLessons), [savedLessons]);
  useEffect(() => saveStorage('ef_grammar_progress', grammarProgress), [grammarProgress]);
  useEffect(() => saveStorage('ef_known_words', knownWords), [knownWords]);
  useEffect(() => saveStorage('ef_saved_words', savedWords), [savedWords]);
  useEffect(() => saveStorage('ef_custom_words', customWords), [customWords]);
  useEffect(() => saveStorage('ef_read_articles', readArticles), [readArticles]);
  useEffect(() => saveStorage('ef_saved_articles', savedArticles), [savedArticles]);
  useEffect(() => saveStorage('ef_reading_progress', readingProgress), [readingProgress]);
  useEffect(() => saveStorage('ef_exercise_results', exerciseResults), [exerciseResults]);
  useEffect(() => {
    if (chatMessages !== null) {
      saveStorage('ef_chat_messages', chatMessages);
    }
  }, [chatMessages]);
  useEffect(() => saveStorage('ef_recent_activity', recentActivity), [recentActivity]);

  const t = translations[lang];

  // Auth actions (local demo)
  const loginDemo = (email) => {
    const normalized = email.trim().toLowerCase();
    const existing = accounts.find((acc) => acc.email.toLowerCase() === normalized);
    if (existing) {
      setUser(existing);
    } else {
      setUser((prev) => ({ ...prev, email: email.trim() }));
    }
    setIsAuthenticated(true);
    addActivity(`Signed in as ${existing ? existing.name : email.trim()}`);
    notify(t.auth.loginSuccess, 'success');
  };

  const registerDemo = ({ name, email }) => {
    const newUser = {
      name: name.trim(),
      email: email.trim(),
      level: 'B2 Upper-Intermediate',
      streakDays: 1,
    };
    setAccounts((prev) => {
      const filtered = prev.filter((a) => a.email.toLowerCase() !== newUser.email.toLowerCase());
      return [newUser, ...filtered];
    });
    setUser(newUser);
    setIsAuthenticated(true);
    addActivity(`Created account: ${newUser.name}`);
    notify(t.auth.registerSuccess, 'success');
  };

  const logoutDemo = () => {
    setIsAuthenticated(false);
    notify(t.auth.logoutSuccess, 'info');
  };

  // Grammar actions
  const toggleLessonComplete = (lessonId, title) => {
    const already = completedLessons.includes(lessonId);
    setCompletedLessons((prev) =>
      already ? prev.filter((id) => id !== lessonId) : [...prev, lessonId]
    );
    if (!already && title) {
      addActivity(`Completed Grammar Lesson ${lessonId}: ${title}`);
    }
    notify(already ? t.grammar.uncompletedToast : t.grammar.completedToast, already ? 'info' : 'success');
  };

  const toggleSaveLesson = (lessonId) => {
    const already = savedLessons.includes(lessonId);
    setSavedLessons((prev) =>
      already ? prev.filter((id) => id !== lessonId) : [...prev, lessonId]
    );
    notify(already ? t.grammar.unsavedToast : t.grammar.savedToast, 'info');
  };

  const saveGrammarProgress = (lessonId, data) => {
    setGrammarProgress((prev) => ({ ...prev, [lessonId]: data }));
  };

  const resetGrammarProgress = (lessonId) => {
    setGrammarProgress((prev) => {
      const next = { ...prev };
      delete next[lessonId];
      return next;
    });
  };

  // Vocabulary actions
  const toggleKnownWord = (wordId, wordLabel) => {
    const already = knownWords.includes(wordId);
    setKnownWords((prev) =>
      already ? prev.filter((id) => id !== wordId) : [...prev, wordId]
    );
    if (!already && wordLabel) {
      addActivity(`Marked word as known: "${wordLabel}"`);
    }
  };

  const toggleSaveWord = (wordId) => {
    const already = savedWords.includes(wordId);
    setSavedWords((prev) =>
      already ? prev.filter((id) => id !== wordId) : [...prev, wordId]
    );
    notify(already ? t.vocabulary.wordUnsavedToast : t.vocabulary.wordSavedToast, 'info');
  };

  const addCustomWord = (wordObj) => {
    const newWord = {
      ...wordObj,
      id: `cw-${Date.now()}`,
      isCustom: true,
    };
    setCustomWords((prev) => [newWord, ...prev]);
    setSavedWords((prev) => [newWord.id, ...prev]);
    addActivity(`Added custom word: "${newWord.word}"`);
    notify(t.vocabulary.wordAddedToast, 'success');
  };

  const updateCustomWord = (wordId, updatedFields) => {
    setCustomWords((prev) =>
      prev.map((w) => (w.id === wordId ? { ...w, ...updatedFields, id: w.id, isCustom: true } : w))
    );
    if (updatedFields.word) {
      addActivity(`Updated custom word: "${updatedFields.word}"`);
    }
    notify('Custom word updated.', 'success');
  };

  const deleteCustomWord = (wordId) => {
    setCustomWords((prev) => prev.filter((w) => w.id !== wordId));
    setKnownWords((prev) => prev.filter((id) => id !== wordId));
    setSavedWords((prev) => prev.filter((id) => id !== wordId));
    notify(t.vocabulary.wordDeletedToast, 'info');
  };

  // Reading actions
  const markArticleRead = (articleId, title) => {
    if (!readArticles.includes(articleId)) {
      setReadArticles((prev) => [...prev, articleId]);
      if (title) addActivity(`Read article: ${title}`);
    }
  };

  const toggleArticleRead = (articleId, title) => {
    const already = readArticles.includes(articleId);
    setReadArticles((prev) =>
      already ? prev.filter((id) => id !== articleId) : [...prev, articleId]
    );
    if (!already && title) addActivity(`Read article: ${title}`);
  };

  const toggleSaveArticle = (articleId) => {
    const already = savedArticles.includes(articleId);
    setSavedArticles((prev) =>
      already ? prev.filter((id) => id !== articleId) : [...prev, articleId]
    );
    notify(already ? t.reading.articleUnsavedToast : t.reading.articleSavedToast, 'info');
  };

  const saveReadingProgress = (articleId, data) => {
    setReadingProgress((prev) => ({ ...prev, [articleId]: data }));
  };

  const resetReadingProgress = (articleId) => {
    setReadingProgress((prev) => {
      const next = { ...prev };
      delete next[articleId];
      return next;
    });
  };

  // Exercises actions
  const saveExerciseResult = (exerciseId, result) => {
    setExerciseResults((prev) => ({ ...prev, [exerciseId]: result }));
  };

  const resetExerciseResult = (exerciseId) => {
    setExerciseResults((prev) => {
      const next = { ...prev };
      delete next[exerciseId];
      return next;
    });
  };

  const resetAllExercises = () => {
    setExerciseResults({});
  };

  const resetAllProgress = () => {
    setCompletedLessons([]);
    setSavedLessons([]);
    setGrammarProgress({});
    setKnownWords([]);
    setSavedWords([]);
    setCustomWords([]);
    setReadArticles([]);
    setSavedArticles([]);
    setReadingProgress({});
    setExerciseResults({});
    setRecentActivity([]);
    notify('Progress has been reset.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        setTheme,
        lang,
        setLang,
        t,
        user,
        setUser,
        isAuthenticated,
        loginDemo,
        registerDemo,
        logoutDemo,
        completedLessons,
        toggleLessonComplete,
        savedLessons,
        toggleSaveLesson,
        grammarProgress,
        saveGrammarProgress,
        resetGrammarProgress,
        knownWords,
        toggleKnownWord,
        savedWords,
        toggleSaveWord,
        customWords,
        addCustomWord,
        updateCustomWord,
        deleteCustomWord,
        readArticles,
        markArticleRead,
        toggleArticleRead,
        savedArticles,
        toggleSaveArticle,
        readingProgress,
        saveReadingProgress,
        resetReadingProgress,
        exerciseResults,
        saveExerciseResult,
        resetExerciseResult,
        resetAllExercises,
        chatMessages,
        setChatMessages,
        recentActivity,
        addActivity,
        resetAllProgress,
        notify,
      }}
    >
      {children}
      <ToastList toasts={toasts} onDismiss={dismissToast} />
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
