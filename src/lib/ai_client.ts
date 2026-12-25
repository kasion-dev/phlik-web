/// The three AI features of this site. They are open without sign-in, through a
/// narrow way of the Kasion AI gateway made for this site only: fixed prompts,
/// checked fields, a few answers per visitor and a limit per day for everybody.
/// Server: repository ai-router, src/public/phlik.ts

import type { InterviewResult, JournalResult, ResumeResult } from './results';
import type { Lang } from './i18n';

const GATEWAY_URL =
  import.meta.env.PUBLIC_AI_GATEWAY_URL ??
  'https://kasion-ai-router-prod.kasidit-wans.workers.dev';

/// `code` is what the gateway answered, e.g. "limit_day"; "network" when it did not answer.
export class AiError extends Error {
  readonly code: string;
  constructor(code: string) {
    super(code);
    this.code = code;
  }
}

async function ask<T>(feature: string, fields: Record<string, unknown>): Promise<T> {
  let res: Response;
  let data: { result?: T; error?: string };
  try {
    res = await fetch(`${GATEWAY_URL}/v1/public/phlik/${feature}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(fields),
    });
    data = await res.json();
  } catch {
    throw new AiError('network');
  }
  if (!res.ok || !data.result) throw new AiError(data.error ?? 'unavailable');
  return data.result;
}

export function resumePolish(args: {
  currentRole: string;
  targetRole: string;
  bullets: string[];
  tone: 'professional' | 'casual';
  lang: Lang;
}): Promise<ResumeResult> {
  return ask('resume', {
    current_role: args.currentRole,
    target_role: args.targetRole,
    bullets: args.bullets,
    tone: args.tone,
    lang: args.lang,
  });
}

export function interviewPrep(args: {
  role: string;
  industry: string;
  targetSalaryMinThb: number | null;
  targetSalaryMaxThb: number | null;
  lang: Lang;
}): Promise<InterviewResult> {
  return ask('interview', {
    role: args.role,
    industry: args.industry,
    target_salary_min_thb: args.targetSalaryMinThb,
    target_salary_max_thb: args.targetSalaryMaxThb,
    lang: args.lang,
  });
}

export function moodReflect(args: {
  emotion: string;
  event: string;
  lang: Lang;
}): Promise<JournalResult> {
  return ask('journal', args);
}
