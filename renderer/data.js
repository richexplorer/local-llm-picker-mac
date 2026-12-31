// Synced from shubhamnigam-fe/src/data/local-llms.json (dataset version 2026-12-30). Do not edit here.
export default {
 "version": "2026-12-30",
 "lastVerified": "2026-12-30",
 "method": {
  "bitsPerWeight": {
   "q4": 4.8944,
   "q5": 5.7036,
   "q6": 6.5633,
   "q8": 8.5008,
   "f16": 16.0005
  },
  "bitsPerWeightSource": "https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md",
  "kvSource": "Each model's config.json on Hugging Face (layers, KV heads, head size, sliding window, layer types)",
  "macGpuShareSource": "https://developer.apple.com/forums/thread/732035",
  "runtimeOverheadGiB": 1
 },
 "models": [
  {
   "id": "Qwen/Qwen3.5-0.8B",
   "name": "Qwen3.5-0.8B",
   "maker": "Qwen",
   "paramsB": 0.87,
   "activeParamsB": null,
   "contextMax": 262144,
   "license": "Apache 2.0",
   "useCases": [
    "chat",
    "vision",
    "reasoning"
   ],
   "note": "Card: intended for prototyping, fine-tuning and research at this size.",
   "kv": {
    "fullBytesPerToken": 12288,
    "slidingBytesPerToken": 0,
    "slidingWindow": null,
    "attentionLayers": 6,
    "slidingLayers": 0,
    "totalLayers": 24
   },
   "files": {
    "q4": {
     "bytes": 532517120,
     "file": "Q4_K_M",
     "source": "https://huggingface.co/unsloth/Qwen3.5-0.8B-GGUF"
    },
    "q8": {
     "bytes": 811843840,
     "file": "Q8_0",
     "source": "https://huggingface.co/unsloth/Qwen3.5-0.8B-GGUF"
    },
    "f16": {
     "bytes": 1516744736,
     "file": "BF16",
     "source": "https://huggingface.co/unsloth/Qwen3.5-0.8B-GGUF"
    }
   },
   "source": "https://huggingface.co/Qwen/Qwen3.5-0.8B",
   "released": "2026-02-28",
   "lastVerified": "2026-12-30"
  },
  {
   "id": "Qwen/Qwen3.5-2B",
   "name": "Qwen3.5-2B",
   "maker": "Qwen",
   "paramsB": 2.27,
   "activeParamsB": null,
   "contextMax": 262144,
   "license": "Apache 2.0",
   "useCases": [
    "chat",
    "vision",
    "reasoning"
   ],
   "note": "Card: intended for prototyping, fine-tuning and research at this size.",
   "kv": {
    "fullBytesPerToken": 12288,
    "slidingBytesPerToken": 0,
    "slidingWindow": null,
    "attentionLayers": 6,
    "slidingLayers": 0,
    "totalLayers": 24
   },
   "files": {
    "q4": {
     "bytes": 1280835840,
     "file": "Q4_K_M",
     "source": "https://huggingface.co/unsloth/Qwen3.5-2B-GGUF"
    },
    "q8": {
     "bytes": 2012012800,
     "file": "Q8_0",
     "source": "https://huggingface.co/unsloth/Qwen3.5-2B-GGUF"
    },
    "f16": {
     "bytes": 3775709216,
     "file": "BF16",
     "source": "https://huggingface.co/unsloth/Qwen3.5-2B-GGUF"
    }
   },
   "source": "https://huggingface.co/Qwen/Qwen3.5-2B",
   "released": "2026-02-28",
   "lastVerified": "2026-12-30"
  },
  {
   "id": "Qwen/Qwen3.5-4B",
   "name": "Qwen3.5-4B",
   "maker": "Qwen",
   "paramsB": 4.66,
   "activeParamsB": null,
   "contextMax": 262144,
   "license": "Apache 2.0",
   "useCases": [
    "chat",
    "vision",
    "reasoning",
    "agents"
   ],
   "note": "",
   "kv": {
    "fullBytesPerToken": 32768,
    "slidingBytesPerToken": 0,
    "slidingWindow": null,
    "attentionLayers": 8,
    "slidingLayers": 0,
    "totalLayers": 32
   },
   "files": {
    "q4": {
     "bytes": 2740937888,
     "file": "Q4_K_M",
     "source": "https://huggingface.co/unsloth/Qwen3.5-4B-GGUF"
    },
    "q8": {
     "bytes": 4482403488,
     "file": "Q8_0",
     "source": "https://huggingface.co/unsloth/Qwen3.5-4B-GGUF"
    },
    "f16": {
     "bytes": 8424393632,
     "file": "BF16",
     "source": "https://huggingface.co/unsloth/Qwen3.5-4B-GGUF"
    }
   },
   "source": "https://huggingface.co/Qwen/Qwen3.5-4B",
   "released": "2026-02-27",
   "lastVerified": "2026-12-30"
  },
  {
   "id": "Qwen/Qwen3.5-9B",
   "name": "Qwen3.5-9B",
   "maker": "Qwen",
   "paramsB": 9.65,
   "activeParamsB": null,
   "contextMax": 262144,
   "license": "Apache 2.0",
   "useCases": [
    "chat",
    "vision",
    "reasoning",
    "agents",
    "coding"
   ],
   "note": "",
   "kv": {
    "fullBytesPerToken": 32768,
    "slidingBytesPerToken": 0,
    "slidingWindow": null,
    "attentionLayers": 8,
    "slidingLayers": 0,
    "totalLayers": 32
   },
   "files": {
    "q4": {
     "bytes": 5680522464,
     "file": "Q4_K_M",
     "source": "https://huggingface.co/unsloth/Qwen3.5-9B-GGUF"
    },
    "q8": {
     "bytes": 9527502048,
     "file": "Q8_0",
     "source": "https://huggingface.co/unsloth/Qwen3.5-9B-GGUF"
    },
    "f16": {
     "bytes": 17920697312,
     "file": "BF16",
     "source": "https://huggingface.co/unsloth/Qwen3.5-9B-GGUF"
    }
   },
   "source": "https://huggingface.co/Qwen/Qwen3.5-9B",
   "released": "2026-02-27",
   "lastVerified": "2026-12-30"
  },
  {
   "id": "Qwen/Qwen3.5-27B",
   "name": "Qwen3.5-27B",
   "maker": "Qwen",
   "paramsB": 27.78,
   "activeParamsB": null,
   "contextMax": 262144,
   "license": "Apache 2.0",
   "useCases": [
    "chat",
    "vision",
    "reasoning",
    "agents",
    "coding"
   ],
   "note": "",
   "kv": {
    "fullBytesPerToken": 65536,
    "slidingBytesPerToken": 0,
    "slidingWindow": null,
    "attentionLayers": 16,
    "slidingLayers": 0,
    "totalLayers": 64
   },
   "files": {
    "q4": {
     "bytes": 16740812704,
     "file": "Q4_K_M",
     "source": "https://huggingface.co/unsloth/Qwen3.5-27B-GGUF"
    },
    "q8": {
     "bytes": 28595763104,
     "file": "Q8_0",
     "source": "https://huggingface.co/unsloth/Qwen3.5-27B-GGUF"
    },
    "f16": {
     "bytes": 53808281472,
     "file": "BF16",
     "source": "https://huggingface.co/unsloth/Qwen3.5-27B-GGUF"
    }
   },
   "source": "https://huggingface.co/Qwen/Qwen3.5-27B",
   "released": "2026-02-24",
   "lastVerified": "2026-12-30"
  },
  {
   "id": "Qwen/Qwen3.6-35B-A3B",
   "name": "Qwen3.6-35B-A3B",
   "maker": "Qwen",
   "paramsB": 35.95,
   "activeParamsB": 3,
   "contextMax": 262144,
   "license": "Apache 2.0",
   "useCases": [
    "chat",
    "vision",
    "reasoning",
    "agents",
    "coding"
   ],
   "note": "Mixture of experts: all 35B weights must fit in memory, but only ~3B are active per token, so it runs faster than a dense 35B.",
   "kv": {
    "fullBytesPerToken": 20480,
    "slidingBytesPerToken": 0,
    "slidingWindow": null,
    "attentionLayers": 10,
    "slidingLayers": 0,
    "totalLayers": 40
   },
   "files": {
    "q8": {
     "bytes": 36903140320,
     "file": "Q8_0",
     "source": "https://huggingface.co/unsloth/Qwen3.6-35B-A3B-GGUF"
    },
    "f16": {
     "bytes": 69376638176,
     "file": "BF16",
     "source": "https://huggingface.co/unsloth/Qwen3.6-35B-A3B-GGUF"
    },
    "q4": {
     "bytes": 22130000000,
     "file": "UD-Q4_K_M",
     "source": "https://huggingface.co/unsloth/Qwen3.6-35B-A3B-GGUF"
    }
   },
   "source": "https://huggingface.co/Qwen/Qwen3.6-35B-A3B",
   "released": "2026-04-15",
   "lastVerified": "2026-12-30"
  },
  {
   "id": "Qwen/Qwen3.8-27B",
   "name": "Qwen3.8-27B",
   "maker": "Qwen",
   "paramsB": 27.78,
   "activeParamsB": null,
   "contextMax": 262144,
   "license": "Apache 2.0",
   "useCases": [
    "chat",
    "vision",
    "reasoning",
    "agents",
    "coding"
   ],
   "note": "",
   "kv": {
    "fullBytesPerToken": 65536,
    "slidingBytesPerToken": 0,
    "slidingWindow": null,
    "attentionLayers": 16,
    "slidingLayers": 0,
    "totalLayers": 64
   },
   "files": {
    "q8": {
     "bytes": 29047086048,
     "file": "Q8_0",
     "source": "https://huggingface.co/unsloth/Qwen3.8-27B-GGUF"
    },
    "f16": {
     "bytes": 54657735616,
     "file": "BF16",
     "source": "https://huggingface.co/unsloth/Qwen3.8-27B-GGUF"
    },
    "q4": {
     "bytes": 16560000000,
     "file": "UD-Q4_K_M",
     "source": "https://huggingface.co/unsloth/Qwen3.8-27B-GGUF"
    }
   },
   "source": "https://huggingface.co/Qwen/Qwen3.8-27B",
   "released": "2026-08-05",
   "lastVerified": "2026-12-30"
  },
  {
   "id": "google/gemma-4-E2B-it",
   "name": "gemma-4-E2B",
   "maker": "google",
   "paramsB": 5.12,
   "activeParamsB": null,
   "contextMax": 131072,
   "license": "Apache 2.0",
   "useCases": [
    "chat",
    "vision",
    "audio",
    "reasoning"
   ],
   "note": "\"E\" = effective size. Total weights include per-layer embeddings, so the file is bigger than the 2B name suggests.",
   "kv": {
    "fullBytesPerToken": 6144,
    "slidingBytesPerToken": 12288,
    "slidingWindow": 512,
    "attentionLayers": 3,
    "slidingLayers": 12,
    "totalLayers": 35
   },
   "files": {
    "q4": {
     "bytes": 3106738272,
     "file": "Q4_K_M",
     "source": "https://huggingface.co/unsloth/gemma-4-E2B-it-GGUF"
    },
    "q8": {
     "bytes": 5048352864,
     "file": "Q8_0",
     "source": "https://huggingface.co/unsloth/gemma-4-E2B-it-GGUF"
    },
    "f16": {
     "bytes": 9311305568,
     "file": "BF16",
     "source": "https://huggingface.co/unsloth/gemma-4-E2B-it-GGUF"
    }
   },
   "source": "https://huggingface.co/google/gemma-4-E2B-it",
   "released": "2026-03-02",
   "lastVerified": "2026-12-30"
  },
  {
   "id": "google/gemma-4-E4B-it",
   "name": "gemma-4-E4B",
   "maker": "google",
   "paramsB": 8,
   "activeParamsB": null,
   "contextMax": 131072,
   "license": "Apache 2.0",
   "useCases": [
    "chat",
    "vision",
    "audio",
    "reasoning",
    "agents"
   ],
   "note": "\"E\" = effective size. Total weights include per-layer embeddings, so the file is bigger than the 4B name suggests.",
   "kv": {
    "fullBytesPerToken": 16384,
    "slidingBytesPerToken": 40960,
    "slidingWindow": 512,
    "attentionLayers": 4,
    "slidingLayers": 20,
    "totalLayers": 42
   },
   "files": {
    "q4": {
     "bytes": 4977171584,
     "file": "Q4_K_M",
     "source": "https://huggingface.co/unsloth/gemma-4-E4B-it-GGUF"
    },
    "q8": {
     "bytes": 8192953472,
     "file": "Q8_0",
     "source": "https://huggingface.co/unsloth/gemma-4-E4B-it-GGUF"
    },
    "f16": {
     "bytes": 15053097856,
     "file": "BF16",
     "source": "https://huggingface.co/unsloth/gemma-4-E4B-it-GGUF"
    }
   },
   "source": "https://huggingface.co/google/gemma-4-E4B-it",
   "released": "2026-03-02",
   "lastVerified": "2026-12-30"
  },
  {
   "id": "google/gemma-4-12B-it",
   "name": "gemma-4-12B",
   "maker": "google",
   "paramsB": 11.96,
   "activeParamsB": null,
   "contextMax": 262144,
   "license": "Apache 2.0",
   "useCases": [
    "chat",
    "vision",
    "audio",
    "reasoning",
    "agents",
    "coding"
   ],
   "note": "",
   "kv": {
    "fullBytesPerToken": 16384,
    "slidingBytesPerToken": 327680,
    "slidingWindow": 1024,
    "attentionLayers": 8,
    "slidingLayers": 40,
    "totalLayers": 48
   },
   "files": {
    "q4": {
     "bytes": 7121861440,
     "file": "Q4_K_M",
     "source": "https://huggingface.co/unsloth/gemma-4-12B-it-GGUF"
    },
    "q8": {
     "bytes": 12669647680,
     "file": "Q8_0",
     "source": "https://huggingface.co/unsloth/gemma-4-12B-it-GGUF"
    },
    "f16": {
     "bytes": 23832066656,
     "file": "BF16",
     "source": "https://huggingface.co/unsloth/gemma-4-12B-it-GGUF"
    }
   },
   "source": "https://huggingface.co/google/gemma-4-12B-it",
   "released": "2026-05-23",
   "lastVerified": "2026-12-30"
  },
  {
   "id": "google/gemma-4-26B-A4B-it",
   "name": "gemma-4-26B-A4B",
   "maker": "google",
   "paramsB": 25.81,
   "activeParamsB": 4,
   "contextMax": 262144,
   "license": "Apache 2.0",
   "useCases": [
    "chat",
    "vision",
    "reasoning",
    "agents",
    "coding"
   ],
   "note": "Mixture of experts: ~4B active per token.",
   "kv": {
    "fullBytesPerToken": 20480,
    "slidingBytesPerToken": 204800,
    "slidingWindow": 1024,
    "attentionLayers": 5,
    "slidingLayers": 25,
    "totalLayers": 30
   },
   "files": {
    "q8": {
     "bytes": 26859861728,
     "file": "Q8_0",
     "source": "https://huggingface.co/unsloth/gemma-4-26B-A4B-it-GGUF"
    },
    "f16": {
     "bytes": 50505137824,
     "file": "BF16",
     "source": "https://huggingface.co/unsloth/gemma-4-26B-A4B-it-GGUF"
    },
    "q4": {
     "bytes": 16950000000,
     "file": "UD-Q4_K_M",
     "source": "https://huggingface.co/unsloth/gemma-4-26B-A4B-it-GGUF"
    }
   },
   "source": "https://huggingface.co/google/gemma-4-26B-A4B-it",
   "released": "2026-03-11",
   "lastVerified": "2026-12-30"
  },
  {
   "id": "google/gemma-4-31B-it",
   "name": "gemma-4-31B",
   "maker": "google",
   "paramsB": 31.27,
   "activeParamsB": null,
   "contextMax": 262144,
   "license": "Apache 2.0",
   "useCases": [
    "chat",
    "vision",
    "reasoning",
    "agents",
    "coding"
   ],
   "note": "",
   "kv": {
    "fullBytesPerToken": 81920,
    "slidingBytesPerToken": 819200,
    "slidingWindow": 1024,
    "attentionLayers": 10,
    "slidingLayers": 50,
    "totalLayers": 60
   },
   "files": {
    "q4": {
     "bytes": 18323733440,
     "file": "Q4_K_M",
     "source": "https://huggingface.co/unsloth/gemma-4-31B-it-GGUF"
    },
    "q8": {
     "bytes": 32635677632,
     "file": "Q8_0",
     "source": "https://huggingface.co/unsloth/gemma-4-31B-it-GGUF"
    },
    "f16": {
     "bytes": 61413190528,
     "file": "BF16",
     "source": "https://huggingface.co/unsloth/gemma-4-31B-it-GGUF"
    }
   },
   "source": "https://huggingface.co/google/gemma-4-31B-it",
   "released": "2026-03-11",
   "lastVerified": "2026-12-30"
  },
  {
   "id": "openai/gpt-oss-20b",
   "name": "gpt-oss-20b",
   "maker": "openai",
   "paramsB": 20.91,
   "activeParamsB": 3.6,
   "contextMax": 131072,
   "license": "Apache 2.0",
   "useCases": [
    "chat",
    "reasoning",
    "agents",
    "coding"
   ],
   "note": "Ships natively in MXFP4 (≈4-bit) for the expert weights, so Q4 and Q8 files are almost the same size. Card: ~3.6B active parameters.",
   "kv": {
    "fullBytesPerToken": 24576,
    "slidingBytesPerToken": 24576,
    "slidingWindow": 128,
    "attentionLayers": 12,
    "slidingLayers": 12,
    "totalLayers": 24
   },
   "files": {
    "q4": {
     "bytes": 11624759488,
     "file": "Q4_K_M",
     "source": "https://huggingface.co/unsloth/gpt-oss-20b-GGUF"
    },
    "q8": {
     "bytes": 12109567168,
     "file": "Q8_0",
     "source": "https://huggingface.co/unsloth/gpt-oss-20b-GGUF"
    }
   },
   "source": "https://huggingface.co/openai/gpt-oss-20b",
   "released": "2025-08-04",
   "lastVerified": "2026-12-30"
  },
  {
   "id": "mistralai/Ministral-3-3B-Instruct-2512",
   "name": "Ministral 3 3B",
   "maker": "mistralai",
   "paramsB": 3.85,
   "activeParamsB": null,
   "contextMax": 262144,
   "license": "Apache 2.0",
   "useCases": [
    "chat",
    "vision",
    "agents"
   ],
   "note": "Card: designed for edge deployment.",
   "kv": {
    "fullBytesPerToken": 106496,
    "slidingBytesPerToken": 0,
    "slidingWindow": null,
    "attentionLayers": 26,
    "slidingLayers": 0,
    "totalLayers": 26
   },
   "files": {
    "q4": {
     "bytes": 2146497824,
     "file": "Q4_K_M",
     "source": "https://huggingface.co/unsloth/Ministral-3-3B-Instruct-2512-GGUF"
    },
    "q8": {
     "bytes": 3651679520,
     "file": "Q8_0",
     "source": "https://huggingface.co/unsloth/Ministral-3-3B-Instruct-2512-GGUF"
    },
    "f16": {
     "bytes": 6866220032,
     "file": "BF16",
     "source": "https://huggingface.co/unsloth/Ministral-3-3B-Instruct-2512-GGUF"
    }
   },
   "source": "https://huggingface.co/mistralai/Ministral-3-3B-Instruct-2512",
   "released": "2025-10-31",
   "lastVerified": "2026-12-30"
  },
  {
   "id": "mistralai/Ministral-3-8B-Instruct-2512",
   "name": "Ministral 3 8B",
   "maker": "mistralai",
   "paramsB": 8.92,
   "activeParamsB": null,
   "contextMax": 262144,
   "license": "Apache 2.0",
   "useCases": [
    "chat",
    "vision",
    "agents"
   ],
   "note": "",
   "kv": {
    "fullBytesPerToken": 139264,
    "slidingBytesPerToken": 0,
    "slidingWindow": null,
    "attentionLayers": 34,
    "slidingLayers": 0,
    "totalLayers": 34
   },
   "files": {
    "q4": {
     "bytes": 5198386720,
     "file": "Q4_K_M",
     "source": "https://huggingface.co/unsloth/Ministral-3-8B-Instruct-2512-GGUF"
    },
    "q8": {
     "bytes": 9028867616,
     "file": "Q8_0",
     "source": "https://huggingface.co/unsloth/Ministral-3-8B-Instruct-2512-GGUF"
    },
    "f16": {
     "bytes": 16987559168,
     "file": "BF16",
     "source": "https://huggingface.co/unsloth/Ministral-3-8B-Instruct-2512-GGUF"
    }
   },
   "source": "https://huggingface.co/mistralai/Ministral-3-8B-Instruct-2512",
   "released": "2025-10-31",
   "lastVerified": "2026-12-30"
  },
  {
   "id": "mistralai/Ministral-3-14B-Instruct-2512",
   "name": "Ministral 3 14B",
   "maker": "mistralai",
   "paramsB": 13.95,
   "activeParamsB": null,
   "contextMax": 262144,
   "license": "Apache 2.0",
   "useCases": [
    "chat",
    "vision",
    "agents"
   ],
   "note": "",
   "kv": {
    "fullBytesPerToken": 163840,
    "slidingBytesPerToken": 0,
    "slidingWindow": null,
    "attentionLayers": 40,
    "slidingLayers": 0,
    "totalLayers": 40
   },
   "files": {
    "q4": {
     "bytes": 8239067840,
     "file": "Q4_K_M",
     "source": "https://huggingface.co/unsloth/Ministral-3-14B-Instruct-2512-GGUF"
    },
    "q8": {
     "bytes": 14359311040,
     "file": "Q8_0",
     "source": "https://huggingface.co/unsloth/Ministral-3-14B-Instruct-2512-GGUF"
    },
    "f16": {
     "bytes": 27020865952,
     "file": "BF16",
     "source": "https://huggingface.co/unsloth/Ministral-3-14B-Instruct-2512-GGUF"
    }
   },
   "source": "https://huggingface.co/mistralai/Ministral-3-14B-Instruct-2512",
   "released": "2025-10-31",
   "lastVerified": "2026-12-30"
  },
  {
   "id": "mistralai/Devstral-Small-2-24B-Instruct-2512",
   "name": "Devstral Small 2 24B",
   "maker": "mistralai",
   "paramsB": 24.01,
   "activeParamsB": null,
   "contextMax": 393216,
   "license": "Apache 2.0",
   "useCases": [
    "coding",
    "agents",
    "vision"
   ],
   "note": "Card: agentic coding model for software-engineering agents.",
   "kv": {
    "fullBytesPerToken": 163840,
    "slidingBytesPerToken": 0,
    "slidingWindow": null,
    "attentionLayers": 40,
    "slidingLayers": 0,
    "totalLayers": 40
   },
   "files": {
    "q4": {
     "bytes": 14334446752,
     "file": "Q4_K_M",
     "source": "https://huggingface.co/unsloth/Devstral-Small-2-24B-Instruct-2512-GGUF"
    },
    "q8": {
     "bytes": 25055317152,
     "file": "Q8_0",
     "source": "https://huggingface.co/unsloth/Devstral-Small-2-24B-Instruct-2512-GGUF"
    },
    "f16": {
     "bytes": 47154056032,
     "file": "BF16",
     "source": "https://huggingface.co/unsloth/Devstral-Small-2-24B-Instruct-2512-GGUF"
    }
   },
   "source": "https://huggingface.co/mistralai/Devstral-Small-2-24B-Instruct-2512",
   "released": "2025-11-28",
   "lastVerified": "2026-12-30"
  },
  {
   "id": "ibm-granite/granite-4.2-3b",
   "name": "Granite 4.2 3B",
   "maker": "ibm-granite",
   "paramsB": 3.66,
   "activeParamsB": null,
   "contextMax": 131072,
   "license": "Apache 2.0",
   "useCases": [
    "chat",
    "reasoning",
    "agents"
   ],
   "note": "Card: reasoning model, 128K context.",
   "kv": {
    "fullBytesPerToken": 81920,
    "slidingBytesPerToken": 0,
    "slidingWindow": null,
    "attentionLayers": 40,
    "slidingLayers": 0,
    "totalLayers": 40
   },
   "files": {
    "q4": {
     "bytes": 2244011552,
     "file": "Q4_K_M",
     "source": "https://huggingface.co/ibm-granite/granite-4.2-3b-GGUF"
    },
    "q8": {
     "bytes": 3892651552,
     "file": "Q8_0",
     "source": "https://huggingface.co/ibm-granite/granite-4.2-3b-GGUF"
    },
    "f16": {
     "bytes": 7323461152,
     "file": "BF16",
     "source": "https://huggingface.co/ibm-granite/granite-4.2-3b-GGUF"
    }
   },
   "source": "https://huggingface.co/ibm-granite/granite-4.2-3b",
   "released": "2026-08-07",
   "lastVerified": "2026-12-30"
  },
  {
   "id": "ibm-granite/granite-4.2-8b",
   "name": "Granite 4.2 8B",
   "maker": "ibm-granite",
   "paramsB": 8.79,
   "activeParamsB": null,
   "contextMax": 131072,
   "license": "Apache 2.0",
   "useCases": [
    "chat",
    "reasoning",
    "agents",
    "coding"
   ],
   "note": "",
   "kv": {
    "fullBytesPerToken": 163840,
    "slidingBytesPerToken": 0,
    "slidingWindow": null,
    "attentionLayers": 40,
    "slidingLayers": 0,
    "totalLayers": 40
   },
   "files": {
    "q4": {
     "bytes": 5347917952,
     "file": "Q4_K_M",
     "source": "https://huggingface.co/ibm-granite/granite-4.2-8b-GGUF"
    },
    "q8": {
     "bytes": 9345613952,
     "file": "Q8_0",
     "source": "https://huggingface.co/ibm-granite/granite-4.2-8b-GGUF"
    },
    "f16": {
     "bytes": 17587421312,
     "file": "BF16",
     "source": "https://huggingface.co/ibm-granite/granite-4.2-8b-GGUF"
    }
   },
   "source": "https://huggingface.co/ibm-granite/granite-4.2-8b",
   "released": "2026-08-07",
   "lastVerified": "2026-12-30"
  },
  {
   "id": "allenai/Olmo-3-7B-Instruct",
   "name": "Olmo 3 7B Instruct",
   "maker": "allenai",
   "paramsB": 7.3,
   "activeParamsB": null,
   "contextMax": 65536,
   "license": "Apache 2.0",
   "useCases": [
    "chat"
   ],
   "note": "Fully open: training data, code and checkpoints released.",
   "kv": {
    "fullBytesPerToken": 131072,
    "slidingBytesPerToken": 393216,
    "slidingWindow": 4096,
    "attentionLayers": 8,
    "slidingLayers": 24,
    "totalLayers": 32
   },
   "files": {
    "q4": {
     "bytes": 4471602048,
     "file": "Q4_K_M",
     "source": "https://huggingface.co/unsloth/Olmo-3-7B-Instruct-GGUF"
    },
    "q8": {
     "bytes": 7759252672,
     "file": "Q8_0",
     "source": "https://huggingface.co/unsloth/Olmo-3-7B-Instruct-GGUF"
    },
    "f16": {
     "bytes": 14600642496,
     "file": "BF16",
     "source": "https://huggingface.co/unsloth/Olmo-3-7B-Instruct-GGUF"
    }
   },
   "source": "https://huggingface.co/allenai/Olmo-3-7B-Instruct",
   "released": "2025-11-19",
   "lastVerified": "2026-12-30"
  },
  {
   "id": "LiquidAI/LFM2.5-1.2B-Instruct",
   "name": "LFM2.5 1.2B Instruct",
   "maker": "LiquidAI",
   "paramsB": 1.17,
   "activeParamsB": null,
   "contextMax": 128000,
   "license": "LFM Open License v1.0",
   "useCases": [
    "chat",
    "agents"
   ],
   "note": "Hybrid conv/attention model for on-device use. Not Apache: LFM Open License.",
   "kv": {
    "fullBytesPerToken": 12288,
    "slidingBytesPerToken": 0,
    "slidingWindow": null,
    "attentionLayers": 6,
    "slidingLayers": 0,
    "totalLayers": 16
   },
   "files": {
    "q4": {
     "bytes": 730895584,
     "file": "Q4_K_M",
     "source": "https://huggingface.co/unsloth/LFM2.5-1.2B-Instruct-GGUF"
    },
    "q8": {
     "bytes": 1246254304,
     "file": "Q8_0",
     "source": "https://huggingface.co/unsloth/LFM2.5-1.2B-Instruct-GGUF"
    },
    "f16": {
     "bytes": 2343326944,
     "file": "BF16",
     "source": "https://huggingface.co/unsloth/LFM2.5-1.2B-Instruct-GGUF"
    }
   },
   "source": "https://huggingface.co/LiquidAI/LFM2.5-1.2B-Instruct",
   "released": "2026-01-06",
   "lastVerified": "2026-12-30"
  },
  {
   "id": "LiquidAI/LFM3-1.7B",
   "name": "LFM3 1.7B",
   "maker": "LiquidAI",
   "paramsB": 1.73,
   "activeParamsB": null,
   "contextMax": 262144,
   "license": "LFM Open License v1.0",
   "useCases": [
    "chat",
    "agents"
   ],
   "note": "Card: text model for local agents; about 1 GB at 4-bit. Not Apache: LFM Open License.",
   "kv": {
    "fullBytesPerToken": 12288,
    "slidingBytesPerToken": 10240,
    "slidingWindow": 256,
    "attentionLayers": 6,
    "slidingLayers": 5,
    "totalLayers": 24
   },
   "files": {
    "q4": {
     "bytes": 1099627776,
     "file": "Q4_K_M",
     "source": "https://huggingface.co/ggml-org/LFM3-1.7B-GGUF"
    },
    "q8": {
     "bytes": 1846238464,
     "file": "Q8_0",
     "source": "https://huggingface.co/ggml-org/LFM3-1.7B-GGUF"
    },
    "f16": {
     "bytes": 3466626304,
     "file": "BF16",
     "source": "https://huggingface.co/ggml-org/LFM3-1.7B-GGUF"
    }
   },
   "source": "https://huggingface.co/LiquidAI/LFM3-1.7B",
   "released": "2026-10-23",
   "lastVerified": "2026-12-30"
  },
  {
   "id": "nvidia/NVIDIA-Nemotron-3-Nano-30B-A3B-BF16",
   "name": "Nemotron 3 Nano 30B-A3B",
   "maker": "nvidia",
   "paramsB": 31.58,
   "activeParamsB": 3,
   "contextMax": 262144,
   "license": "NVIDIA Nemotron Open Model License",
   "useCases": [
    "chat",
    "reasoning",
    "agents",
    "coding"
   ],
   "note": "Hybrid Mamba/attention mixture of experts (~3B active). NVIDIA Open Model License.",
   "kv": {
    "fullBytesPerToken": 6144,
    "slidingBytesPerToken": 0,
    "slidingWindow": null,
    "attentionLayers": 6,
    "slidingLayers": 0,
    "totalLayers": 52
   },
   "files": {
    "q4": {
     "bytes": 22421827488,
     "file": "Q4_K_M",
     "source": "https://huggingface.co/ggml-org/NVIDIA-Nemotron-3-Nano-30B-A3B-GGUF"
    },
    "q8": {
     "bytes": 33585500064,
     "file": "Q8_0",
     "source": "https://huggingface.co/ggml-org/NVIDIA-Nemotron-3-Nano-30B-A3B-GGUF"
    },
    "f16": {
     "bytes": 63181509024,
     "file": "BF16",
     "source": "https://huggingface.co/ggml-org/NVIDIA-Nemotron-3-Nano-30B-A3B-GGUF"
    }
   },
   "source": "https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Nano-30B-A3B-BF16",
   "released": "2025-12-04",
   "lastVerified": "2026-12-30"
  },
  {
   "id": "SimeronAI/Marlin-4B",
   "name": "Marlin-4B",
   "maker": "SimeronAI",
   "paramsB": 4.21,
   "activeParamsB": null,
   "contextMax": 262144,
   "license": "Apache 2.0",
   "useCases": [
    "chat",
    "reasoning"
   ],
   "note": "Fine-tune of Qwen3.5-4B released 2026-12-29; benchmark claims are the authors' own (see the article on this site).",
   "kv": {
    "fullBytesPerToken": 32768,
    "slidingBytesPerToken": 0,
    "slidingWindow": null,
    "attentionLayers": 8,
    "slidingLayers": 0,
    "totalLayers": 32
   },
   "files": {
    "q4": {
     "bytes": 2740000000,
     "file": "Q4_K_M",
     "source": "https://huggingface.co/SimeronAI/Marlin-4B"
    }
   },
   "source": "https://huggingface.co/SimeronAI/Marlin-4B",
   "released": "2026-12-29",
   "lastVerified": "2026-12-30"
  },
  {
   "id": "HuggingFaceTB/SmolLM3-3B",
   "name": "SmolLM3 3B",
   "maker": "HuggingFaceTB",
   "paramsB": 3.08,
   "activeParamsB": null,
   "contextMax": 65536,
   "license": "Apache 2.0",
   "useCases": [
    "chat",
    "reasoning",
    "agents"
   ],
   "note": "Fully open 3B with dual-mode (think / no-think) reasoning.",
   "kv": {
    "fullBytesPerToken": 73728,
    "slidingBytesPerToken": 0,
    "slidingWindow": null,
    "attentionLayers": 36,
    "slidingLayers": 0,
    "totalLayers": 36
   },
   "files": {
    "q4": {
     "bytes": 1915306528,
     "file": "Q4_K_M",
     "source": "https://huggingface.co/unsloth/SmolLM3-3B-GGUF"
    },
    "q8": {
     "bytes": 3275575840,
     "file": "Q8_0",
     "source": "https://huggingface.co/unsloth/SmolLM3-3B-GGUF"
    },
    "f16": {
     "bytes": 6158340416,
     "file": "BF16",
     "source": "https://huggingface.co/unsloth/SmolLM3-3B-GGUF"
    }
   },
   "source": "https://huggingface.co/HuggingFaceTB/SmolLM3-3B",
   "released": "2025-07-08",
   "lastVerified": "2026-12-30"
  }
 ]
};
