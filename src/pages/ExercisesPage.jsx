import { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { exercisesData } from '../data/exercisesData';
import { shuffleOptions } from '../utils/shuffleOptions';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { AlertBanner, EmptyState } from '../components/ui/Feedback';
import './ExercisesPage.css';

const CATEGORIES = ['All', 'Grammar', 'Vocabulary', 'Error Correction'];
const STATUSES = ['All', 'Unsolved', 'Completed'];

function isAnswerMatch(item, rawInput) {
  const normalized = (rawInput || '').trim().toLowerCase();
  if (!normalized) return false;
  if (normalized === item.answer.trim().toLowerCase()) return true;
  if (Array.isArray(item.acceptedAnswers)) {
    return item.acceptedAnswers.some((ans) => ans.trim().toLowerCase() === normalized);
  }
  return false;
}

export function ExercisesPage() {
  const {
    t,
    exerciseResults,
    saveExerciseResult,
    resetExerciseResult,
    resetAllExercises,
    addActivity,
    notify,
  } = useApp();

  const [category, setCategory] = useState('All');
  const [section, setSection] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [listLimit, setListLimit] = useState(20);
  const [drafts, setDrafts] = useState(() => {
    const initial = {};
    Object.entries(exerciseResults).forEach(([id, res]) => {
      if (res?.userAnswer) initial[id] = res.userAnswer;
    });
    return initial;
  });

  const sections = useMemo(() => {
    const pool = category === 'All' ? exercisesData : exercisesData.filter((ex) => ex.category === category);
    const seen = [];
    for (const ex of pool) {
      const sec = ex.section || 'General';
      if (!seen.includes(sec)) seen.push(sec);
    }
    return seen;
  }, [category]);

  const filtered = useMemo(() => {
    return exercisesData.filter((ex) => {
      const catMatch = category === 'All' || ex.category === category;
      const exSection = ex.section || 'General';
      const secMatch = section === 'All' || exSection === section;
      const done = Boolean(exerciseResults[ex.id]?.checked);
      const statusMatch =
        statusFilter === 'All' ||
        (statusFilter === 'Completed' && done) ||
        (statusFilter === 'Unsolved' && !done);
      return catMatch && secMatch && statusMatch;
    });
  }, [category, section, statusFilter, exerciseResults]);

  const completedCount = Object.values(exerciseResults).filter((r) => r?.checked).length;
  const correctCount = Object.values(exerciseResults).filter((r) => r?.checked && r?.correct).length;
  const accuracy = completedCount > 0 ? Math.round((correctCount / completedCount) * 100) : 0;

  const getCategoryLabel = (cat) => {
    if (cat === 'All') return t.exercises.categoryAll;
    if (cat === 'Grammar') return t.exercises.categoryGrammar;
    if (cat === 'Vocabulary') return t.exercises.categoryVocabulary;
    return t.exercises.categoryCorrection;
  };

  const getStatusLabel = (st) => {
    if (st === 'All') return t.exercises.statusAll;
    if (st === 'Unsolved') return t.exercises.statusUnsolved;
    return t.exercises.statusCompleted;
  };

  const handleCheck = (ex) => {
    const val = drafts[ex.id] || '';
    if (!val.trim()) return;
    const correct = isAnswerMatch(ex, val);
    saveExerciseResult(ex.id, { userAnswer: val, correct, checked: true });
    if (correct) {
      addActivity(`Solved exercise (${ex.category}): ${ex.level}`);
      notify(t.exercises.correctLabel, 'success');
    }
  };

  const handleRetry = (ex) => {
    resetExerciseResult(ex.id);
    setDrafts((prev) => ({ ...prev, [ex.id]: '' }));
  };

  const handleResetAll = () => {
    resetAllExercises();
    setDrafts({});
    notify('All exercises have been reset.', 'info');
  };

  return (
    <div>
      <div className="page-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', flexWrap: 'wrap' }}>
          <div>
            <h1 className="page-title">{t.exercises.title}</h1>
            <p className="page-subtitle">{t.exercises.subtitle}</p>
          </div>
          {completedCount > 0 && (
            <Button variant="outline" size="sm" onClick={handleResetAll}>
              <RotateCcw size={14} />
              {t.exercises.resetAll}
            </Button>
          )}
        </div>
      </div>

      <div className="exercises-summary">
        <Card padding="sm">
          <div className="home-stat-value">
            {completedCount} / {exercisesData.length}
          </div>
          <div className="home-stat-label">{t.exercises.scoreSummary}</div>
        </Card>
        <Card padding="sm">
          <div className="home-stat-value">{correctCount}</div>
          <div className="home-stat-label">{t.exercises.correctRate}</div>
        </Card>
        <Card padding="sm">
          <div className="home-stat-value">{accuracy}%</div>
          <div className="home-stat-label">{t.grammar.scoreLabel}</div>
        </Card>
      </div>

      <div className="exercises-filters">
        <div className="exercises-filter-group">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`topic-pill ${category === cat ? 'active' : ''}`}
              onClick={() => {
                setCategory(cat);
                setSection('All');
                setListLimit(20);
              }}
            >
              {getCategoryLabel(cat)}
            </button>
          ))}
        </div>

        <div className="exercises-filter-group" style={{ alignItems: 'center' }}>
          <select
            className="vocab-topic-select"
            aria-label="Exercise section"
            value={section}
            onChange={(e) => {
              setSection(e.target.value);
              setListLimit(20);
            }}
          >
            <option value="All">All sections ({category === 'All' ? exercisesData.length : exercisesData.filter((ex) => ex.category === category).length})</option>
            {sections.map((sec) => (
              <option key={sec} value={sec}>
                {sec}
              </option>
            ))}
          </select>

          {STATUSES.map((st) => (
            <button
              key={st}
              type="button"
              className={`topic-pill ${statusFilter === st ? 'active' : ''}`}
              onClick={() => {
                setStatusFilter(st);
                setListLimit(20);
              }}
            >
              {getStatusLabel(st)}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <Card padding="lg">
          <EmptyState
            icon={Sparkles}
            title={t.exercises.emptyTitle}
            description={t.exercises.emptyDesc}
            action={
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setCategory('All');
                  setSection('All');
                  setStatusFilter('All');
                  setListLimit(20);
                }}
              >
                {t.common.resetFilters}
              </Button>
            }
          />
        </Card>
      ) : (
        <>
          <div className="exercises-list">
            {filtered.slice(0, listLimit).map((ex, idx) => {
              const res = exerciseResults[ex.id];
              const currentVal = drafts[ex.id] ?? res?.userAnswer ?? '';
              const isChecked = Boolean(res?.checked);

              return (
                <Card key={ex.id} padding="lg">
                  <div className="exercise-card-head">
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <span className="badge badge-brand">{ex.category}</span>
                      {ex.section && (
                        <span className="badge badge-neutral">{ex.section}</span>
                      )}
                      <span className="badge badge-neutral">{ex.level}</span>
                    </div>
                    {isChecked && (
                      <span className={`badge ${res.correct ? 'badge-success' : 'badge-danger'}`}>
                        <CheckCircle2 size={13} />
                        {res.correct ? t.exercises.correctLabel : t.grammar.wrong}
                      </span>
                    )}
                  </div>

                  <div className="exercise-prompt">
                    {idx + 1}. {ex.prompt}
                  </div>

                  {ex.type === 'choice' ? (
                    <div className="practice-options">
                      {shuffleOptions(ex.options, ex.id).map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          className={`practice-opt-btn ${currentVal === opt ? 'selected' : ''}`}
                          onClick={() => {
                            setDrafts((prev) => ({ ...prev, [ex.id]: opt }));
                            if (isChecked) resetExerciseResult(ex.id);
                          }}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <Input
                      value={currentVal}
                      onChange={(e) => {
                        setDrafts((prev) => ({ ...prev, [ex.id]: e.target.value }));
                        if (isChecked) resetExerciseResult(ex.id);
                      }}
                      placeholder={t.exercises.typePlaceholder}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleCheck(ex);
                      }}
                    />
                  )}

                  <div className="exercise-actions">
                    <Button
                      size="sm"
                      disabled={!currentVal.trim()}
                      onClick={() => handleCheck(ex)}
                    >
                      {t.exercises.checkAnswer}
                    </Button>
                    {isChecked && (
                      <Button variant="ghost" size="sm" onClick={() => handleRetry(ex)}>
                        <RotateCcw size={14} />
                        {t.exercises.tryAgain}
                      </Button>
                    )}
                  </div>

                  {isChecked && (
                    <AlertBanner
                      variant={res.correct ? 'success' : 'error'}
                      className="exercise-feedback"
                    >
                      <strong>
                        {res.correct
                          ? `${t.exercises.correctLabel} `
                          : `${t.exercises.incorrectLabel} ${ex.answer}. `}
                      </strong>
                      <span>{ex.explanation}</span>
                    </AlertBanner>
                  )}
                </Card>
              );
            })}
          </div>
          {filtered.length > listLimit && (
            <div className="vocab-load-more">
              <span>
                Showing {Math.min(listLimit, filtered.length)} of {filtered.length} exercises
              </span>
              <Button variant="outline" size="sm" onClick={() => setListLimit((prev) => prev + 20)}>
                Show more exercises
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
