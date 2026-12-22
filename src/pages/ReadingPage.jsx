import { useEffect, useState } from 'react';
import { ArrowLeft, Bookmark, BookOpen, CheckCircle2, Clock, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { readingArticles } from '../data/readingData';
import { shuffleOptions } from '../utils/shuffleOptions';
import { Card, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { AlertBanner, EmptyState } from '../components/ui/Feedback';
import './ReadingPage.css';

export function ReadingPage() {
  const {
    t,
    readArticles,
    markArticleRead,
    toggleArticleRead,
    savedArticles,
    toggleSaveArticle,
    readingProgress,
    saveReadingProgress,
    resetReadingProgress,
    addActivity,
  } = useApp();

  const [filter, setFilter] = useState('all'); // 'all' | 'saved' | 'read'
  const [selectedId, setSelectedId] = useState(null);
  const [activeWord, setActiveWord] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizChecked, setQuizChecked] = useState(false);

  const article = readingArticles.find((a) => a.id === selectedId);

  useEffect(() => {
    if (!article) return;
    const saved = readingProgress[article.id];
    setQuizAnswers(saved?.answers || {});
    setQuizChecked(Boolean(saved?.checked));
  }, [article?.id, readingProgress]);

  const filteredArticles = readingArticles.filter((a) => {
    if (filter === 'saved') return savedArticles.includes(a.id);
    if (filter === 'read') return readArticles.includes(a.id);
    return true;
  });

  const openArticle = (item) => {
    setSelectedId(item.id);
    markArticleRead(item.id, item.title);
  };

  const correctCount = article
    ? article.questions.reduce((acc, q) => {
        const val = (quizAnswers[q.id] || '').trim().toLowerCase();
        return val === q.answer.toLowerCase() ? acc + 1 : acc;
      }, 0)
    : 0;

  const handleCheckQuiz = () => {
    if (!article) return;
    setQuizChecked(true);
    saveReadingProgress(article.id, {
      answers: quizAnswers,
      checked: true,
      score: correctCount,
      total: article.questions.length,
    });
    addActivity(
      `Finished Reading Quiz "${article.title}" (${correctCount}/${article.questions.length})`
    );
  };

  const handleResetQuiz = () => {
    if (!article) return;
    setQuizAnswers({});
    setQuizChecked(false);
    resetReadingProgress(article.id);
  };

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
            <h1 className="page-title">{t.reading.title}</h1>
            <p className="page-subtitle">{t.reading.subtitle}</p>
          </div>
          {!article && (
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {[
                { key: 'all', label: `${t.common.all} (${readingArticles.length})` },
                { key: 'saved', label: `${t.common.saved} (${savedArticles.length})` },
                { key: 'read', label: `${t.reading.readBadge} (${readArticles.length})` },
              ].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  className={`topic-pill ${filter === item.key ? 'active' : ''}`}
                  onClick={() => setFilter(item.key)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {!article ? (
        filteredArticles.length === 0 ? (
          <Card padding="lg">
            <EmptyState
              icon={Bookmark}
              title={t.reading.noSavedArticlesTitle}
              description={t.reading.noSavedArticlesDesc}
              action={
                <Button variant="outline" size="sm" onClick={() => setFilter('all')}>
                  {t.common.resetFilters}
                </Button>
              }
            />
          </Card>
        ) : (
          <div className="reading-grid">
            {filteredArticles.map((item) => {
              const isRead = readArticles.includes(item.id);
              const isSaved = savedArticles.includes(item.id);
              const savedQuiz = readingProgress[item.id];
              return (
                <Card
                  key={item.id}
                  interactive
                  padding="lg"
                  className="reading-article-card"
                  onClick={() => openArticle(item)}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '8px',
                        marginBottom: '12px',
                      }}
                    >
                      <span className="badge badge-brand">
                        {item.topic} · {item.level}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        {isSaved && (
                          <Bookmark
                            size={15}
                            color="var(--color-brand)"
                            fill="var(--color-brand)"
                          />
                        )}
                        {isRead && (
                          <span className="badge badge-success">
                            <CheckCircle2 size={13} />
                            {t.reading.readBadge}
                          </span>
                        )}
                      </div>
                    </div>
                    <h2 style={{ fontSize: '1.12rem', fontWeight: 700, marginBottom: '8px' }}>
                      {item.title}
                    </h2>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                      {item.summary}
                    </p>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      paddingTop: '12px',
                      borderTop: '1px solid var(--border-default)',
                      fontSize: '0.82rem',
                      color: 'var(--text-muted)',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                      <Clock size={14} />
                      {item.readTime} {t.reading.minRead}
                      {savedQuiz?.checked ? ` · ${savedQuiz.score}/${savedQuiz.total}` : ''}
                    </span>
                    <span style={{ color: 'var(--color-brand)', fontWeight: 600 }}>
                      <BookOpen
                        size={14}
                        style={{ display: 'inline', marginRight: '4px', verticalAlign: '-2px' }}
                      />
                      {t.common.continue}
                    </span>
                  </div>
                </Card>
              );
            })}
          </div>
        )
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '820px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap' }}>
            <Button variant="ghost" size="sm" onClick={() => setSelectedId(null)}>
              <ArrowLeft size={16} />
              {t.reading.backToList}
            </Button>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <Button
                variant={savedArticles.includes(article.id) ? 'secondary' : 'outline'}
                size="sm"
                onClick={() => toggleSaveArticle(article.id)}
              >
                <Bookmark
                  size={15}
                  color={savedArticles.includes(article.id) ? 'var(--color-brand)' : 'currentColor'}
                  fill={savedArticles.includes(article.id) ? 'var(--color-brand)' : 'none'}
                />
                {savedArticles.includes(article.id) ? t.common.savedItem : t.common.saveItem}
              </Button>
              <Button
                variant={readArticles.includes(article.id) ? 'secondary' : 'outline'}
                size="sm"
                onClick={() => toggleArticleRead(article.id, article.title)}
              >
                <CheckCircle2
                  size={15}
                  color={readArticles.includes(article.id) ? 'var(--color-success)' : 'currentColor'}
                />
                {readArticles.includes(article.id) ? t.reading.readBadge : t.reading.markRead}
              </Button>
            </div>
          </div>

          <Card padding="lg">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
              <span className="badge badge-brand">{article.topic}</span>
              <span className="badge badge-neutral">{article.level}</span>
              <span className="badge badge-neutral">
                {article.readTime} {t.reading.minRead}
              </span>
            </div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '18px' }}>
              {article.title}
            </h2>
            <div className="reading-body">
              {article.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </Card>

          <Card padding="lg">
            <CardHeader title={t.reading.keyWords} description={t.reading.selectWordHint} />
            <div className="reading-keywords">
              {article.keyWords.map((kw) => (
                <button
                  key={kw.word}
                  type="button"
                  className="keyword-btn"
                  onClick={() => setActiveWord(kw)}
                >
                  {kw.word}
                </button>
              ))}
            </div>
          </Card>

          <Card padding="lg">
            <CardHeader
              title={t.reading.comprehension}
              action={
                quizChecked && (
                  <span
                    className={`badge ${
                      correctCount === article.questions.length ? 'badge-success' : 'badge-brand'
                    }`}
                  >
                    {t.grammar.scoreLabel}: {correctCount} / {article.questions.length}
                  </span>
                )
              }
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {article.questions.map((q, idx) => {
                const selected = quizAnswers[q.id] || '';
                const isRight = selected.trim().toLowerCase() === q.answer.toLowerCase();
                return (
                  <div key={q.id} className="practice-question">
                    <div style={{ fontWeight: 600, fontSize: '0.93rem' }}>
                      {idx + 1}. {q.prompt}
                    </div>
                    {q.type === 'input' ? (
                      <Input
                        value={selected}
                        onChange={(e) => {
                          const next = { ...quizAnswers, [q.id]: e.target.value };
                          setQuizAnswers(next);
                          setQuizChecked(false);
                          saveReadingProgress(article.id, {
                            answers: next,
                            checked: false,
                            score: 0,
                            total: article.questions.length,
                          });
                        }}
                        placeholder={t.grammar.typeAnswer}
                      />
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {shuffleOptions(q.options, q.id).map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            className={`practice-opt-btn ${selected === opt ? 'selected' : ''}`}
                            style={{ textAlign: 'left' }}
                            onClick={() => {
                              const next = { ...quizAnswers, [q.id]: opt };
                              setQuizAnswers(next);
                              setQuizChecked(false);
                              saveReadingProgress(article.id, {
                                answers: next,
                                checked: false,
                                score: 0,
                                total: article.questions.length,
                              });
                            }}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}
                    {quizChecked && (
                      <AlertBanner variant={isRight ? 'success' : 'error'}>
                        <strong>
                          {isRight ? t.exercises.correctLabel : `${t.exercises.incorrectLabel} ${q.answer}`}
                        </strong>
                        {q.explanation ? ` — ${q.explanation}` : ''}
                      </AlertBanner>
                    )}
                  </div>
                );
              })}
            </div>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '16px' }}>
              <Button onClick={handleCheckQuiz}>{t.reading.checkQuiz}</Button>
              {(quizChecked || Object.keys(quizAnswers).length > 0) && (
                <Button variant="ghost" onClick={handleResetQuiz}>
                  <RotateCcw size={14} />
                  {t.reading.resetQuiz}
                </Button>
              )}
            </div>
          </Card>
        </div>
      )}

      <Modal
        open={Boolean(activeWord)}
        onClose={() => setActiveWord(null)}
        title={activeWord?.word || ''}
      >
        <p style={{ fontSize: '0.98rem', color: 'var(--text-primary)', lineHeight: 1.6 }}>
          {activeWord?.definition}
        </p>
      </Modal>
    </div>
  );
}
