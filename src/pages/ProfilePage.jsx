import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  Bookmark,
  BookOpen,
  BookText,
  ClipboardCheck,
  Flame,
  Layers,
  LogOut,
  Pencil,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { grammarLessons } from '../data/grammarLessons';
import { vocabularyWords } from '../data/vocabularyData';
import { readingArticles } from '../data/readingData';
import { exercisesData } from '../data/exercisesData';
import { Card, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Input } from '../components/ui/Input';
import { AlertBanner } from '../components/ui/Feedback';
import './ProfilePage.css';

export function ProfilePage() {
  const {
    t,
    user,
    setUser,
    isAuthenticated,
    logoutDemo,
    completedLessons,
    savedLessons,
    knownWords,
    savedWords,
    customWords,
    readArticles,
    savedArticles,
    exerciseResults,
    recentActivity,
    resetAllProgress,
    notify,
  } = useApp();

  const [editOpen, setEditOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [nameInput, setNameInput] = useState(user.name);
  const [emailInput, setEmailInput] = useState(user.email);

  const initials = (user.name || 'EF')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const allWords = [...customWords, ...vocabularyWords];
  const solvedExercises = Object.values(exerciseResults).filter((r) => r?.checked).length;

  const grammarPct = Math.round((completedLessons.length / grammarLessons.length) * 100);
  const vocabPct = allWords.length > 0 ? Math.round((knownWords.length / allWords.length) * 100) : 0;
  const readingPct = Math.round((readArticles.length / readingArticles.length) * 100);
  const exercisesPct = Math.round((solvedExercises / exercisesData.length) * 100);

  const savedLessonItems = grammarLessons.filter((l) => savedLessons.includes(l.id));
  const savedWordItems = allWords.filter((w) => savedWords.includes(w.id));
  const savedArticleItems = readingArticles.filter((a) => savedArticles.includes(a.id));

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (nameInput.trim().length >= 2) {
      setUser((prev) => ({
        ...prev,
        name: nameInput.trim(),
        email: emailInput.trim() || prev.email,
      }));
      notify('Profile updated.', 'success');
    }
    setEditOpen(false);
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">{t.profile.title}</h1>
        <p className="page-subtitle">{t.profile.subtitle}</p>
      </div>

      {!isAuthenticated && (
        <AlertBanner variant="info" className="mb-4">
          <strong>{t.profile.signedOutTitle}:</strong> {t.profile.signedOutDesc}{' '}
          <Link to="/login" style={{ color: 'var(--color-brand)', fontWeight: 600 }}>
            {t.nav.login}
          </Link>
        </AlertBanner>
      )}

      <div className="profile-grid" style={{ marginTop: !isAuthenticated ? '16px' : 0 }}>
        <Card padding="lg">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'flex-start' }}>
            <div className="profile-avatar">{initials}</div>
            <div>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{user.name}</h2>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>{user.email}</p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <span className="badge badge-brand">
                <Award size={13} />
                {user.level}
              </span>
              <span className="badge badge-warning">
                <Flame size={13} />
                {user.streakDays} {t.profile.days}
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }}>
              <Button
                variant="outline"
                size="sm"
                fullWidth
                onClick={() => {
                  setNameInput(user.name);
                  setEmailInput(user.email);
                  setEditOpen(true);
                }}
              >
                <Pencil size={14} />
                {t.profile.editProfile}
              </Button>

              <Button
                variant="ghost"
                size="sm"
                fullWidth
                onClick={() => setResetOpen(true)}
              >
                <RotateCcw size={14} />
                {t.profile.resetProgress}
              </Button>

              {isAuthenticated && (
                <Button variant="secondary" size="sm" fullWidth onClick={logoutDemo}>
                  <LogOut size={14} />
                  {t.nav.logout}
                </Button>
              )}
            </div>
          </div>
        </Card>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <Card padding="lg">
            <CardHeader title={t.profile.progressTitle} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <div className="progress-row">
                <div className="progress-head">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <BookOpen size={15} color="var(--color-brand)" />
                    {t.profile.grammarProgress}
                  </span>
                  <span>
                    {completedLessons.length} / {grammarLessons.length}
                  </span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${grammarPct}%` }} />
                </div>
              </div>

              <div className="progress-row">
                <div className="progress-head">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Layers size={15} color="var(--color-brand)" />
                    {t.profile.vocabProgress}
                  </span>
                  <span>
                    {knownWords.length} / {allWords.length}
                  </span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${vocabPct}%` }} />
                </div>
              </div>

              <div className="progress-row">
                <div className="progress-head">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <BookText size={15} color="var(--color-brand)" />
                    {t.profile.readingProgress}
                  </span>
                  <span>
                    {readArticles.length} / {readingArticles.length}
                  </span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${readingPct}%` }} />
                </div>
              </div>

              <div className="progress-row">
                <div className="progress-head">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <ClipboardCheck size={15} color="var(--color-brand)" />
                    {t.profile.exercisesProgress}
                  </span>
                  <span>
                    {solvedExercises} / {exercisesData.length}
                  </span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${exercisesPct}%` }} />
                </div>
              </div>
            </div>
          </Card>

          <Card padding="lg">
            <CardHeader title={t.profile.savedMaterialsTitle} />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '14px' }}>
              <div>
                <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <Bookmark size={13} color="var(--color-brand)" />
                  {t.profile.savedLessons} ({savedLessonItems.length})
                </div>
                {savedLessonItems.length === 0 ? (
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{t.profile.noSavedYet}</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.86rem' }}>
                    {savedLessonItems.map((l) => (
                      <Link key={l.id} to="/grammar" style={{ color: 'var(--color-brand)' }}>
                        • {l.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <Bookmark size={13} color="var(--color-brand)" />
                  {t.profile.savedWords} ({savedWordItems.length})
                </div>
                {savedWordItems.length === 0 ? (
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{t.profile.noSavedYet}</p>
                ) : (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {savedWordItems.slice(0, 8).map((w) => (
                      <Link key={w.id} to="/vocabulary" className="badge badge-neutral">
                        {w.word}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <Bookmark size={13} color="var(--color-brand)" />
                  {t.profile.savedArticles} ({savedArticleItems.length})
                </div>
                {savedArticleItems.length === 0 ? (
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{t.profile.noSavedYet}</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.86rem' }}>
                    {savedArticleItems.map((a) => (
                      <Link key={a.id} to="/reading" style={{ color: 'var(--color-brand)' }}>
                        • {a.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Card>

          <Card padding="lg">
            <CardHeader title={t.profile.recentActivity} />
            {recentActivity.length === 0 ? (
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>{t.profile.noActivity}</p>
            ) : (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  fontSize: '0.88rem',
                  color: 'var(--text-secondary)',
                }}
              >
                {recentActivity.slice(0, 6).map((act) => (
                  <div
                    key={act.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '10px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span>• {act.text}</span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{act.date}</span>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>

      <Modal open={editOpen} onClose={() => setEditOpen(false)} title={t.profile.editProfile}>
        <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <Input
            id="profile-name"
            label={t.auth.fullName}
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            required
          />
          <Input
            id="profile-email"
            type="email"
            label={t.auth.email}
            value={emailInput}
            onChange={(e) => setEmailInput(e.target.value)}
            required
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
            <Button variant="ghost" onClick={() => setEditOpen(false)}>
              {t.common.cancel}
            </Button>
            <Button type="submit">{t.common.save}</Button>
          </div>
        </form>
      </Modal>

      <Modal
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        title={t.profile.resetConfirmTitle}
      >
        <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginBottom: '18px' }}>
          {t.profile.resetConfirmDesc}
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
          <Button variant="ghost" onClick={() => setResetOpen(false)}>
            {t.common.cancel}
          </Button>
          <Button
            onClick={() => {
              resetAllProgress();
              setResetOpen(false);
            }}
          >
            {t.profile.resetProgress}
          </Button>
        </div>
      </Modal>
    </div>
  );
}
