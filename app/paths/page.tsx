'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { careers } from '@/lib/careerData';

const educationLevels = [
  { value: 'all', label: 'All Levels' },
  { value: '10th', label: 'After 10th' },
  { value: '12th', label: 'After 12th' },
  { value: 'graduation', label: 'After Graduation' },
  { value: 'postgrad', label: 'Post Graduation' },
];

const categories = [
  'All',
  'Technology',
  'Medical',
  'Engineering',
  'Finance',
  'Creative',
  'Design',
  'Law',
  'Government',
  'Education',
  'Business',
  'Healthcare',
];

export default function PathsPage() {
  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const filtered = useMemo(() => {
    return careers.filter((career) => {
      const matchesSearch =
        search === '' ||
        career.name.toLowerCase().includes(search.toLowerCase()) ||
        career.description.toLowerCase().includes(search.toLowerCase()) ||
        career.category.toLowerCase().includes(search.toLowerCase());

      const matchesLevel =
        levelFilter === 'all' || career.educationLevels.includes(levelFilter);

      const matchesCategory =
        categoryFilter === 'All' || career.category === categoryFilter;

      return matchesSearch && matchesLevel && matchesCategory;
    });
  }, [search, levelFilter, categoryFilter]);

  return (
    <div style={{ minHeight: 'calc(100vh - 72px)' }}>
      <div className="section-container" style={{ paddingTop: 48 }}>
        {/* Header */}
        <div className="animate-fade-in" style={{ textAlign: 'center', marginBottom: 40 }}>
          <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 700, marginBottom: 12 }}>
            Explore <span className="gradient-text">Career Paths</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: 500, margin: '0 auto' }}>
            Browse 20+ careers with detailed info on salaries, skills, and roadmaps.
          </p>
        </div>

        {/* Search */}
        <div style={{ maxWidth: 500, margin: '0 auto 24px' }}>
          <input
            type="text"
            placeholder="🔍 Search careers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: '100%',
              padding: '14px 20px',
              borderRadius: 16,
              border: '1.5px solid var(--border-subtle)',
              background: 'var(--bg-card)',
              color: 'var(--text-primary)',
              fontSize: '1rem',
              outline: 'none',
              fontFamily: 'inherit',
              transition: 'border-color 0.2s ease',
            }}
            onFocus={(e) => (e.target.style.borderColor = 'var(--accent-start)')}
            onBlur={(e) => (e.target.style.borderColor = 'var(--border-subtle)')}
          />
        </div>

        {/* Education Filter */}
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
          {educationLevels.map((level) => (
            <button
              key={level.value}
              onClick={() => setLevelFilter(level.value)}
              className={`filter-chip ${levelFilter === level.value ? 'active' : ''}`}
            >
              {level.label}
            </button>
          ))}
        </div>

        {/* Category Filter */}
        <div style={{ display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 40 }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              style={{
                padding: '5px 14px',
                borderRadius: 16,
                fontSize: '0.8rem',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                border: 'none',
                background: categoryFilter === cat ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                color: categoryFilter === cat ? 'var(--accent-start)' : 'var(--text-muted)',
                fontFamily: 'inherit',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results Count */}
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: 20 }}>
          Showing {filtered.length} career{filtered.length !== 1 ? 's' : ''}
        </p>

        {/* Career Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: 20,
          }}
        >
          {filtered.map((career) => (
            <div key={career.id} className="glass-card" style={{ padding: 24, display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: 'rgba(99, 102, 241, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 22,
                    flexShrink: 0,
                  }}
                >
                  {career.icon}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 600 }}>{career.name}</h3>
                  <span className="tag" style={{ fontSize: '0.7rem', padding: '2px 8px' }}>
                    {career.category}
                  </span>
                </div>
              </div>

              <p
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.85rem',
                  lineHeight: 1.6,
                  flex: 1,
                  marginBottom: 16,
                }}
              >
                {career.description}
              </p>

              {/* Quick Info */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.825rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Entry Salary</span>
                  <span className="gradient-text-warm" style={{ fontWeight: 600 }}>
                    {career.salaryRange.entry}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.825rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Senior Salary</span>
                  <span className="gradient-text-warm" style={{ fontWeight: 600 }}>
                    {career.salaryRange.senior}
                  </span>
                </div>
              </div>

              {/* Education Levels */}
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
                {career.educationLevels.map((level) => (
                  <span
                    key={level}
                    style={{
                      padding: '3px 10px',
                      borderRadius: 12,
                      fontSize: '0.7rem',
                      background: 'rgba(6, 182, 212, 0.1)',
                      color: 'var(--accent-end)',
                      border: '1px solid rgba(6, 182, 212, 0.2)',
                    }}
                  >
                    {level}
                  </span>
                ))}
              </div>

              {/* Skills Preview */}
              <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                {career.requiredSkills.slice(0, 3).map((skill) => (
                  <span
                    key={skill}
                    style={{
                      padding: '3px 8px',
                      borderRadius: 8,
                      fontSize: '0.7rem',
                      background: 'var(--bg-card)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {skill}
                  </span>
                ))}
                {career.requiredSkills.length > 3 && (
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', padding: '3px 4px' }}>
                    +{career.requiredSkills.length - 3} more
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <p>No careers found matching your filters.</p>
          </div>
        )}

        {/* CTA */}
        <div style={{ textAlign: 'center', marginTop: 56, marginBottom: 20 }}>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 16 }}>
            Not sure which career is right for you?
          </p>
          <Link href="/assessment" className="btn-primary">
            <span>🎯 Take the Career Assessment</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
