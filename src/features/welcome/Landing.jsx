import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, Dumbbell, HeartPulse, Utensils } from 'lucide-react';
import Brand from '@/components/Brand';
import { authLink } from '@/features/authentication/returnTo';
import './welcome.css';

const previews = [
  {
    name: 'Training',
    icon: Dumbbell,
    heading: 'Know your next set.',
    detail:
      'Build a session around your equipment, record your lifts, and pick up where you left off.',
    example: 'Full-body session',
    rows: [
      ['Goblet squat', '3 × 8'],
      ['Dumbbell row', '3 × 10'],
      ['Plank', '3 × 30 sec'],
    ],
  },
  {
    name: 'Nutrition',
    icon: Utensils,
    heading: 'Put a plan on the table.',
    detail:
      'Plan meals around your goals, import a favorite recipe, and turn its ingredients into a grocery list.',
    example: 'Meal plan',
    rows: [
      ['Breakfast', 'Citrus oat bowl'],
      ['Lunch', 'Chickpea salad'],
      ['Dinner', 'Salmon and rice'],
    ],
  },
  {
    name: 'Recovery',
    icon: HeartPulse,
    heading: 'Listen between sessions.',
    detail:
      'Check in on sleep, energy, and soreness so your coach can take them into account.',
    example: 'Daily check-in',
    rows: [
      ['Sleep', '8 hours'],
      ['Energy', '4 / 5'],
      ['Soreness', '2 / 5'],
    ],
  },
];

export default function Landing() {
  const [selection, setSelection] = useState(0);
  const preview = previews[selection];
  const PreviewIcon = preview.icon;
  return (
    <div className="welcome-page">
      <header className="public-nav">
        <div className="public-nav-inner">
          <Brand />
          <nav aria-label="Main navigation">
            <a className="explore-link" href="#inside-forge">
              Inside Forge
            </a>
            <Link className="outline-action" to={authLink('/login')}>
              Log in
            </Link>
          </nav>
        </div>
      </header>
      <main id="main-content">
        <section className="landing-hero" aria-labelledby="landing-title">
          <div className="hero-copy">
            <p className="section-label">
              <span className="rule" /> AI fitness &amp; nutrition
            </p>
            <h1 id="landing-title">
              Train with
              <br />
              <em>purpose.</em>
            </h1>
            <p className="hero-description">
              Your workouts, meals, and recovery in one place. Build a training
              plan that fits the way you live.
            </p>
            <Link className="solid-action" to={authLink('/register')}>
              Create your account
            </Link>
          </div>
          <div className="hero-image">
            <img
              src="/images/track-training.jpg"
              alt="A runner in blue strides across an outdoor track."
              fetchPriority="high"
              width="1536"
              height="1024"
            />
          </div>
        </section>
        <section
          id="inside-forge"
          className="feature-section"
          aria-labelledby="features-heading"
        >
          <div className="feature-heading">
            <h2 id="features-heading">Inside Forge</h2>
            <div
              className="feature-switch"
              role="group"
              aria-label="Explore features"
            >
              {previews.map((item, i) => (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={i === selection}
                  onClick={() => setSelection(i)}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
          <div className="feature-detail" aria-live="polite">
            <div>
              <PreviewIcon aria-hidden="true" size={27} />
              <h3>{preview.heading}</h3>
              <p>{preview.detail}</p>
            </div>
            <div className="feature-example">
              <header>
                <Activity size={16} aria-hidden="true" />
                <span>{preview.example}</span>
                <small>Example</small>
              </header>
              <dl>
                {preview.rows.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
