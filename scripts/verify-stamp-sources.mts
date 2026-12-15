/**
 * Confirms that every file a stamp cites still exists in its public
 * repository. Exits 1 naming any that do not. Needs the GitHub CLI.
 */
import { execFileSync } from 'node:child_process';
import { stamps } from '../lib/stamps.ts';

const sources = [...new Map(stamps.map((s) => [`${s.source.repo}/${s.source.path}`, s.source])).values()];
const missing: string[] = [];

for (const { repo, path } of sources) {
  try {
    execFileSync('gh', ['api', `repos/${repo}/contents/${path}`, '--silent'], { stdio: 'ignore' });
  } catch {
    missing.push(`${repo}: ${path}`);
  }
}

if (missing.length > 0) {
  console.error(`Stamp sources not found:\n  ${missing.join('\n  ')}`);
  process.exit(1);
}
console.log(`All ${sources.length} stamp sources found.`);
