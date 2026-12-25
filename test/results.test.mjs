import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { t } from '../src/lib/i18n.ts';
import { renderMarkdown } from '../src/lib/render.ts';
import { errorText, interviewText, journalMarkdown, resumeMarkdown } from '../src/lib/results.ts';

const LANGS = ['th', 'en', 'es', 'zh'];

test('a reached limit is explained in each language, without technical words', () => {
  for (const code of ['limit_address', 'limit_day', 'off_topic', 'invalid_input', 'unavailable', 'network', 'new_code']) {
    const texts = LANGS.map((l) => errorText(code, t(l)));
    assert.equal(new Set(texts).size, 4, code);
    for (const x of texts) assert.doesNotMatch(x, /_|undefined|error|429/i);
  }
  assert.notEqual(errorText('limit_day', t('en')), errorText('limit_address', t('en')));
});

test('the resume answer becomes readable text', () => {
  const r = { bullets: ['Led [number]\nreleases'], changes: ['Shorter'], missing: [], ats: { before: 40, after: 70 } };
  const md = resumeMarkdown(r, t('en'));
  assert.equal(md, '- Led [number] releases\n\n### What changed\n- Shorter\n\nATS score (rough AI estimate): 40 → 70');
  assert.match(renderMarkdown(md), /<li>Led \[number\] releases<\/li>/);
});

test('the journal answer shows where to find help only when it is needed', () => {
  const r = { pattern: null, affirmations: ['a'], questions: ['b'], support: false };
  assert.doesNotMatch(journalMarkdown(r, t('en')), /emergency|Pattern/);
  assert.match(journalMarkdown({ ...r, support: true }, t('en')), /emergency/);
});

test('copied interview questions are text, not JSON', () => {
  assert.equal(interviewText({ questions: [{ q: 'Why?', sample: 'So.' }, { q: 'How?' }] }), '1. Why?\n   So.\n\n2. How?');
});

test('an answer cannot carry a script or a harmful link', () => {
  const html = renderMarkdown('<img src=x onerror=alert(1)> [a](javascript:alert(1)) [b](https://kasion.dev)');
  assert.doesNotMatch(html, /<img|href="javascript/);
  assert.match(html, /href="https:\/\/kasion\.dev"/);
});

test('the browser sends no token', () => {
  const src = readFileSync(new URL('../src/lib/ai_client.ts', import.meta.url), 'utf8');
  assert.doesNotMatch(src, /authorization|bearer|dev-/i);
});
