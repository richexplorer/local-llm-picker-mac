import data from './data.js';
import { pick, fmtGiB } from './llm-picker.js';

export const MEMORY_OPTIONS = [4, 6, 8, 10, 12, 16, 18, 20, 24, 32, 36, 48, 64, 96, 128, 192, 256];
const USE = { chat: 'Chat', coding: 'Coding', reasoning: 'Reasoning', vision: 'Images', audio: 'Audio', agents: 'Tools / agents' };
const STATUS = { fits: 'Fits', tight: 'Tight', no: "Doesn't fit" };
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/** Pure: options in, { summary, html } out. Used by the UI and by the tests. */
export function renderResults(dataset, opts, showNo = false) {
  const rows = pick(dataset, opts);
  const ok = rows.filter((r) => r.status !== 'no');
  const budget = rows[0]?.budget ?? 0;
  const summary = ok.length
    ? `${ok.length} of ${rows.length} models fit in about ${fmtGiB(budget)} GB usable memory. Largest first.`
    : `None of the ${rows.length} models fit in about ${fmtGiB(budget)} GB. Try a shorter context, a lower-bit quantization or another use case.`;
  const html = (showNo ? rows : ok).map(({ model: m, est: e, status }) => `
    <li class="card ${status}">
      <div class="top"><h3><a href="${esc(m.source)}" target="_blank">${esc(m.name)}</a></h3><span class="pill ${status}">${STATUS[status]}</span></div>
      <p class="mem"><strong>≈ ${fmtGiB(e.totalGiB)} GB</strong> weights ${fmtGiB(e.weightsGiB)} + cache ${fmtGiB(e.kvGiB)} + runtime ${fmtGiB(e.overheadGiB)}</p>
      <p class="meta">${m.paramsB}B params${m.activeParamsB ? ` (${m.activeParamsB}B active)` : ''} · ${esc(m.maker)} · ${esc(m.license)} · up to ${Math.round(m.contextMax / 1024)}K context</p>
      <p class="uses">${m.useCases.map((u) => `<span>${USE[u]}</span>`).join('')}</p>
      ${m.note ? `<p class="note">${esc(m.note)}</p>` : ''}
      <p class="src">${e.measured ? `Size of the <a href="${esc(e.file.source)}" target="_blank">${esc(e.file.file)} GGUF file</a>` : 'Estimated from parameters × bits per weight'} · verified ${esc(m.lastVerified)}</p>
    </li>`).join('');
  return { summary, html, count: (showNo ? rows : ok).length };
}

function wire() {
  const form = document.getElementById('picker');
  const mem = form.querySelector('[name="memory"]');
  mem.innerHTML = MEMORY_OPTIONS.map((g) => `<option value="${g}"${g === 16 ? ' selected' : ''}>${g} GB</option>`).join('');
  document.getElementById('verified').textContent = `data verified ${data.lastVerified}`;
  const update = () => {
    const f = new FormData(form);
    const device = f.get('device');
    document.getElementById('share-out').textContent = `${f.get('share')}%`;
    document.getElementById('share-field').hidden = device !== 'mac';
    document.getElementById('mem-label').textContent = device === 'mac' ? 'Unified memory (RAM)' : device === 'gpu' ? 'GPU memory (VRAM)' : 'System RAM';
    const r = renderResults(data, {
      device, memoryGiB: Number(f.get('memory')), macGpuShare: Number(f.get('share')) / 100,
      useCase: f.get('useCase'), contextTokens: Number(f.get('context')), quant: f.get('quant'),
    }, document.getElementById('show-no').checked);
    document.getElementById('summary').textContent = r.summary;
    document.getElementById('cards').innerHTML = r.html;
  };
  form.addEventListener('input', update);
  document.getElementById('show-no').addEventListener('change', update);
  update();
}

if (typeof document !== 'undefined' && document.getElementById('picker')) wire();
