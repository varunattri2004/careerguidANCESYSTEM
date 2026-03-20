import Link from 'next/link';

export default function Home() {
  const features = [
    {
      icon: '🎯',
      title: 'Smart Assessment',
      description: 'Answer 12 targeted questions across 5 dimensions to discover your ideal career path.',
    },
    {
      icon: '🤖',
      title: 'AI Career Agent',
      description: 'Chat with our AI counsellor anytime for personalized career advice, roadmaps, and salary insights.',
    },
    {
      icon: '🗺️',
      title: 'Step-by-Step Roadmaps',
      description: 'Get actionable, time-bound roadmaps for each career — from education to your first job.',
    },
    {
      icon: '💰',
      title: 'India Salary Guide',
      description: 'Real salary data for entry, mid, and senior levels across 20+ careers in India.',
    },
    {
      icon: '📚',
      title: 'Career Explorer',
      description: 'Browse careers by education level — After 10th, 12th, or Graduation. Filter by category.',
    },
    {
      icon: '🧠',
      title: 'Personality Match',
      description: 'We match careers to your personality, risk appetite, work style, and life goals.',
    },
  ];

  const stats = [
    { value: '20+', label: 'Career Paths' },
    { value: '12', label: 'Assessment Questions' },
    { value: '5', label: 'Dimensions Analyzed' },
    { value: '100%', label: 'Free to Use' },
  ];

  return (
    <div>
      {/* ── Hero Section ── */}
      <section className="hero-bg" style={{ minHeight: 'calc(100vh - 72px)', display: 'flex', alignItems: 'center' }}>
        <div
          className="section-container animate-fade-in"
          style={{ position: 'relative', zIndex: 1, textAlign: 'center', width: '100%' }}
        >
          <div
            style={{
              display: 'inline-block',
              padding: '6px 16px',
              borderRadius: 24,
              background: 'rgba(99, 102, 241, 0.12)',
              border: '1px solid rgba(99, 102, 241, 0.25)',
              fontSize: '0.85rem',
              color: 'var(--accent-start)',
              fontWeight: 500,
              marginBottom: 24,
            }}
          >
            🎓 AI-Powered Career Guidance for Indian Students
          </div>

          <h1
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              fontWeight: 800,
              lineHeight: 1.1,
              marginBottom: 24,
              letterSpacing: '-0.03em',
            }}
          >
            Find Your Perfect
            <br />
            <span className="gradient-text">Career Path</span>
          </h1>

          <p
            style={{
              fontSize: 'clamp(1rem, 2vw, 1.25rem)',
              color: 'var(--text-secondary)',
              maxWidth: 640,
              margin: '0 auto 40px',
              lineHeight: 1.7,
            }}
          >
            Take a 5-minute personalized assessment. Get matched with your top 5 career paths
            — with roadmaps, salaries, and actionable next steps.
          </p>

          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/assessment" className="btn-primary" style={{ fontSize: '1.05rem', padding: '16px 36px' }}>
              <span>🚀 Start Free Assessment</span>
            </Link>
            <Link href="/paths" className="btn-secondary" style={{ fontSize: '1.05rem', padding: '16px 36px' }}>
              Browse Career Paths →
            </Link>
          </div>

          {/* Stats */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
              gap: 24,
              maxWidth: 600,
              margin: '64px auto 0',
            }}
          >
            {stats.map((stat) => (
              <div key={stat.label} style={{ textAlign: 'center' }}>
                <div className="gradient-text" style={{ fontSize: '2rem', fontWeight: 800 }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: 4 }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features Section ── */}
      <section style={{ background: 'var(--bg-secondary)' }}>
        <div className="section-container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 700, marginBottom: 16 }}>
              Everything You Need to
              <span className="gradient-text"> Choose Right</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: 560, margin: '0 auto', fontSize: '1.05rem' }}>
              Not just advice — structured, actionable career intelligence backed by real data.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 24,
            }}
          >
            {features.map((feature, i) => (
              <div
                key={feature.title}
                className={`glass-card animate-fade-in animate-delay-${i + 1}`}
                style={{ padding: 32 }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 14,
                    background: 'rgba(99, 102, 241, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 24,
                    marginBottom: 20,
                  }}
                >
                  {feature.icon}
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: 10 }}>{feature.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', lineHeight: 1.7 }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section>
        <div className="section-container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 700, marginBottom: 16 }}>
              How It<span className="gradient-text"> Works</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: 480, margin: '0 auto' }}>
              Three simple steps to your career clarity.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 32,
              maxWidth: 900,
              margin: '0 auto',
            }}
          >
            {[
              { step: '01', title: 'Take the Assessment', desc: 'Answer 12 questions about your interests, skills, personality, and goals.', icon: '📝' },
              { step: '02', title: 'Get Matched', desc: 'Our engine analyzes your profile and matches you with the top 5 careers.', icon: '✨' },
              { step: '03', title: 'Follow Your Roadmap', desc: 'Each career comes with a step-by-step roadmap, salary guide, and next actions.', icon: '🗺️' },
            ].map((item) => (
              <div
                key={item.step}
                className="glass-card"
                style={{ padding: 32, textAlign: 'center', position: 'relative' }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: -16,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--accent-start), var(--accent-end))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    color: 'white',
                  }}
                >
                  {item.step}
                </div>
                <div style={{ fontSize: 40, marginBottom: 16, marginTop: 8 }}>{item.icon}</div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 8 }}>{item.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link href="/assessment" className="btn-primary" style={{ fontSize: '1.05rem', padding: '16px 36px' }}>
              <span>Start Your Journey Now →</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
