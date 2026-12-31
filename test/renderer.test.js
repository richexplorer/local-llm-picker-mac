// Verifies, with plain Node (no Electron binary needed), that the renderer
// loads the dataset and produces results.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import data from '../renderer/data.js';
import { estimate, pick, budgetGiB } from '../renderer/llm-picker.js';
import { renderResults, MEMORY_OPTIONS } from '../renderer/app.js';

test('dataset loads and every entry is sourced and dated', () => {
  assert.ok(data.models.length >= 20);
  for (const m of data.models) {
    assert.match(m.source, /^https:\/\/huggingface\.co\//, m.id);
    assert.match(m.lastVerified, /^\d{4}-\d{2}-\d{2}$/, m.id);
    for (const f of Object.values(m.files)) assert.match(f.source, /^https:\/\//, m.id);
    assert.ok(m.paramsB > 0 && m.contextMax > 0 && m.useCases.length > 0, m.id);
  }
  assert.match(data.method.bitsPerWeightSource, /^https:\/\//);
});

test('estimates add up: weights + cache + runtime', () => {
  const m = data.models.find((x) => x.id === 'Qwen/Qwen3.5-9B');
  const e = estimate(m, { quant: 'q4', contextTokens: 8192 }, data.method);
  assert.ok(Math.abs(e.totalGiB - (e.weightsGiB + e.kvGiB + e.overheadGiB)) < 1e-9);
  assert.equal(e.measured, true);
  assert.ok(e.weightsGiB > 5 && e.weightsGiB < 5.6); // 5.68 GB file = 5.29 GiB
  const longer = estimate(m, { quant: 'q4', contextTokens: 32768 }, data.method);
  assert.ok(longer.kvGiB > e.kvGiB);
});

test('budget rules', () => {
  assert.equal(budgetGiB({ device: 'mac', memoryGiB: 16, macGpuShare: 0.75 }), 12);
  assert.equal(budgetGiB({ device: 'gpu', memoryGiB: 24 }), 24);
  assert.equal(budgetGiB({ device: 'cpu', memoryGiB: 16 }), 12);
});

test('pick: fits first, filtered by use case', () => {
  const rows = pick(data, { device: 'mac', memoryGiB: 16, macGpuShare: 0.75, useCase: 'coding', contextTokens: 8192, quant: 'q4' });
  assert.ok(rows.every((r) => r.model.useCases.includes('coding')));
  const firstNo = rows.findIndex((r) => r.status === 'no');
  assert.ok(firstNo === -1 || rows.slice(firstNo).every((r) => r.status === 'no'));
});

test('renderer produces cards from the dataset', () => {
  const r = renderResults(data, { device: 'mac', memoryGiB: 16, macGpuShare: 0.75, useCase: 'any', contextTokens: 8192, quant: 'q4' });
  assert.match(r.summary, /models fit in about 12 GB/);
  assert.ok(r.count > 5);
  assert.match(r.html, /class="card fits"/);
  assert.match(r.html, /huggingface\.co/);
  const none = renderResults(data, { device: 'mac', memoryGiB: 4, macGpuShare: 0.5, useCase: 'coding', contextTokens: 131072, quant: 'f16' });
  assert.equal(none.count, 0);
  assert.match(none.summary, /^None of/);
  assert.ok(MEMORY_OPTIONS.includes(16));
});

test('page wiring references the renderer files and a strict CSP', () => {
  const html = readFileSync(new URL('../renderer/index.html', import.meta.url), 'utf8');
  assert.match(html, /<script type="module" src="app.js">/);
  assert.match(html, /Content-Security-Policy" content="default-src 'none'; script-src 'self'/);
  assert.match(html, /https:\/\/www\.shubhamnigam\.com\/tools\/local-llm-picker/);
});
