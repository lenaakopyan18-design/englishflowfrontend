import { useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  List,
  Pencil,
  Plus,
  RotateCw,
  Search,
  Trash2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { vocabularyTopics, vocabularyWords } from '../data/vocabularyData';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { AlertBanner, EmptyState } from '../components/ui/Feedback';
import './VocabularyPage.css';

export function VocabularyPage() {
  const {
    t,
    knownWords,
    toggleKnownWord,
    savedWords,
    toggleSaveWord,
    customWords,
    addCustomWord,
    updateCustomWord,
    deleteCustomWord,
  } = useApp();

  const [topic, setTopic] = useState('All');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'saved' | 'known'
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState('cards'); // 'cards' | 'list'
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [listLimit, setListLimit] = useState(40);

  // Add / Edit custom word modal state
  const [addOpen, setAddOpen] = useState(false);
  const [editingWordId, setEditingWordId] = useState(null);
  const [formError, setFormError] = useState('');
  const [form, setForm] = useState({
    word: '',
    phonetic: '',
    partOfSpeech: 'noun',
    level: 'B2',
    topic: 'Education',
    meaning: '',
    example: '',
  });

  const allWords = useMemo(() => [...customWords, ...vocabularyWords], [customWords]);

  const topicCounts = useMemo(() => {
    const counts = { All: allWords.length };
    for (const w of allWords) {
      counts[w.topic] = (counts[w.topic] || 0) + 1;
    }
    return counts;
  }, [allWords]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allWords.filter((w) => {
      const matchesTopic = topic === 'All' || w.topic === topic;
      const matchesQuery =
        !q ||
        w.word.toLowerCase().includes(q) ||
        w.meaning.toLowerCase().includes(q) ||
        w.example.toLowerCase().includes(q);
      const isKnown = knownWords.includes(w.id);
      const isSaved = savedWords.includes(w.id);
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'saved' && isSaved) ||
        (statusFilter === 'known' && isKnown);
      return matchesTopic && matchesQuery && matchesStatus;
    });
  }, [allWords, topic, statusFilter, query, knownWords, savedWords]);

  const safeIndex = filtered.length > 0 ? cardIndex % filtered.length : 0;
  const currentWord = filtered[safeIndex];

  const handleResetFilters = () => {
    setTopic('All');
    setStatusFilter('all');
    setQuery('');
    setCardIndex(0);
    setFlipped(false);
    setListLimit(40);
  };

  const openAddModal = () => {
    setEditingWordId(null);
    setForm({
      word: '',
      phonetic: '',
      partOfSpeech: 'noun',
      level: 'B2',
      topic: 'Education',
      meaning: '',
      example: '',
    });
    setFormError('');
    setAddOpen(true);
  };

  const openEditModal = (wordObj) => {
    setEditingWordId(wordObj.id);
    setForm({
      word: wordObj.word || '',
      phonetic: wordObj.phonetic || '',
      partOfSpeech: wordObj.partOfSpeech || 'noun',
      level: wordObj.level || 'B2',
      topic: wordObj.topic || 'Education',
      meaning: wordObj.meaning || '',
      example: wordObj.example || '',
    });
    setFormError('');
    setAddOpen(true);
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!form.word.trim() || !form.meaning.trim() || !form.example.trim()) {
      setFormError(t.vocabulary.validationError);
      return;
    }
    const payload = {
      word: form.word.trim(),
      phonetic: form.phonetic.trim() || `/${form.word.trim()}/`,
      partOfSpeech: form.partOfSpeech,
      level: form.level,
      topic: form.topic,
      meaning: form.meaning.trim(),
      example: form.example.trim(),
    };
    if (editingWordId) {
      updateCustomWord(editingWordId, payload);
    } else {
      addCustomWord(payload);
    }
    setForm({
      word: '',
      phonetic: '',
      partOfSpeech: 'noun',
      level: 'B2',
      topic: 'Education',
      meaning: '',
      example: '',
    });
    setEditingWordId(null);
    setFormError('');
    setAddOpen(false);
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
            <h1 className="page-title">{t.vocabulary.title}</h1>
            <p className="page-subtitle">{t.vocabulary.subtitle}</p>
          </div>
          <Button size="sm" onClick={openAddModal}>
            <Plus size={15} />
            {t.vocabulary.addWord}
          </Button>
        </div>
      </div>

      <div className="vocab-toolbar">
        <div style={{ display: 'flex', gap: '10px', flex: 1, flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ flex: 1, minWidth: '220px', maxWidth: '360px' }}>
            <Input
              icon={Search}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setCardIndex(0);
                setFlipped(false);
                setListLimit(40);
              }}
              placeholder={t.vocabulary.searchPlaceholder}
            />
          </div>
          <select
            className="vocab-topic-select"
            aria-label={t.vocabulary.topicLabel}
            value={topic}
            onChange={(e) => {
              setTopic(e.target.value);
              setCardIndex(0);
              setFlipped(false);
              setListLimit(40);
            }}
          >
            {vocabularyTopics.map((item) => (
              <option key={item} value={item}>
                {item === 'All' ? t.common.all : item} ({topicCounts[item] || 0})
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <Button
            variant={viewMode === 'cards' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setViewMode('cards')}
          >
            <Layers size={15} />
            {t.vocabulary.viewCards}
          </Button>
          <Button
            variant={viewMode === 'list' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setViewMode('list')}
          >
            <List size={15} />
            {t.vocabulary.viewList}
          </Button>
        </div>
      </div>

      <div className="vocab-topics vocab-topics-scroll" style={{ marginBottom: '10px' }}>
        {vocabularyTopics.map((item) => (
          <button
            key={item}
            type="button"
            className={`topic-pill ${topic === item ? 'active' : ''}`}
            onClick={() => {
              setTopic(item);
              setCardIndex(0);
              setFlipped(false);
              setListLimit(40);
            }}
          >
            {item === 'All' ? t.common.all : item}
          </button>
        ))}
      </div>

      <div className="vocab-topics">
        {[
          {
            key: 'saved',
            label: `${t.common.saved} (${savedWords.filter((id) => allWords.some((w) => w.id === id)).length})`,
          },
          {
            key: 'known',
            label: `${t.vocabulary.known} (${knownWords.filter((id) => allWords.some((w) => w.id === id)).length})`,
          },
        ].map((st) => (
          <button
            key={st.key}
            type="button"
            className={`topic-pill ${statusFilter === st.key ? 'active' : ''}`}
            onClick={() => {
              setStatusFilter((prev) => (prev === st.key ? 'all' : st.key));
              setCardIndex(0);
              setFlipped(false);
              setListLimit(40);
            }}
          >
            {st.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <Card padding="lg">
          <EmptyState
            icon={Search}
            title={t.vocabulary.noResults}
            description={t.vocabulary.noResultsDesc}
            action={
              <Button variant="outline" size="sm" onClick={handleResetFilters}>
                {t.common.resetFilters}
              </Button>
            }
          />
        </Card>
      ) : viewMode === 'cards' ? (
        <div className="flashcard-wrap">
          <Card
            interactive
            padding="none"
            className="flashcard"
            onClick={() => setFlipped((prev) => !prev)}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                <span className="badge badge-neutral">
                  {currentWord.topic} · {currentWord.level}
                </span>
                {currentWord.isCustom && (
                  <span className="badge badge-brand">{t.vocabulary.customBadge}</span>
                )}
              </div>
              <span className="badge badge-brand">
                {safeIndex + 1} / {filtered.length}
              </span>
            </div>

            {!flipped ? (
              <div>
                <div className="flashcard-word">{currentWord.word}</div>
                <div className="flashcard-phonetic">
                  {currentWord.phonetic ? `${currentWord.phonetic} · ` : ''}
                  {currentWord.partOfSpeech}
                  {currentWord.usage ? ` · ${currentWord.usage}` : ''}
                </div>
              </div>
            ) : (
              <div style={{ textAlign: 'left', margin: '12px 0' }}>
                <div
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                  }}
                >
                  {t.vocabulary.meaning}
                </div>
                <p style={{ fontSize: '1.05rem', fontWeight: 600, marginTop: '4px', marginBottom: '12px' }}>
                  {currentWord.meaning}
                </p>
                <div
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                  }}
                >
                  {t.vocabulary.example}
                </div>
                <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  “{currentWord.example}”
                </p>
              </div>
            )}

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                fontSize: '0.8rem',
                color: 'var(--text-muted)',
              }}
            >
              <RotateCw size={14} />
              {t.vocabulary.flipCard}
            </div>
          </Card>

          <div className="flashcard-controls">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setCardIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
                setFlipped(false);
              }}
            >
              <ChevronLeft size={16} />
              {t.vocabulary.prevWord}
            </Button>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <Button
                variant={savedWords.includes(currentWord.id) ? 'secondary' : 'outline'}
                size="sm"
                onClick={() => toggleSaveWord(currentWord.id)}
              >
                <Bookmark
                  size={15}
                  color={savedWords.includes(currentWord.id) ? 'var(--color-brand)' : 'currentColor'}
                  fill={savedWords.includes(currentWord.id) ? 'var(--color-brand)' : 'none'}
                />
                {savedWords.includes(currentWord.id) ? t.common.savedItem : t.common.saveItem}
              </Button>

              <Button
                variant={knownWords.includes(currentWord.id) ? 'secondary' : 'outline'}
                size="sm"
                onClick={() => toggleKnownWord(currentWord.id, currentWord.word)}
              >
                <CheckCircle2
                  size={15}
                  color={knownWords.includes(currentWord.id) ? 'var(--color-success)' : 'currentColor'}
                />
                {knownWords.includes(currentWord.id) ? t.vocabulary.known : t.vocabulary.markKnown}
              </Button>
              {currentWord.isCustom && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => openEditModal(currentWord)}
                >
                  <Pencil size={14} />
                  Edit
                </Button>
              )}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setCardIndex((prev) => (prev + 1) % filtered.length);
                setFlipped(false);
              }}
            >
              {t.vocabulary.nextWord}
              <ChevronRight size={16} />
            </Button>
          </div>
        </div>
      ) : (
        <>
          <div className="vocab-list-grid">
            {filtered.slice(0, listLimit).map((item) => {
              const isKnown = knownWords.includes(item.id);
              const isSaved = savedWords.includes(item.id);
              return (
                <Card key={item.id} padding="md">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: '10px',
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '1.15rem', fontWeight: 700 }}>{item.word}</span>
                        {item.isCustom && (
                          <span className="badge badge-brand">{t.vocabulary.customBadge}</span>
                        )}
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                        {item.phonetic ? `${item.phonetic} · ` : ''}
                        {item.partOfSpeech} · {item.level}
                        {item.usage ? ` · ${item.usage}` : ''}
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <button
                        type="button"
                        className={`badge ${isSaved ? 'badge-brand' : 'badge-neutral'}`}
                        onClick={() => toggleSaveWord(item.id)}
                        aria-label={isSaved ? t.common.savedItem : t.common.saveItem}
                      >
                        <Bookmark size={13} fill={isSaved ? 'currentColor' : 'none'} />
                      </button>
                      <button
                        type="button"
                        className={`badge ${isKnown ? 'badge-success' : 'badge-neutral'}`}
                        onClick={() => toggleKnownWord(item.id, item.word)}
                      >
                        <CheckCircle2 size={13} />
                        {isKnown ? t.vocabulary.known : t.vocabulary.learning}
                      </button>
                      {item.isCustom && (
                        <>
                          <button
                            type="button"
                            className="badge badge-neutral"
                            onClick={() => openEditModal(item)}
                            aria-label="Edit custom word"
                            title="Edit"
                          >
                            <Pencil size={13} />
                          </button>
                          <button
                            type="button"
                            className="badge badge-danger"
                            onClick={() => deleteCustomWord(item.id)}
                            aria-label={t.common.delete}
                            title="Delete"
                          >
                            <Trash2 size={13} />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                  <p style={{ marginTop: '10px', fontSize: '0.92rem' }}>{item.meaning}</p>
                  <p style={{ marginTop: '6px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    “{item.example}”
                  </p>
                </Card>
              );
            })}
          </div>
          {filtered.length > listLimit && (
            <div className="vocab-load-more">
              <span>
                Showing {Math.min(listLimit, filtered.length)} of {filtered.length} words
              </span>
              <Button variant="outline" size="sm" onClick={() => setListLimit((prev) => prev + 40)}>
                Show more words
              </Button>
            </div>
          )}
        </>
      )}

      <Modal
        open={addOpen}
        onClose={() => {
          setAddOpen(false);
          setEditingWordId(null);
          setFormError('');
        }}
        title={editingWordId ? 'Edit Custom Word' : t.vocabulary.addWordTitle}
      >
        <form onSubmit={handleAddSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {formError && <AlertBanner variant="error">{formError}</AlertBanner>}

          <Input
            id="new-word"
            label={t.vocabulary.wordLabel}
            value={form.word}
            onChange={(e) => setForm((p) => ({ ...p, word: e.target.value }))}
            placeholder="e.g. eloquent"
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <Input
              id="new-phonetic"
              label={t.vocabulary.phoneticLabel}
              value={form.phonetic}
              onChange={(e) => setForm((p) => ({ ...p, phonetic: e.target.value }))}
              placeholder="/ˈeləkwənt/"
            />
            <div className="field">
              <label className="field-label" htmlFor="new-topic">
                {t.vocabulary.topicLabel}
              </label>
              <select
                id="new-topic"
                className="auth-select"
                value={form.topic}
                onChange={(e) => setForm((p) => ({ ...p, topic: e.target.value }))}
              >
                {vocabularyTopics
                  .filter((tp) => tp !== 'All')
                  .map((tp) => (
                    <option key={tp} value={tp}>
                      {tp}
                    </option>
                  ))}
              </select>
            </div>
          </div>

          <Input
            id="new-meaning"
            label={t.vocabulary.meaningLabel}
            value={form.meaning}
            onChange={(e) => setForm((p) => ({ ...p, meaning: e.target.value }))}
            placeholder="Fluent or persuasive in speaking or writing."
          />

          <Input
            id="new-example"
            label={t.vocabulary.exampleLabel}
            value={form.example}
            onChange={(e) => setForm((p) => ({ ...p, example: e.target.value }))}
            placeholder="She gave an eloquent speech at the conference."
          />

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '6px' }}>
            <Button variant="ghost" onClick={() => setAddOpen(false)}>
              {t.common.cancel}
            </Button>
            <Button type="submit">{t.common.save}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
