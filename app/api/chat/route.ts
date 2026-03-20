import { careers } from '@/lib/careerData';

export async function POST(request: Request) {
  try {
    const { message } = await request.json();

    if (!message || typeof message !== 'string') {
      return Response.json({ reply: "Please send me a message and I'll help you with career guidance!" });
    }

    const reply = generateCareerResponse(message.toLowerCase().trim());

    return Response.json({ reply });
  } catch {
    return Response.json(
      { reply: "I'm having trouble processing that. Could you rephrase your question?" },
      { status: 200 }
    );
  }
}

function generateCareerResponse(msg: string): string {
  // ── Greeting ──
  if (matchesAny(msg, ['hi', 'hello', 'hey', 'namaste', 'hola', 'good morning', 'good evening', 'help'])) {
    return `👋 **Hello! I'm CareerCompass AI**, your personal career counsellor.

I can help you with:
• **Career recommendations** based on your profile
• **Salary information** for any career in India
• **Roadmaps** — step-by-step plans to reach your career goal
• **Career comparisons** — which path suits you better?
• **Education advice** — what to study after 10th, 12th, or graduation

**Try asking me:**
- "What career suits someone who loves coding?"
- "What is the salary of a data scientist in India?"
- "How do I become a CA?"
- "What should I do after 12th science?"`;
  }

  // ── Salary questions ──
  if (matchesAny(msg, ['salary', 'pay', 'earn', 'income', 'package', 'lpa', 'ctc'])) {
    const career = findCareerInMessage(msg);
    if (career) {
      return `💰 **Salary Range for ${career.name} in India:**

| Level | Expected Salary |
|-------|----------------|
| Entry Level | ${career.salaryRange.entry} |
| Mid Career | ${career.salaryRange.mid} |
| Senior Level | ${career.salaryRange.senior} |

> Note: Salaries vary based on location, company, and skills. Top-tier companies and metro cities generally pay higher.

**Want to know the roadmap to become a ${career.name}?** Just ask!`;
    }
    return `💰 I can tell you salary ranges for 20+ careers including Software Engineer, Doctor, CA, Data Scientist, Lawyer, and more.

**Just ask me like:**
- "What is the salary of a software engineer?"
- "How much does a CA earn in India?"`;
  }

  // ── Roadmap / How to become ──
  if (matchesAny(msg, ['roadmap', 'how to become', 'steps to', 'how do i become', 'how can i become', 'path to', 'guide to', 'how to get into'])) {
    const career = findCareerInMessage(msg);
    if (career) {
      const steps = career.roadmap
        .map((s, i) => `**Step ${i + 1}:** ${s.step} *(${s.duration})*`)
        .join('\n');
      return `🗺️ **Roadmap to become a ${career.name}:**

${steps}

**Required Skills:** ${career.requiredSkills.join(', ')}

**Future Scope:** ${career.futureScope}

**Top Companies:** ${career.topCompanies.join(', ')}

💡 *Tip: Take our [Career Assessment](/assessment) to see if this career matches your overall profile!*`;
    }
    return `🗺️ I can provide detailed roadmaps for 20+ careers. **Just specify which career:**
- "How do I become a software engineer?"
- "Roadmap for CA"
- "Steps to become a data scientist"`;
  }

  // ── After 10th ──
  if (matchesAny(msg, ['after 10th', 'after 10', 'class 10', '10th class', 'after tenth'])) {
    const after10th = careers.filter((c) => c.educationLevels.includes('10th'));
    const list = after10th.map((c) => `• **${c.icon} ${c.name}** — ${c.salaryRange.mid} (mid-career)`).join('\n');
    return `📗 **Career Options After 10th:**

${list}

**My Advice:**
1. **Choose your stream wisely** — Science (PCM/PCB), Commerce, or Arts based on your interests
2. **Don't rush** — your 11th-12th choice significantly impacts future options
3. **Explore skills early** — coding, design, or business basics

💡 *Take our [Career Assessment](/assessment) for a personalized recommendation!*`;
  }

  // ── After 12th ──
  if (matchesAny(msg, ['after 12th', 'after 12', 'class 12', '12th class', 'after twelfth'])) {
    const after12th = careers.filter((c) => c.educationLevels.includes('12th'));
    const list = after12th.map((c) => `• **${c.icon} ${c.name}** (${c.category}) — Entry: ${c.salaryRange.entry}`).join('\n');
    return `📘 **Career Options After 12th:**

${list}

**Key Decision Points:**
1. **Science (PCM):** Engineering, Technology, Architecture
2. **Science (PCB):** Medical, Pharma, Biotech
3. **Commerce:** CA, Banking, Business, MBA path
4. **Arts:** Law, Civil Services, Design, Psychology

💡 *Not sure which fits you? Take our [Career Assessment](/assessment)!*`;
  }

  // ── After graduation ──
  if (matchesAny(msg, ['after graduation', 'after btech', 'after b.tech', 'after degree', 'graduate career', 'after college'])) {
    const afterGrad = careers.filter((c) => c.educationLevels.includes('graduation'));
    const list = afterGrad.slice(0, 8).map((c) => `• **${c.icon} ${c.name}** — Senior: ${c.salaryRange.senior}`).join('\n');
    return `🎓 **Top Career Options After Graduation:**

${list}
...and more!

**Action Plan:**
1. **Identify your strengths** — technical, creative, analytical, or people skills
2. **Build relevant skills** — certifications, projects, internships
3. **Research the market** — which roles are hiring in your area
4. **Start networking** — LinkedIn, college alumni, industry events

💡 *Get a personalized recommendation: [Take the Assessment](/assessment)*`;
  }

  // ── Science / PCM / PCB ──
  if (matchesAny(msg, ['science stream', 'pcm', 'pcb', 'physics chemistry', 'biology'])) {
    if (matchesAny(msg, ['pcb', 'biology'])) {
      const pcb = careers.filter((c) => c.streams.includes('pcb'));
      const list = pcb.map((c) => `• **${c.icon} ${c.name}** — ${c.salaryRange.mid} (mid)`).join('\n');
      return `🧬 **Careers for PCB Students:**\n\n${list}\n\n💡 *Medical entrance (NEET) is the biggest opportunity. Start preparing early!*`;
    }
    const pcm = careers.filter((c) => c.streams.includes('pcm'));
    const list = pcm.map((c) => `• **${c.icon} ${c.name}** — ${c.salaryRange.mid} (mid)`).join('\n');
    return `📐 **Careers for PCM Students:**\n\n${list}\n\n💡 *Engineering (JEE) opens the most doors, but also consider Architecture, Data Science, and more!*`;
  }

  // ── Commerce ──
  if (matchesAny(msg, ['commerce', 'accounts', 'business stream'])) {
    const commerce = careers.filter((c) => c.streams.includes('commerce'));
    const list = commerce.map((c) => `• **${c.icon} ${c.name}** — ${c.salaryRange.mid} (mid)`).join('\n');
    return `💰 **Careers for Commerce Students:**\n\n${list}\n\n💡 *CA and MBA are the two most powerful paths from Commerce. But don't overlook fintech and data analytics!*`;
  }

  // ── Arts ──
  if (matchesAny(msg, ['arts', 'humanities', 'arts stream'])) {
    const arts = careers.filter((c) => c.streams.includes('arts'));
    const list = arts.map((c) => `• **${c.icon} ${c.name}** — ${c.salaryRange.mid} (mid)`).join('\n');
    return `🎭 **Careers for Arts/Humanities Students:**\n\n${list}\n\n💡 *Arts is incredibly versatile. Law, Civil Services, Psychology, and Design are all high-growth fields!*`;
  }

  // ── Specific career questions ──
  if (matchesAny(msg, ['tell me about', 'what is', 'info about', 'details about', 'explain'])) {
    const career = findCareerInMessage(msg);
    if (career) {
      return `${career.icon} **${career.name}** (${career.category})

${career.description}

**💰 Salary Range (India):**
• Entry: ${career.salaryRange.entry}
• Mid: ${career.salaryRange.mid}
• Senior: ${career.salaryRange.senior}

**🛠️ Required Skills:** ${career.requiredSkills.join(', ')}

**🔮 Future Scope:** ${career.futureScope}

**🏢 Top Companies:** ${career.topCompanies.join(', ')}

*Want the full roadmap? Ask "How to become a ${career.name}"*`;
    }
  }

  // ── Skills-based match ──
  if (matchesAny(msg, ['i like coding', 'love coding', 'love programming', 'good at coding', 'interested in coding', 'love technology', 'love tech'])) {
    const techCareers = careers.filter((c) => c.category === 'Technology');
    const list = techCareers.map((c) => `• **${c.icon} ${c.name}** — ${c.salaryRange.mid} (mid-career)`).join('\n');
    return `💻 **Great! Here are top tech careers for coding enthusiasts:**\n\n${list}\n\n💡 *All of these require strong problem-solving skills and continuous learning. Start with one programming language and build projects!*`;
  }

  if (matchesAny(msg, ['love design', 'creative', 'artistic', 'like drawing', 'like art'])) {
    const designCareers = careers.filter((c) => ['Design', 'Creative'].includes(c.category));
    const list = designCareers.map((c) => `• **${c.icon} ${c.name}** — ${c.salaryRange.mid} (mid-career)`).join('\n');
    return `🎨 **Creative careers that match your interests:**\n\n${list}\n\n💡 *Build a strong portfolio — it matters more than degrees in creative fields!*`;
  }

  if (matchesAny(msg, ['help people', 'social impact', 'make a difference', 'serve society'])) {
    return `🌍 **Careers with high social impact:**

• **👨‍⚕️ Doctor** — Save lives directly
• **🏛️ Civil Services (IAS/IPS)** — Shape policy and governance
• **👩‍🏫 Teacher** — Educate the next generation
• **🧠 Psychologist** — Support mental health
• **⚖️ Lawyer** — Fight for justice

💡 *These careers require dedication and long-term commitment, but offer immense personal fulfillment.*`;
  }

  if (matchesAny(msg, ['high salary', 'most money', 'highest paying', 'best paying', 'richest career', 'earn most'])) {
    return `💰 **Highest Paying Careers in India (Senior Level):**

1. **💻 Software Engineer** — ₹30–80+ LPA
2. **🏦 Investment Banker** — ₹40–1.5Cr+ LPA
3. **📊 Data Scientist** — ₹35–70+ LPA
4. **📦 Product Manager** — ₹40–80+ LPA
5. **👨‍⚕️ Doctor (Specialist)** — ₹40–1Cr+ LPA
6. **📋 CA (Big 4)** — ₹30–75+ LPA
7. **🔐 Cybersecurity Analyst** — ₹30–70+ LPA

> ⚠️ *High salary often comes with high demands. Choose a career that also aligns with your interests and lifestyle goals.*`;
  }

  // ── Comparison ──
  if (matchesAny(msg, ['vs', 'versus', 'or', 'compare', 'better', 'difference between'])) {
    const foundCareers = findMultipleCareersInMessage(msg);
    if (foundCareers.length >= 2) {
      const c1 = foundCareers[0];
      const c2 = foundCareers[1];
      return `⚖️ **${c1.name} vs ${c2.name}**

| Aspect | ${c1.icon} ${c1.name} | ${c2.icon} ${c2.name} |
|--------|---|---|
| Entry Salary | ${c1.salaryRange.entry} | ${c2.salaryRange.entry} |
| Senior Salary | ${c1.salaryRange.senior} | ${c2.salaryRange.senior} |
| Category | ${c1.category} | ${c2.category} |
| Education | ${c1.educationLevels.join(', ')} | ${c2.educationLevels.join(', ')} |

**Best fit depends on:**
- Your **interests** and **skills**
- **Timeline** to start earning
- **Risk appetite** and lifestyle preference

💡 *Take our [Assessment](/assessment) to see which one matches your profile better!*`;
    }
  }

  // ── Thank you ──
  if (matchesAny(msg, ['thank', 'thanks', 'thx', 'appreciate'])) {
    return `😊 You're welcome! I'm always here to help with your career questions.

**Remember:**
- There's no single "best" career — the best one is what **fits YOU**
- Start early, stay consistent, and keep learning
- Take our [Career Assessment](/assessment) for a complete evaluation

Good luck on your journey! 🚀`;
  }

  // ── Fallback ──
  const career = findCareerInMessage(msg);
  if (career) {
    return `${career.icon} **${career.name}** — I can help you with this career!

**Ask me about:**
- "Salary of a ${career.name}"
- "How to become a ${career.name}"
- "Tell me about ${career.name}"

Or take our [Career Assessment](/assessment) for a full personalized analysis!`;
  }

  return `🤔 I'm not sure I understood that. Here's what I can help with:

• **"What should I do after 10th/12th?"** — Career options by education
• **"Salary of [career]"** — Salary info for any career
• **"How to become a [career]"** — Step-by-step roadmaps
• **"Tell me about [career]"** — Complete career details
• **"Highest paying careers"** — Top-paying career list
• **"Compare [career] vs [career]"** — Side-by-side comparison

Or take our [Career Assessment](/assessment) to get matched with your top 5 careers! 🎯`;
}

