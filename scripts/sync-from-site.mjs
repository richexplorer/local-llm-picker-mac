// Copy the estimator and dataset from the website repo so the app and
// https://www.shubhamnigam.com/tools/local-llm-picker stay identical.
//   node scripts/sync-from-site.mjs ../shubhamnigam-fe
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const site = resolve(process.argv[2] || '../shubhamnigam-fe');
const lib = readFileSync(`${site}/src/lib/llm-picker.js`, 'utf8');
const data = JSON.parse(readFileSync(`${site}/src/data/local-llms.json`, 'utf8'));
writeFileSync(new URL('../renderer/llm-picker.js', import.meta.url), `// Synced from shubhamnigam-fe/src/lib/llm-picker.js. Do not edit here.\n${lib}`);
writeFileSync(
  new URL('../renderer/data.js', import.meta.url),
  `// Synced from shubhamnigam-fe/src/data/local-llms.json (dataset version ${data.version}). Do not edit here.\nexport default ${JSON.stringify(data, null, 1)};\n`,
);
console.log(`Synced ${data.models.length} models, dataset version ${data.version}`);
