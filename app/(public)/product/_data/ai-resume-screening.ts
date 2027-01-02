import type { ProductPage } from '../_lib/types';
import redirectURL from '@/lib/mainsSiteRedirectUrl';

export const aiResumeScreening: ProductPage = {
  slug: 'ai-resume-screening',
  product: 'AI Resume Screening Software',
  heroIcon: 'fileScan',
  publishedAt: '2026-12-31',
  updatedAt: '2026-12-31',
  author: 'HireSort Team',
  meta: {
    title: 'AI Resume Screening Software | HireSort',
    description: 'Screen resume batches against a job rubric, review the evidence behind each score, and build a recruiter-approved shortlist in HireSort.',
    keywords: ['AI resume screening software', 'bulk resume screening', 'recruiter-reviewed shortlist'],
  },
  hero: {
    eyebrow: 'AI resume screening',
    titlePrefix: 'How does HireSort ',
    titleAccent: 'screen resumes with AI?',
    lead: ['HireSort compares resumes against a role-specific rubric and shows the evidence behind each score. Recruiters review that evidence and decide who moves forward.'],
    primary: { label: 'Try HireSort', href: redirectURL },
    secondary: { label: 'See the screening workflow', href: '#how-it-works' },
  },
  sections: [
    {
      type: 'workflow',
      title: 'How do you screen a batch of resumes?',
      intro: 'Define the role criteria, upload the batch, and review the ranking against the original resumes before advancing candidates.',
      steps: [
        { n: '01', title: 'Set the rubric', body: 'Use the job description to define required skills and the evidence that would demonstrate each one.' },
        { n: '02', title: 'Upload resumes', body: 'Add PDF or DOCX resumes to the role and evaluate them against the same criteria.' },
        { n: '03', title: 'Review the evidence', body: 'Open the score breakdown and original resume for borderline cases and a sample of lower-ranked candidates.' },
        { n: '04', title: 'Advance candidates', body: 'Move reviewed candidates to the next stage and carry forward questions for a phone screen or interview.' },
      ],
    },
    {
      type: 'paragraph',
      title: 'What does evidence-based resume scoring look like?',
      body: [
        'A rubric connects each requirement to evidence a reviewer can verify. For a support role, “owned a shared support queue” can satisfy a queue-management criterion. If the same resume lists no ticketing software, record the software experience as unconfirmed and ask about it during screening.',
      ],
    },
    {
      type: 'comparison',
      title: 'What AI prepares and what recruiters review',
      columns: ['Step', 'AI-assisted screening', 'Recruiter review'],
      rows: [
        ['Role criteria', 'Applies the configured rubric to each resume', 'Checks that criteria reflect the job'],
        ['Score and evidence', 'Surfaces matches and potential gaps', 'Checks the original resume and resolves unclear details'],
        ['Shortlist', 'Organizes candidates by screening results', 'Decides who advances and records open questions'],
      ],
    },
  ],
  cta: {
    eyebrow: 'Screen a resume',
    title: 'See the evidence behind a resume score',
    body: 'Use a job description and a sample resume to see how the scoring rubric works.',
    primary: { label: 'Try the resume screening tool', href: '/free-tools/resume-screening' },
    secondary: { label: 'See pricing', href: '/pricing#rate' },
  },
  faqs: [
    {
      id: 'screening-vs-ats',
      question: 'How does AI resume screening differ from an ATS?',
      answer: ['An ATS tracks applications and stages. Resume screening evaluates the evidence in each application against role criteria. Some systems support both workflows.'],
    },
  ],
  internalLinks: [
    { href: '/blog/ai-resume-screening-tool', label: 'How AI resume screening works' },
    { href: '/resources/best/ai-resume-screening-software', label: 'Compare AI resume screening tools' },
    { href: '/resources/compare/ai-resume-screening-vs-ats', label: 'Compare AI screening and applicant tracking' },
    { href: '/blog/how-accurate-is-ai-candidate-screening', label: 'How to measure screening accuracy' },
    { href: '/use-cases/high-volume-hiring', label: 'See a worked high-volume hiring funnel' },
  ],
};
