'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import Link from 'next/link';
import { computeCareerMatches, AssessmentAnswers, CareerMatch } from '@/lib/assessmentLogic';

function ResultsContent() {
  const searchParams = useSearchParams();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Parse answers from URL
  const answers: AssessmentAnswers = {
    interest_area: searchParams.get('interest_area') || undefined,
    hobby: searchParams.get('hobby') || undefined,
    education_level: searchParams.get('education_level') || undefined,
    stream: searchParams.get('stream') || undefined,
    academic_perf: searchParams.get('academic_perf') || undefined,
    top_skills: searchParams.get('top_skills')?.split(',') || undefined,
    tech_comfort: searchParams.get('tech_comfort') || undefined,
    work_style: searchParams.get('work_style') || undefined,
    risk_appetite: searchParams.get('risk_appetite') || undefined,
    pressure_handling: searchParams.get('pressure_handling') || undefined,
    priority: searchParams.get('priority') || undefined,
    timeline: searchParams.get('timeline') || undefined,
  };

  const matches = computeCareerMatches(answers);

  const profileSummary = [
    answers.education_level && `Education: ${answers.education_level}`,
    answers.stream && `Stream: ${answers.stream.toUpperCase()}`,
    answers.interest_area && `Interest: ${answers.interest_area.replace('_', ' ')}`,
    answers.priority && `Priority: ${answers.priority.replace('_', ' ')}`,
  ].filter(Boolean);

  if (matches.length === 0) {
    return (
      <div className="section-container" style={{ textAlign: 'center', paddingTop: 80 }}>
        <div style={{ fontSize: 64, marginBottom: 24 }}>🤔</div>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: 16 }}>No Results Found</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 32 }}>
          Please complete the full assessment to get career recommendations.
        </p>
        <Link href="/assessment" className="btn-primary">
          <span>Take the Assessment →</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="section-container" style={{ maxWidth: 900, paddingTop: 48 }}>
      {/* Header */}
      <div className="animate-fade-in" style={{ textAlign: 'center', marginBottom: 48 }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>🎯</div>
        <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 700, marginBottom: 12 }}>
          Your <span className="gradient-text">Career Matches</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>
          Based on your profile, here are your top career recommendations.
        </p>
      </div>

      {/* Profile Summary */}
      {profileSummary.length > 0 && (
        <div
          className="glass-card animate-fade-in animate-delay-1"
          style={{ padding: 24, marginBottom: 40 }}
        >
          <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: 12, color: 'var(--text-muted)' }}>
            📋 YOUR PROFILE SUMMARY
          </h3>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {profileSummary.map((item) => (
              <span key={item} className="tag">
                {item}
              </span>
            ))}
            {answers.top_skills?.map((skill) => (
              <span key={skill} className="tag" style={{ background: 'rgba(6, 182, 212, 0.1)', color: 'var(--accent-end)', borderColor: 'rgba(6, 182, 212, 0.2)' }}>
                {skill.replace('_', ' ')}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Career Matches */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {matches.map((match, i) => (
          <CareerCard
            key={match.career.id}
            match={match}
            rank={i + 1}
            isExpanded={expandedId === match.career.id}
            onToggle={() => setExpandedId(expandedId === match.career.id ? null : match.career.id)}
            animDelay={i + 1}
          />
        ))}
      </div>

      {/* Actions */}
      <div
        style={{
          display: 'flex',
          gap: 16,
          justifyContent: 'center',
          marginTop: 48,
          marginBottom: 20,
          flexWrap: 'wrap',
        }}
      >
        <Link href="/assessment" className="btn-secondary">
          ← Retake Assessment
        </Link>
        <Link href="/paths" className="btn-primary">
          <span>Explore All Careers →</span>
        </Link>
      </div>
    </div>
  );
}

function CareerCard({
  match,
  rank,
  isExpanded,
  onToggle,
  animDelay,
}: {
  match: CareerMatch;
  rank: number;
  isExpanded: boolean;
  onToggle: () => void;
  animDelay: number;
}) {
  const { career, matchPercent, reasons, skillGaps } = match;

  return (
    <div
      className={`glass-card animate-fade-in animate-delay-${Math.min(animDelay, 5)}`}
      style={{ overflow: 'hidden' }}
    >
      {/* Header */}
      <div
        onClick={onToggle}
        style={{
          padding: 28,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'flex-start',
          gap: 20,
        }}
      >
        {/* Rank */}
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            background:
              rank === 1
                ? 'linear-gradient(135deg, #f59e0b, #f97316)'
                : 'linear-gradient(135deg, var(--accent-start), var(--accent-mid))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: rank === 1 ? 22 : 16,
            fontWeight: 700,
            color: 'white',
            flexShrink: 0,
          }}
        >
          {rank === 1 ? '🏆' : `#${rank}`}
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 6 }}>
            <span style={{ fontSize: 24 }}>{career.icon}</span>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{career.name}</h3>
            <span className="tag">{career.category}</span>
          </div>

          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 12, lineHeight: 1.5 }}>
            {career.description}
          </p>

          {/* Match Bar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="match-bar-bg" style={{ flex: 1 }}>
              <div className="match-bar-fill" style={{ width: `${matchPercent}%` }} />
            </div>
            <span
              className="gradient-text"
              style={{ fontSize: '1.1rem', fontWeight: 700, whiteSpace: 'nowrap' }}
            >
              {matchPercent}% Match
            </span>
          </div>
        </div>

        <div
          style={{
            color: 'var(--text-muted)',
            fontSize: 20,
            transition: 'transform 0.3s ease',
            transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
            flexShrink: 0,
            marginTop: 8,
          }}
        >
          ▾
        </div>
      </div>

      {/* Expanded Details */}
      {isExpanded && (
        <div style={{ padding: '0 28px 28px', borderTop: '1px solid var(--border-subtle)' }}>
          {/* Why It Fits */}
          <div style={{ marginTop: 24 }}>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: 12 }}>
              ✅ WHY THIS FITS YOU
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {reasons.map((reason, i) => (
                <div key={i} style={{ display: 'flex', gap: 8, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  <span style={{ color: 'var(--success)' }}>•</span>
                  {reason}
                </div>
              ))}
            </div>
          </div>

          {/* Skill Gaps */}
          {skillGaps.length > 0 && (
            <div style={{ marginTop: 24 }}>
              <h4 style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: 12 }}>
                📚 SKILLS TO DEVELOP
              </h4>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {skillGaps.map((gap) => (
                  <span
                    key={gap}
                    className="tag"
                    style={{ background: 'rgba(245, 158, 11, 0.1)', color: 'var(--accent-warm)', borderColor: 'rgba(245, 158, 11, 0.2)' }}
                  >
                    {gap}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Required Skills */}
          <div style={{ marginTop: 24 }}>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: 12 }}>
              🛠️ REQUIRED SKILLS
            </h4>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {career.requiredSkills.map((skill) => (
                <span key={skill} className="tag">{skill}</span>
              ))}
            </div>
          </div>

          {/* Salary */}
          <div style={{ marginTop: 24 }}>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: 12 }}>
              💰 SALARY RANGE (INDIA)
            </h4>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                gap: 12,
              }}
            >
              {[
                { label: 'Entry Level', value: career.salaryRange.entry },
                { label: 'Mid Career', value: career.salaryRange.mid },
                { label: 'Senior Level', value: career.salaryRange.senior },
              ].map((level) => (
                <div
                  key={level.label}
                  style={{
                    padding: 14,
                    background: 'var(--bg-card)',
                    borderRadius: 12,
                    textAlign: 'center',
                  }}
                >
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 4 }}>
                    {level.label}
                  </div>
                  <div style={{ fontSize: '1rem', fontWeight: 700 }} className="gradient-text-warm">
                    {level.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Roadmap */}
          <div style={{ marginTop: 24 }}>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: 16 }}>
              🗺️ STEP-BY-STEP ROADMAP
            </h4>
            <div style={{ position: 'relative', paddingLeft: 48 }}>
              <div className="timeline-line" />
              {career.roadmap.map((step, i) => (
                <div key={i} style={{ display: 'flex', gap: 16, marginBottom: 20, position: 'relative' }}>
                  <div className="timeline-dot" style={{ position: 'absolute', left: -48 }}>
                    {i + 1}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.925rem', fontWeight: 500, marginBottom: 2 }}>{step.step}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--accent-end)' }}>⏱ {step.duration}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Future Scope */}
          <div style={{ marginTop: 24 }}>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: 8 }}>
              🔮 FUTURE SCOPE
            </h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              {career.futureScope}
            </p>
          </div>

          {/* Top Companies */}
          <div style={{ marginTop: 24 }}>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: 12 }}>
              🏢 TOP COMPANIES
            </h4>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {career.topCompanies.map((company) => (
                <span
                  key={company}
                  style={{
                    padding: '6px 14px',
                    borderRadius: 20,
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-subtle)',
                    fontSize: '0.8rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {company}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense
      fallback={
        <div className="section-container" style={{ textAlign: 'center', paddingTop: 120 }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>⏳</div>
          <p style={{ color: 'var(--text-secondary)' }}>Loading your results...</p>
        </div>
      }
    >
      <ResultsContent />
    </Suspense>
  );
}
