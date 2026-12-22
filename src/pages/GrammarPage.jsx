import { useEffect, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { grammarCategories, grammarLessons } from '../data/grammarLessons';
import { shuffleOptions } from '../utils/shuffleOptions';
import { Card, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { AlertBanner, EmptyState } from '../components/ui/Feedback';
import './GrammarPage.css';

export function GrammarPage() {
  const {
    lang,
    t,
    completedLessons,
    toggleLessonComplete,
    savedLessons,
    toggleSaveLesson,
    grammarProgress,
    saveGrammarProgress,
    resetGrammarProgress,
    addActivity,
  } = useApp();

  const [lessonFilter, setLessonFilter] = useState('all'); // 'all' | 'saved'
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedId, setSelectedId] = useState(1);
  const [showMore, setShowMore] = useState(false);
  const [showExplanations, setShowExplanations] = useState(false);

  const baseLessons =
    lessonFilter === 'saved'
      ? grammarLessons.filter((l) => savedLessons.includes(l.id))
      : grammarLessons;

  const visibleLessons =
    selectedCategory === 'all'
      ? baseLessons
      : baseLessons.filter((l) => l.category === selectedCategory);

  const groupedLessons = grammarCategories
    .filter((cat) => cat.id !== 'all')
    .map((cat) => ({
      ...cat,
      items: visibleLessons.filter((l) => l.category === cat.id),
    }))
    .filter((g) => g.items.length > 0);

  const lesson =
    visibleLessons.find((l) => l.id === selectedId) || visibleLessons[0] || null;

  const currentIdx = lesson ? visibleLessons.findIndex((l) => l.id === lesson.id) : -1;
  const activeCategoryLabel = lesson
    ? grammarCategories.find((c) => c.id === lesson.category)?.label[lang] || ''
    : '';

  const savedState = lesson ? grammarProgress[lesson.id] : null;
  const [answers, setAnswers] = useState(savedState?.answers || {});
  const [checked, setChecked] = useState(Boolean(savedState?.checked));

  useEffect(() => {
    if (!lesson) return;
    const st = grammarProgress[lesson.id];
    setAnswers(st?.answers || {});
    setChecked(Boolean(st?.checked));
  }, [lesson?.id, grammarProgress]);

  const selectLesson = (id) => {
    setSelectedId(id);
    setShowMore(false);
    setShowExplanations(false);
  };

  const handleAnswer = (qId, val) => {
    const nextAnswers = { ...answers, [qId]: val };
    setAnswers(nextAnswers);
    setChecked(false);
    if (lesson) {
      saveGrammarProgress(lesson.id, {
        answers: nextAnswers,
        checked: false,
        score: 0,
        total: lesson.practice.length,
      });
    }
  };

  const correctCount = lesson
    ? lesson.practice.reduce((acc, q) => {
        const userAns = (answers[q.id] || '').trim().toLowerCase();
        return userAns === q.answer.toLowerCase() ? acc + 1 : acc;
      }, 0)
    : 0;

  const handleCheck = () => {
    if (!lesson) return;
    setChecked(true);
    saveGrammarProgress(lesson.id, {
      answers,
      checked: true,
      score: correctCount,
      total: lesson.practice.length,
    });
    addActivity(
      `Checked Grammar Lesson ${lesson.id} practice (${correctCount}/${lesson.practice.length})`
    );
  };

  const handleResetPractice = () => {
    if (!lesson) return;
    setAnswers({});
    setChecked(false);
    setShowExplanations(false);
    resetGrammarProgress(lesson.id);
  };

  const isCompleted = lesson ? completedLessons.includes(lesson.id) : false;
  const isSaved = lesson ? savedLessons.includes(lesson.id) : false;

  return (
    <div>
      <div className="page-header">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '12px',
            flexWrap: 'wrap',
          }}
        >
          <div>
            <h1 className="page-title">{t.grammar.title}</h1>
            <p className="page-subtitle">{t.grammar.subtitle}</p>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              className={`topic-pill ${lessonFilter === 'all' ? 'active' : ''}`}
              onClick={() => setLessonFilter('all')}
            >
              {t.common.all} ({grammarLessons.length})
            </button>
            <button
              type="button"
              className={`topic-pill ${lessonFilter === 'saved' ? 'active' : ''}`}
              onClick={() => setLessonFilter('saved')}
            >
              {t.common.saved} ({savedLessons.length})
            </button>
          </div>
        </div>
      </div>

      <div className="grammar-categories-bar" role="tablist" aria-label="Grammar categories">
        {grammarCategories.map((cat) => {
          const count =
            cat.id === 'all'
              ? baseLessons.length
              : baseLessons.filter((l) => l.category === cat.id).length;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              className={`topic-pill ${selectedCategory === cat.id ? 'active' : ''}`}
              onClick={() => {
                setSelectedCategory(cat.id);
                setShowMore(false);
                setShowExplanations(false);
              }}
            >
              {cat.label[lang]} ({count})
            </button>
          );
        })}
      </div>

      {!lesson ? (
        <Card padding="lg">
          <EmptyState
            icon={Bookmark}
            title={t.grammar.noSavedLessonsTitle}
            description={t.grammar.noSavedLessonsDesc}
            action={
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setLessonFilter('all');
                  setSelectedCategory('all');
                }}
              >
                {t.common.all}
              </Button>
            }
          />
        </Card>
      ) : (
        <div className="grammar-layout">
          <div className="grammar-lesson-list" role="tablist" aria-label={t.grammar.lessonsList}>
            {groupedLessons.map((group) => (
              <div key={group.id} className="grammar-group-section">
                <div className="grammar-group-heading">
                  {group.label[lang]}
                </div>
                {group.items.map((item) => {
                  const done = completedLessons.includes(item.id);
                  const saved = savedLessons.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={item.id === lesson.id}
                      className={`grammar-lesson-btn ${item.id === lesson.id ? 'active' : ''}`}
                      onClick={() => selectLesson(item.id)}
                    >
                      <div>
                        <span className="grammar-lesson-num">
                          {t.grammar.lessonLabel} {item.id} · {item.level}
                        </span>
                        <span>{item.title}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px', flexShrink: 0 }}>
                        {saved && <Bookmark size={14} color="var(--color-brand)" fill="var(--color-brand)" />}
                        {done && <CheckCircle2 size={16} color="var(--color-success)" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="grammar-content">
            <Card padding="lg">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '12px',
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
                    <span className="badge badge-brand">
                      {t.grammar.lessonLabel} {lesson.id} · {lesson.level}
                    </span>
                    {activeCategoryLabel && (
                      <span className="badge badge-neutral">{activeCategoryLabel}</span>
                    )}
                  </div>
                  <h2 style={{ fontSize: '1.35rem', fontWeight: 700 }}>{lesson.title}</h2>
                  <p style={{ color: 'var(--text-secondary)', marginTop: '6px', fontSize: '0.95rem' }}>
                    {lesson.summary[lang]}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <Button
                    variant={isSaved ? 'secondary' : 'outline'}
                    size="sm"
                    onClick={() => toggleSaveLesson(lesson.id)}
                  >
                    <Bookmark
                      size={15}
                      color={isSaved ? 'var(--color-brand)' : 'currentColor'}
                      fill={isSaved ? 'var(--color-brand)' : 'none'}
                    />
                    {isSaved ? t.common.savedItem : t.common.saveItem}
                  </Button>

                  <Button
                    variant={isCompleted ? 'secondary' : 'outline'}
                    size="sm"
                    onClick={() => toggleLessonComplete(lesson.id, lesson.title)}
                  >
                    <CheckCircle2
                      size={15}
                      color={isCompleted ? 'var(--color-success)' : 'currentColor'}
                    />
                    {isCompleted ? t.grammar.completedBadge : t.grammar.markCompleted}
                  </Button>
                </div>
              </div>
              <p style={{ marginTop: '14px', fontSize: '0.92rem', color: 'var(--text-primary)' }}>
                {lesson.intro[lang]}
              </p>
            </Card>

            <Card padding="lg">
              <CardHeader title={t.grammar.howItWorks} />
              <div className="grammar-rule-grid">
                {lesson.howItWorks.map((item, idx) => (
                  <div key={idx} className="grammar-rule-box">
                    <div className="grammar-rule-title">{item.rule}</div>
                    <div className="grammar-rule-desc">{item.description}</div>
                    <div className="grammar-rule-example">{item.example}</div>
                  </div>
                ))}
              </div>
            </Card>

            <Card padding="lg">
              <CardHeader title={t.grammar.examples} />
              <div className="grammar-list">
                {lesson.examples.map((ex, idx) => (
                  <div key={idx} className="grammar-example-row">
                    <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>{ex.sentence}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                      {ex.note}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card padding="lg">
              <CardHeader title={t.grammar.inRealLife} />
              <div className="grammar-list">
                {lesson.inRealLife.map((item, idx) => (
                  <div key={idx} style={{ fontSize: '0.9rem' }}>
                    <span className="badge badge-neutral" style={{ marginRight: '8px' }}>
                      {item.context}
                    </span>
                    <span>{item.sentence}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card padding="lg">
              <CardHeader title={t.grammar.commonMistakes} />
              <div className="grammar-list">
                {lesson.commonMistakes.map((m, idx) => (
                  <div key={idx} className="grammar-mistake-row">
                    <div>
                      <strong>{t.grammar.wrong}:</strong>{' '}
                      <span className="mistake-wrong">{m.wrong}</span>
                    </div>
                    <div>
                      <strong>{t.grammar.correct}:</strong>{' '}
                      <span className="mistake-correct">{m.correct}</span>
                    </div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.83rem' }}>
                      <strong>{t.grammar.why}:</strong> {m.why}
                    </div>
                  </div>
                ))}
              </div>

              {lesson.moreNotes?.length > 0 && (
                <div style={{ marginTop: '16px' }}>
                  <Button variant="ghost" size="sm" onClick={() => setShowMore((prev) => !prev)}>
                    {showMore ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    {showMore ? t.grammar.hideMore : t.grammar.showMore}
                  </Button>

                  {showMore && (
                    <div className="grammar-list" style={{ marginTop: '12px' }}>
                      {lesson.moreNotes.map((note, idx) => (
                        <div key={idx} className="grammar-rule-box">
                          <div className="grammar-rule-title">{note.title}</div>
                          <div className="grammar-rule-desc" style={{ marginBottom: 0 }}>
                            {note.text}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </Card>

            <Card padding="lg">
              <CardHeader
                title={t.grammar.practice}
                action={
                  checked && (
                    <span
                      className={`badge ${
                        correctCount === lesson.practice.length ? 'badge-success' : 'badge-brand'
                      }`}
                    >
                      {t.grammar.scoreLabel}: {correctCount} / {lesson.practice.length}
                    </span>
                  )
                }
              />
              <div className="grammar-list">
                {lesson.practice.map((q, idx) => {
                  const userVal = (answers[q.id] || '').trim().toLowerCase();
                  const isRight = userVal === q.answer.toLowerCase();

                  return (
                    <div key={q.id} className="practice-question">
                      <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>
                        {idx + 1}. {q.prompt}
                      </div>

                      {q.type === 'choice' ? (
                        <div className="practice-options">
                          {shuffleOptions(q.options, q.id).map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              className={`practice-opt-btn ${answers[q.id] === opt ? 'selected' : ''}`}
                              onClick={() => handleAnswer(q.id, opt)}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <Input
                          value={answers[q.id] || ''}
                          onChange={(e) => handleAnswer(q.id, e.target.value)}
                          placeholder={t.grammar.typeAnswer}
                        />
                      )}

                      {(checked || showExplanations) && (
                        <AlertBanner variant={checked ? (isRight ? 'success' : 'error') : 'info'}>
                          <strong>{q.answer}</strong> — {q.explanation}
                        </AlertBanner>
                      )}
                    </div>
                  );
                })}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '16px' }}>
                <Button onClick={handleCheck}>{t.grammar.checkAnswers}</Button>
                <Button
                  variant="outline"
                  onClick={() => setShowExplanations((prev) => !prev)}
                >
                  {showExplanations ? t.grammar.hideAnswers : t.grammar.showAnswers}
                </Button>
                {(checked || Object.keys(answers).length > 0) && (
                  <Button variant="ghost" onClick={handleResetPractice}>
                    <RotateCcw size={14} />
                    {t.grammar.resetPractice}
                  </Button>
                )}
              </div>
            </Card>

            {visibleLessons.length > 1 && (
              <div className="grammar-nav-footer">
                <Button
                  variant="outline"
                  disabled={currentIdx <= 0}
                  onClick={() => selectLesson(visibleLessons[currentIdx - 1].id)}
                >
                  <ChevronLeft size={16} />
                  {t.grammar.prevLesson}
                </Button>
                <Button
                  variant="outline"
                  disabled={currentIdx >= visibleLessons.length - 1}
                  onClick={() => selectLesson(visibleLessons[currentIdx + 1].id)}
                >
                  {t.grammar.nextLesson}
                  <ChevronRight size={16} />
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
