// Writes the Guide page from the repository's README.md, so the two can't drift apart.
import { readFileSync, writeFileSync } from 'node:fs';

const repo = 'https://github.com/two4suited/Sheridan.Aspire.Platform';
const readme = readFileSync(new URL('../../README.md', import.meta.url), 'utf8').replace(/\r\n/g, '\n');

const body = readme
  .replace(/^# .*\n/, '')
  // The site doesn't link to itself.
  .replace(/\n\[Documentation site\]\(.*\n/, '')
  // "Issues" is about working on this repository, not about using it.
  .replace(/\n## Issues\n[\s\S]*?(?=\n## |$)/, '')
  // Links to files in the repository go to GitHub.
  .replace(/\]\((?!https?:|#|mailto:)([^)]+)\)/g, `](${repo}/blob/main/$1)`);

writeFileSync(
  new URL('../src/content/docs/guide.md', import.meta.url),
  `---
title: Guide
description: Use the Sheridan config source with the Aspire CLI.
editUrl: ${repo}/edit/main/README.md
---
${body.trimEnd()}
`,
);
