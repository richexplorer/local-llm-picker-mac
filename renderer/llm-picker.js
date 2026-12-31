// Synced from shubhamnigam-fe/src/lib/llm-picker.js. Do not edit here.
// Local LLM picker: memory estimates for small open models.
// Pure functions, no DOM: shared by /tools/local-llm-picker, the Mac app and tests.
// Units: GiB (1 GiB = 1,073,741,824 bytes), the way macOS and RAM sizes count memory.

export const GIB = 1024 ** 3;

export const QUANTS = {
  q4: { label: '4-bit (Q4_K_M)', bpwKey: 'q4' },
  q8: { label: '8-bit (Q8_0)', bpwKey: 'q8' },
  f16: { label: '16-bit (BF16/F16)', bpwKey: 'f16' },
};

/** Weight memory in bytes: the real GGUF file size when we have one, else params x bits-per-weight. */
export function weightBytes(model, quant, method) {
  const file = model.files?.[quant];
  if (file?.bytes) return { bytes: file.bytes, measured: true, file };
  const bpw = method.bitsPerWeight[QUANTS[quant].bpwKey];
  return { bytes: (model.paramsB * 1e9 * bpw) / 8, measured: false, file: null };
}

/** KV cache bytes at a given context length (16-bit cache), from the model's attention layout. */
export function kvBytes(model, contextTokens) {
  const ctx = Math.min(contextTokens, model.contextMax || contextTokens);
  const { fullBytesPerToken = 0, slidingBytesPerToken = 0, slidingWindow } = model.kv || {};
  const slidTokens = slidingWindow ? Math.min(ctx, slidingWindow) : 0;
  return fullBytesPerToken * ctx + slidingBytesPerToken * slidTokens;
}

/** Full estimate for one model. */
export function estimate(model, { quant = 'q4', contextTokens = 8192 }, method) {
  const w = weightBytes(model, quant, method);
  const kv = kvBytes(model, contextTokens);
  const overhead = (method.runtimeOverheadGiB ?? 1) * GIB;
  const total = w.bytes + kv + overhead;
  return {
    weightsGiB: w.bytes / GIB,
    kvGiB: kv / GIB,
    overheadGiB: overhead / GIB,
    totalGiB: total / GIB,
    measured: w.measured,
    file: w.file,
    contextUsed: Math.min(contextTokens, model.contextMax || contextTokens),
  };
}

/** Memory the model may use on this machine. */
export function budgetGiB({ device = 'mac', memoryGiB = 16, macGpuShare = 0.75 }) {
  if (device === 'mac') return memoryGiB * macGpuShare; // macOS caps GPU-wired memory below total RAM
  if (device === 'gpu') return memoryGiB; // dedicated VRAM; the 1 GiB runtime overhead is in the estimate
  return Math.max(0, memoryGiB - 4); // CPU only: leave ~4 GiB for the OS and apps
}

export function fitStatus(totalGiB, budget) {
  if (totalGiB <= budget * 0.85) return 'fits';
  if (totalGiB <= budget) return 'tight';
  return 'no';
}

/**
 * Rank models for a machine and use case. Models that fit come first, largest first
 * (more parameters usually, not always, means a more capable model), then tight fits, then the rest.
 */
export function pick(data, opts) {
  const { useCase = 'any' } = opts;
  const budget = budgetGiB(opts);
  const order = { fits: 0, tight: 1, no: 2 };
  return data.models
    .filter((m) => useCase === 'any' || m.useCases.includes(useCase))
    .map((m) => {
      const est = estimate(m, opts, data.method);
      return { model: m, est, status: fitStatus(est.totalGiB, budget), budget };
    })
    .sort((a, b) => order[a.status] - order[b.status] || (a.status === 'no' ? a.est.totalGiB - b.est.totalGiB : b.model.paramsB - a.model.paramsB));
}

export function fmtGiB(x) {
  return x >= 10 ? x.toFixed(0) : x.toFixed(1);
}
