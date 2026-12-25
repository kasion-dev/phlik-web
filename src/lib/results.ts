/// Turns answers of the AI gateway into what the pages show and copy.

import type { Strings } from './i18n';

export interface ResumeResult {
  bullets: string[];
  changes: string[];
  missing: string[];
  ats: { before: number; after: number } | null;
}

export interface InterviewResult {
  questions: { q: string; sample?: string }[];
}

export interface JournalResult {
  pattern: string | null;
  affirmations: string[];
  questions: string[];
  support: boolean;
}

/// Maximum lengths the gateway accepts.
export const MAX = { role: 100, bullets: 10, bullet: 300, event: 1000 };

function list(title: string, items: string[]): string[] {
  return items.length ? [`### ${title}`, ...items.map((x) => `- ${oneLine(x)}`), ''] : [];
}

function oneLine(s: string): string {
  return s.replace(/\s+/g, ' ');
}

export function resumeMarkdown(r: ResumeResult, s: Strings): string {
  return [
    ...r.bullets.map((x) => `- ${oneLine(x)}`),
    '',
    ...list(s.resumeChanges, r.changes),
    ...list(s.resumeMissing, r.missing),
    ...(r.ats ? [`${s.resumeAts}: ${r.ats.before} → ${r.ats.after}`] : []),
  ]
    .join('\n')
    .trim();
}

export function journalMarkdown(r: JournalResult, s: Strings): string {
  return [
    ...(r.support ? [`**${s.journalSupport}**`, ''] : []),
    ...(r.pattern ? [`### ${s.journalPattern}`, oneLine(r.pattern), ''] : []),
    ...list(s.journalAffirmations, r.affirmations),
    ...list(s.journalQuestions, r.questions),
  ]
    .join('\n')
    .trim();
}

export function interviewText(r: InterviewResult): string {
  return r.questions
    .map((x, i) => `${i + 1}. ${x.q}${x.sample ? `\n   ${x.sample}` : ''}`)
    .join('\n\n');
}

/// What to tell the visitor for an error code of the gateway.
export function errorText(code: string, s: Strings): string {
  switch (code) {
    case 'limit_address':
      return s.errLimitAddress;
    case 'limit_day':
      return s.errLimitDay;
    case 'off_topic':
      return s.errOffTopic;
    case 'invalid_input':
    case 'body_too_large':
      return s.errInput;
    default:
      return s.errUnavailable;
  }
}

/// A used-up day is no fault: it gets a calm colour, not red.
export function isLimit(code: string): boolean {
  return code === 'limit_address' || code === 'limit_day';
}
