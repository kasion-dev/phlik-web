// The Android app is not on Google Play: the site must not offer or mention it.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const SRC = fileURLToPath(new URL('../src', import.meta.url));
const BANNED = /play\.google\.com|google play|android|mobile app|app móvil|手机|แอปมือถือ|installBanner/i;

test('src/ has no store links or mobile-app texts', () => {
  const hits = readdirSync(SRC, { recursive: true })
    .map((name) => join(SRC, name))
    .filter((path) => statSync(path).isFile())
    // Code comments may still refer to the Flutter app.
    .filter((path) => BANNED.test(readFileSync(path, 'utf8').replace(/^\s*\/\/.*$/gm, '')));
  assert.deepEqual(hits, []);
});
