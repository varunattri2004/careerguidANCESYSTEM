import { careers, Career } from './careerData';

export interface AssessmentAnswers {
  interest_area?: string;
  hobby?: string;
  education_level?: string;
  stream?: string;
  academic_perf?: string;
  top_skills?: string[];
  tech_comfort?: string;
  work_style?: string;
  risk_appetite?: string;
  pressure_handling?: string;
  priority?: string;
  timeline?: string;
}

export interface CareerMatch {
  career: Career;
  matchPercent: number;
  reasons: string[];
  skillGaps: string[];
}

export function computeCareerMatches(answers: AssessmentAnswers): CareerMatch[] {
  const results: CareerMatch[] = [];

  for (const career of careers) {
    let score = 0;
    let maxScore = 0;
    const reasons: string[] = [];
    const skillGaps: string[] = [];

    // ── Education level compatibility (weight: 15) ──
    maxScore += 15;
    if (answers.education_level && career.educationLevels.includes(answers.education_level)) {
      score += 15;
      reasons.push(`Suitable for your education level (${answers.education_level})`);
    }

    // ── Stream compatibility (weight: 15) ──
    maxScore += 15;
    if (answers.stream && career.streams.includes(answers.stream)) {
      score += 15;
      reasons.push(`Aligns with your academic stream`);
    } else if (answers.stream === 'undecided') {
      score += 8;
    }

    // ── Interest match (weight: 20) ──
    maxScore += 20;
    const interestTraits = career.matchTraits.interests;
    if (answers.interest_area && interestTraits.includes(answers.interest_area)) {
      score += 14;
      reasons.push(`Matches your primary interest in ${answers.interest_area.replace('_', ' ')}`);
    }
    if (answers.hobby && interestTraits.includes(answers.hobby)) {
      score += 6;
      reasons.push(`Aligns with your hobby interests`);
    }

    // ── Skills match (weight: 20) ──
    maxScore += 20;
    const skillTraits = career.matchTraits.skills;
    const userSkills = answers.top_skills || [];
    const matchedSkills = userSkills.filter((s) => skillTraits.includes(s));
    const skillScore = Math.min(20, (matchedSkills.length / Math.max(skillTraits.length, 1)) * 20);
    score += skillScore;
    if (matchedSkills.length > 0) {
      reasons.push(`Your skills (${matchedSkills.map((s) => s.replace('_', ' ')).join(', ')}) are directly relevant`);
    }

    // Identify skill gaps
    const missingTraits = skillTraits.filter((s) => !userSkills.includes(s));
    for (const missing of missingTraits) {
      const relatedSkill = career.requiredSkills.find(
        (rs) => rs.toLowerCase().includes(missing.replace('_', ' '))
      );
      if (relatedSkill) {
        skillGaps.push(relatedSkill);
      }
    }

    // ── Personality match (weight: 15) ──
    maxScore += 15;
    const personalityTraits = career.matchTraits.personality;
    let personalityScore = 0;
    if (answers.work_style && personalityTraits.includes(answers.work_style)) {
      personalityScore += 5;
      reasons.push(`Matches your ${answers.work_style.replace('_', ' ')} work style`);
    }
    if (answers.pressure_handling && personalityTraits.includes(answers.pressure_handling)) {
      personalityScore += 5;
    }
    if (answers.risk_appetite) {
      const riskCareerMap: Record<string, string[]> = {
        high: ['entrepreneur', 'content_creator'],
        moderate: ['software_engineer', 'data_scientist', 'product_manager', 'ui_ux_designer'],
        low: ['doctor', 'ca', 'civil_services', 'teacher', 'pharmacist'],
      };
      if (riskCareerMap[answers.risk_appetite]?.includes(career.id)) {
        personalityScore += 5;
        reasons.push(`Risk appetite matches this career path`);
      }
    }
    score += Math.min(15, personalityScore);

    // ── Goals match (weight: 15) ──
    maxScore += 15;
    const goalTraits = career.matchTraits.goals;
    if (answers.priority && goalTraits.includes(answers.priority)) {
      score += 10;
      reasons.push(`Aligns with your priority: ${answers.priority.replace('_', ' ')}`);
    }
    if (answers.timeline) {
      const timelineCareer: Record<string, string[]> = {
        asap: ['content_creator', 'graphic_designer', 'entrepreneur'],
        moderate: ['software_engineer', 'ui_ux_designer', 'cybersecurity', 'ca'],
        long: ['doctor', 'civil_services', 'lawyer', 'architect', 'banking_finance'],
      };
      if (timelineCareer[answers.timeline]?.includes(career.id)) {
        score += 5;
        reasons.push(`Timeline expectation is realistic for this career`);
      }
    }

    // ── Tech comfort bonus ──
    if (answers.tech_comfort === 'expert' && ['Technology'].includes(career.category)) {
      score += 3;
    }
    if (answers.academic_perf === 'excellent' && ['Medical', 'Finance', 'Government'].includes(career.category)) {
      score += 2;
    }

    const matchPercent = Math.round((score / maxScore) * 100);

    if (matchPercent >= 20) {
      results.push({
        career,
        matchPercent: Math.min(98, matchPercent),
        reasons: reasons.slice(0, 5),
        skillGaps: skillGaps.slice(0, 3),
      });
    }
  }

  return results.sort((a, b) => b.matchPercent - a.matchPercent).slice(0, 5);
}
