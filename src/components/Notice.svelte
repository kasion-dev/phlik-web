<script lang="ts">
  import { errorText, isLimit } from '../lib/results';
  import type { Strings } from '../lib/i18n';

  /// Error code of the gateway, or a finished sentence in `text`.
  export let code = '';
  export let text = '';
  export let strings: Strings;
</script>

{#if code || text}
  <div
    role="status"
    class="mt-6 rounded-lg border px-4 py-3 text-sm {isLimit(code)
      ? 'border-gold-500/30 bg-gold-500/10 text-gold-300'
      : 'border-red-900/50 bg-red-900/20 text-red-300'}"
  >
    {text || errorText(code, strings)}
  </div>
{/if}
