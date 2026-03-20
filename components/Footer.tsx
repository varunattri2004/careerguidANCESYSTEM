import Link from 'next/link';

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--border-subtle)',
        background: 'var(--bg-secondary)',
        padding: '60px 24px 32px',
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 48,
        }}
      >
        {/* Brand */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: 'linear-gradient(135deg, var(--accent-start), var(--accent-end))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 16,
              }}
            >
              🧭
            </div>
            <span style={{ fontSize: '1.1rem', fontWeight: 700 }}>
              <span className="gradient-text">Career</span>Compass
            </span>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.7 }}>
            AI-powered career guidance for Indian students. Find your perfect career path with personalized assessments.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: 16, color: 'var(--text-primary)' }}>
            Quick Links
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { href: '/', label: 'Home' },
              { href: '/assessment', label: 'Career Assessment' },
              { href: '/paths', label: 'Career Paths' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                style={{ color: 'var(--text-muted)', fontSize: '0.875rem', transition: 'color 0.2s' }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Career Levels */}
        <div>
          <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: 16, color: 'var(--text-primary)' }}>
            Explore By Level
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {['After 10th', 'After 12th', 'After Graduation'].map((level) => (
              <Link
                key={level}
                href="/paths"
                style={{ color: 'var(--text-muted)', fontSize: '0.875rem', transition: 'color 0.2s' }}
              >
                {level}
              </Link>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: 16, color: 'var(--text-primary)' }}>
            Connect
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            <span>📧 hello@careercompass.ai</span>
            <span>📍 India</span>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div
        style={{
          maxWidth: 1200,
          margin: '40px auto 0',
          paddingTop: 24,
          borderTop: '1px solid var(--border-subtle)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16,
          fontSize: '0.8rem',
          color: 'var(--text-muted)',
        }}
      >
        <span>© 2026 CareerCompass AI. All rights reserved.</span>
        <span>Made with 💜 for Indian students</span>
      </div>
    </footer>
  );
}