function matchesAny(msg: string, keywords: string[]): boolean {
  return keywords.some((kw) => msg.includes(kw));
}

function findCareerInMessage(msg: string): typeof careers[0] | null {
  const aliases: Record<string, string> = {
    'software': 'software_engineer',
    'developer': 'software_engineer',
    'programmer': 'software_engineer',
    'coder': 'software_engineer',
    'sde': 'software_engineer',
    'data science': 'data_scientist',
    'data scientist': 'data_scientist',
    'ml engineer': 'data_scientist',
    'doctor': 'doctor',
    'mbbs': 'doctor',
    'medical': 'doctor',
    'physician': 'doctor',
    'chartered accountant': 'ca',
    'ca ': 'ca',
    ' ca': 'ca',
    'accountant': 'ca',
    'ui ux': 'ui_ux_designer',
    'ux designer': 'ui_ux_designer',
    'ui designer': 'ui_ux_designer',
    'ux': 'ui_ux_designer',
    'civil service': 'civil_services',
    'ias': 'civil_services',
    'ips': 'civil_services',
    'upsc': 'civil_services',
    'mechanical': 'mechanical_engineer',
    'lawyer': 'lawyer',
    'advocate': 'lawyer',
    'legal': 'lawyer',
    'law ': 'lawyer',
    'content creator': 'content_creator',
    'digital market': 'content_creator',
    'social media': 'content_creator',
    'youtuber': 'content_creator',
    'entrepreneur': 'entrepreneur',
    'startup': 'entrepreneur',
    'business owner': 'entrepreneur',
    'teacher': 'teacher',
    'professor': 'teacher',
    'teaching': 'teacher',
    'pharmacist': 'pharmacist',
    'pharmacy': 'pharmacist',
    'pharma': 'pharmacist',
    'psychologist': 'psychologist',
    'psychology': 'psychologist',
    'counsellor': 'psychologist',
    'counselor': 'psychologist',
    'therapist': 'psychologist',
    'architect': 'architect',
    'architecture': 'architect',
    'cyber': 'cybersecurity',
    'cybersecurity': 'cybersecurity',
    'hacker': 'cybersecurity',
    'security analyst': 'cybersecurity',
    'product manager': 'product_manager',
    'pm role': 'product_manager',
    'product management': 'product_manager',
    'investment bank': 'banking_finance',
    'finance': 'banking_finance',
    'banker': 'banking_finance',
    'financial analyst': 'banking_finance',
    'graphic design': 'graphic_designer',
    'motion design': 'graphic_designer',
    'civil engineer': 'civil_engineer',
    'construction': 'civil_engineer',
  };

  for (const [alias, careerId] of Object.entries(aliases)) {
    if (msg.includes(alias)) {
      return careers.find((c) => c.id === careerId) || null;
    }
  }

  for (const career of careers) {
    if (msg.includes(career.name.toLowerCase())) {
      return career;
    }
  }

  return null;
}

function findMultipleCareersInMessage(msg: string): typeof careers {
  const found: typeof careers = [];
  for (const career of careers) {
    const nameWords = career.name.toLowerCase().split(' ');
    if (nameWords.some((w) => w.length > 3 && msg.includes(w))) {
      if (!found.find((f) => f.id === career.id)) {
        found.push(career);
      }
    }
  }
  return found.slice(0, 2);
}
