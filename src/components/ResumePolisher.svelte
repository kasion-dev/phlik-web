<script lang="ts">
  import { onMount } from 'svelte';
  import { AiError, resumePolish } from '../lib/ai_client';
  import { detectLang, t, type Lang } from '../lib/i18n';
  import {
    loadHistory,
    saveHistoryEntry,
    type HistoryEntry,
  } from '../lib/history';
  import { renderMarkdown } from '../lib/render';
  import { MAX, resumeMarkdown } from '../lib/results';
  import HistoryPanel from './HistoryPanel.svelte';
  import Notice from './Notice.svelte';

  interface Input {
    currentRole: string;
    targetRole: string;
    bulletsText: string;
    tone: 'professional' | 'casual';
  }

  let lang: Lang = 'en';
  let strings = t(lang);
  let currentRole = '';
  let targetRole = '';
  let bulletsText = '';
  let tone: 'professional' | 'casual' = 'professional';
  let loading = false;
  let result = '';
  let code = '';
  let hint = '';
  let copied = false;
  let history: HistoryEntry<Input>[] = [];

  $: html = result ? renderMarkdown(result) : '';

  onMount(() => {
    lang = detectLang();
    strings = t(lang);
    history = loadHistory<Input>('resume');
  });

  async function polish() {
    code = '';
    hint = '';
    result = '';
    const bullets = bulletsText
      .split('\n')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
    if (bullets.length === 0) {
      hint = strings.needBullets;
      return;
    }
    if (bullets.length > MAX.bullets || bullets.some((b) => b.length > MAX.bullet)) {
      hint = strings.errBullets;
      return;
    }
    loading = true;
    try {
      const res = await resumePolish({
        currentRole,
        targetRole,
        bullets,
        tone,
        lang,
      });
      result = resumeMarkdown(res, strings);
      saveHistoryEntry<Input>('resume', {
        label: `${currentRole || '?'} → ${targetRole || '?'}`,
        output: result,
        input: { currentRole, targetRole, bulletsText, tone },
      });
      history = loadHistory<Input>('resume');
    } catch (e) {
      code = e instanceof AiError ? e.code : 'unavailable';
    } finally {
      loading = false;
    }
  }

  function loadEntry(entry: HistoryEntry<Input>) {
    currentRole = entry.input.currentRole;
    targetRole = entry.input.targetRole;
    bulletsText = entry.input.bulletsText;
    tone = entry.input.tone;
    result = entry.output;
    code = '';
    hint = '';
  }

  function refreshHistory() {
    history = loadHistory<Input>('resume');
  }

  async function copyResult() {
    if (!result) return;
    await navigator.clipboard.writeText(result);
    copied = true;
    setTimeout(() => (copied = false), 1500);
  }
</script>

<section class="max-w-3xl mx-auto">
  <h1 class="text-3xl md:text-4xl font-bold tracking-tight mb-2 text-ink-100">
    {strings.resumeHeadline}
  </h1>
  <p class="text-ink-300 mb-6">{strings.resumeSub}</p>

  <div class="space-y-4">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <label class="block">
        <span class="text-xs font-mono uppercase tracking-widest text-ink-500 mb-1.5 block">
          {strings.resumeCurrentRole}
        </span>
        <input
          type="text"
          bind:value={currentRole}
          maxlength={MAX.role}
          class="input-glow w-full rounded-lg border border-ink-700 bg-ink-900/60 px-4 py-2.5 text-ink-100"
          placeholder="e.g. Senior Frontend Engineer"
        />
      </label>
      <label class="block">
        <span class="text-xs font-mono uppercase tracking-widest text-ink-500 mb-1.5 block">
          {strings.resumeTargetRole}
        </span>
        <input
          type="text"
          bind:value={targetRole}
          maxlength={MAX.role}
          class="input-glow w-full rounded-lg border border-ink-700 bg-ink-900/60 px-4 py-2.5 text-ink-100"
          placeholder="e.g. Engineering Manager"
        />
      </label>
    </div>

    <label class="block">
      <span class="text-xs font-mono uppercase tracking-widest text-ink-500 mb-1.5 block">
        {strings.resumeBullets}
      </span>
      <textarea
        bind:value={bulletsText}
        rows="6"
        class="input-glow w-full rounded-lg border border-ink-700 bg-ink-900/60 px-4 py-3 text-ink-100 font-mono text-sm leading-relaxed"
        placeholder={strings.resumeBulletsHint}
      ></textarea>
    </label>

    <div class="flex items-center gap-3">
      <span class="text-xs font-mono uppercase tracking-widest text-ink-500">
        {strings.resumeTone}
      </span>
      <div class="inline-flex rounded-full border border-ink-700 bg-ink-900/60 p-1">
        <button
          type="button"
          class="px-4 py-1.5 rounded-full text-xs transition-colors {tone === 'professional'
            ? 'bg-ion-500 text-ink-950 font-semibold'
            : 'text-ink-300'}"
          on:click={() => (tone = 'professional')}
        >
          {strings.toneProfessional}
        </button>
        <button
          type="button"
          class="px-4 py-1.5 rounded-full text-xs transition-colors {tone === 'casual'
            ? 'bg-ion-500 text-ink-950 font-semibold'
            : 'text-ink-300'}"
          on:click={() => (tone = 'casual')}
        >
          {strings.toneCasual}
        </button>
      </div>
    </div>

    <button
      type="button"
      class="btn-ion w-full md:w-auto px-8 py-3 rounded-lg"
      on:click={polish}
      disabled={loading}
    >
      {loading ? strings.polishing : strings.polish}
    </button>
    <p class="text-xs text-ink-500 leading-relaxed">{strings.privacy}</p>
  </div>

  <Notice {code} text={hint} {strings} />

  {#if result}
    <div class="mt-6 rounded-xl border border-ion-500/30 bg-ink-900/60 p-5 backdrop-blur-sm">
      <div class="flex items-center justify-between mb-3">
        <span class="text-xs font-mono uppercase tracking-widest text-ion-400">
          {strings.result}
        </span>
        <button
          type="button"
          class="text-xs text-ink-300 hover:text-ion-400 transition-colors"
          on:click={copyResult}
        >
          {copied ? strings.copied : strings.copy}
        </button>
      </div>
      <div class="prose-output">{@html html}</div>
    </div>
  {/if}

  <div class="mt-8">
    <HistoryPanel
      feature="resume"
      {lang}
      entries={history}
      onLoad={loadEntry}
      onChange={refreshHistory}
    />
  </div>
</section>
