import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, BookText, ClipboardCheck, Layers, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { grammarLessons } from '../data/grammarLessons';
import { vocabularyWords } from '../data/vocabularyData';
import { readingArticles } from '../data/readingData';
import './HomePage.css';

export function HomePage() {
  const { t } = useApp();

  const modules = [
    {
      to: '/grammar',
      icon: BookOpen,
      title: t.home.grammarCardTitle,
      desc: t.home.grammarCardDesc,
    },
    {
      to: '/vocabulary',
      icon: Layers,
      title: t.home.vocabCardTitle,
      desc: t.home.vocabCardDesc,
    },
    {
      to: '/reading',
      icon: BookText,
      title: t.home.readingCardTitle,
      desc: t.home.readingCardDesc,
    },
    {
      to: '/exercises',
      icon: ClipboardCheck,
      title: t.home.exercisesCardTitle,
      desc: t.home.exercisesCardDesc,
    },
    {
      to: '/assistant',
      icon: Sparkles,
      title: t.home.assistantCardTitle,
      desc: t.home.assistantCardDesc,
    },
  ];

  return (
    <div>
      <section className="home-hero">
        <span className="badge badge-brand">{t.home.eyebrow}</span>
        <h1 className="home-hero-title">{t.home.heroTitle}</h1>
        <p className="home-hero-desc">{t.home.heroDesc}</p>

        <div className="home-hero-actions">
          <Link to="/grammar">
            <Button size="lg">
              {t.home.startGrammar}
              <ArrowRight size={17} />
            </Button>
          </Link>
          <Link to="/assistant">
            <Button variant="outline" size="lg">
              <Sparkles size={17} />
              {t.home.openAssistant}
            </Button>
          </Link>
        </div>

        <div className="home-stats">
          <div>
            <div className="home-stat-value">{grammarLessons.length}</div>
            <div className="home-stat-label">{t.home.statsLessons}</div>
          </div>
          <div>
            <div className="home-stat-value">{vocabularyWords.length}+</div>
            <div className="home-stat-label">{t.home.statsWords}</div>
          </div>
          <div>
            <div className="home-stat-value">{readingArticles.length}</div>
            <div className="home-stat-label">{t.home.statsArticles}</div>
          </div>
        </div>
      </section>

      <section>
        <div className="home-section-head">
          <h2 className="home-section-title">{t.home.modulesTitle}</h2>
          <p className="home-section-sub">{t.home.modulesSubtitle}</p>
        </div>

        <div className="home-modules-grid">
          {modules.map(({ to, icon: Icon, title, desc }) => (
            <Link key={to} to={to}>
              <Card interactive padding="lg" style={{ height: '100%' }}>
                <div className="module-card-inner">
                  <div className="module-icon">
                    <Icon size={20} />
                  </div>
                  <h3 className="module-title">{title}</h3>
                  <p className="module-desc">{desc}</p>
                  <span className="module-link">
                    {t.common.continue}
                    <ArrowRight size={15} />
                  </span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
