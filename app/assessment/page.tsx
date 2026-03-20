'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { assessmentQuestions, assessmentSections } from '@/lib/careerData';

export default function AssessmentPage() {
  const router = useRouter();
  const [currentSection, setCurrentSection] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});

  const sections = assessmentSections;
  const currentSectionId = sections[currentSection].id;
  const sectionQuestions = assessmentQuestions.filter((q) => q.section === currentSectionId);
  const progress = ((currentSection + 1) / sections.length) * 100;

  const handleSelect = (questionId: string, value: string, type: string) => {
    if (type === 'multi') {
      const current = (answers[questionId] as string[]) || [];
      if (current.includes(value)) {
        setAnswers({ ...answers, [questionId]: current.filter((v) => v !== value) });
      } else if (current.length < 3) {
        setAnswers({ ...answers, [questionId]: [...current, value] });
      }
    } else {
      setAnswers({ ...answers, [questionId]: value });
    }
  };

  const isSelected = (questionId: string, value: string) => {
    const answer = answers[questionId];
    if (Array.isArray(answer)) return answer.includes(value);
    return answer === value;
  };

  const canProceed = () => {
    return sectionQuestions.every((q) => {
      const answer = answers[q.id];
      if (q.type === 'multi') return Array.isArray(answer) && answer.length > 0;
      return !!answer;
    });
  };

  const handleNext = () => {
    if (currentSection < sections.length - 1) {
      setCurrentSection(currentSection + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Submit — encode answers in URL
      const params = new URLSearchParams();
      for (const [key, val] of Object.entries(answers)) {
        params.set(key, Array.isArray(val) ? val.join(',') : val);
      }
      router.push(`/results?${params.toString()}`);
    }
  };

  const handleBack = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 72px)' }}>
      <div className="section-container" style={{ maxWidth: 720, paddingTop: 48 }}>
        {/* Header */}
        <div className="animate-fade-in" style={{ textAlign: 'center', marginBottom: 40 }}>
          <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 700, marginBottom: 12 }}>
            Career <span className="gradient-text">Assessment</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
            Answer honestly — there are no right or wrong answers.
          </p>
        </div>

        {/* Section Indicators */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
          {sections.map((sec, i) => (
            <div
              key={sec.id}
              style={{
                padding: '6px 14px',
                borderRadius: 20,
                fontSize: '0.8rem',
                fontWeight: 500,
                background:
                  i === currentSection
                    ? 'linear-gradient(135deg, var(--accent-start), var(--accent-mid))'
                    : i < currentSection
                    ? 'rgba(34, 197, 94, 0.15)'
                    : 'var(--bg-card)',
                color:
                  i === currentSection
                    ? 'white'
                    : i < currentSection
                    ? 'var(--success)'
                    : 'var(--text-muted)',
                border:
                  i < currentSection
                    ? '1px solid rgba(34, 197, 94, 0.3)'
                    : '1px solid var(--border-subtle)',
                transition: 'all 0.3s ease',
              }}
            >
              {sec.icon} {sec.title}
            </div>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="progress-bar" style={{ marginBottom: 40 }}>
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>

        {/* Section Title */}
        <div
          className="animate-fade-in"
          style={{ marginBottom: 32, textAlign: 'center' }}
          key={currentSectionId}
        >
          <div style={{ fontSize: 40, marginBottom: 8 }}>{sections[currentSection].icon}</div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: 6 }}>
            {sections[currentSection].title}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            {sections[currentSection].description}
          </p>
        </div>

        {/* Questions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          {sectionQuestions.map((question) => (
            <div key={question.id} className="glass-card" style={{ padding: 28 }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: 4 }}>{question.question}</h3>
              {question.type === 'multi' && (
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 16 }}>
                  Select up to 3 options
                </p>
              )}
              {question.type === 'single' && <div style={{ marginBottom: 16 }} />}

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                  gap: 10,
                }}
              >
                {question.options.map((option) => {
                  const selected = isSelected(question.id, option.value);
                  return (
                    <button
                      key={option.value}
                      onClick={() => handleSelect(question.id, option.value, question.type)}
                      style={{
                        padding: '12px 16px',
                        borderRadius: 12,
                        border: selected
                          ? '1.5px solid var(--accent-start)'
                          : '1.5px solid var(--border-subtle)',
                        background: selected ? 'rgba(99, 102, 241, 0.12)' : 'var(--bg-card)',
                        color: selected ? 'var(--text-primary)' : 'var(--text-secondary)',
                        fontSize: '0.9rem',
                        fontWeight: 500,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        textAlign: 'left',
                        fontFamily: 'inherit',
                      }}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: 40,
            marginBottom: 40,
            gap: 16,
          }}
        >
          <button
            onClick={handleBack}
            className="btn-secondary"
            style={{
              opacity: currentSection === 0 ? 0.4 : 1,
              pointerEvents: currentSection === 0 ? 'none' : 'auto',
            }}
          >
            ← Back
          </button>

          <button
            onClick={handleNext}
            className="btn-primary"
            style={{
              opacity: canProceed() ? 1 : 0.4,
              pointerEvents: canProceed() ? 'auto' : 'none',
            }}
          >
            <span>{currentSection === sections.length - 1 ? '🎯 Get Results' : 'Next →'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
