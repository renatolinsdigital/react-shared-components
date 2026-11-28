// @vitest-environment node
import { fileURLToPath } from 'node:url';
import { build } from 'vite';
import { describe, expect, it } from 'vitest';

interface BuiltChunk {
  type: string;
  fileName: string;
  source?: string | Uint8Array;
}

function cssOf(result: unknown): string {
  const outputs = (Array.isArray(result) ? result : [result]) as { output: BuiltChunk[] }[];
  return outputs
    .flatMap((bundle) => bundle.output)
    .filter((chunk) => chunk.type === 'asset' && chunk.fileName.endsWith('.css'))
    .map((asset) => String(asset.source))
    .join('\n');
}

// The demo reaches the library through src/bundleEntry.ts, which re-exports the API and imports
// the colour tokens. While package.json's `sideEffects` called that file pure, a production build
// bound the re-exports straight to index.ts and skipped the token import: the deployed demo had
// no colours in either theme, though `npm run dev` looked right.
describe('the demo build', () => {
  it('carries the colour tokens of both themes', async () => {
    const result = await build({
      configFile: fileURLToPath(new URL('../../vite.config.ts', import.meta.url)),
      mode: 'demo',
      logLevel: 'silent',
      build: { write: false },
    });

    const css = cssOf(result);
    expect(css).toContain(':root');
    expect(css).toContain('[data-theme=light]');
  }, 60_000);
});
