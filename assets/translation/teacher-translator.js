import { TranslatorBacking, LatencyOptimisedTranslator } from "./bergamot/translator.js";

const modelRoot = new URL("./models/", import.meta.url);
const additionalModels = {
  ar: "ae659d7045fc2e5d6ba50583586a5d94ee4358d92c019847e37b57a0e627faa8",
  az: "9c87aa09ff4f81c320993fe412624ca3584fe9ccf5371247d64f1117dffcf168",
  fa: "456ad3952bcc59d208c76baba4dcef340ee4239416bd760d6fec27f9a16228f8",
  zh: "4e5accc141373565ddc8fa1565bceaa8d0c3482a82cab8131c719ebcc6c2157c"
};

class TeacherModelBacking extends TranslatorBacking {
  async loadModelRegistery() {
    const models = await super.loadModelRegistery();
    return [
      ...models,
      ...Object.entries(additionalModels).map(([to, modelHash]) => {
        const key = `en${to}`;
        const file = (name) => ({ name: new URL(`${to}/${name}.gz`, modelRoot).href });
        return {
          from: "en", to,
          files: {
            model: { ...file(`model.${key}.intgemm.alphas.bin`), expectedSha256Hash: modelHash },
            lex: file(`lex.50.50.${key}.s2t.bin`),
            ...(to === "zh"
              ? { srcvocab: file(`srcvocab.${key}.spm`), trgvocab: file(`trgvocab.${key}.spm`) }
              : { vocab: file(`vocab.${key}.spm`) })
          }
        };
      })
    ];
  }

  async fetch(url, checksum, options) {
    if (!url.endsWith(".gz")) return super.fetch(url, checksum, options);
    const compressed = await super.fetch(url, undefined, options);
    const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream("gzip"));
    const bytes = await new Response(stream).arrayBuffer();
    if (checksum) {
      const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
      const actual = Array.from(digest, (byte) => byte.toString(16).padStart(2, "0")).join("");
      if (actual !== checksum) throw new Error("Invalid translation model checksum.");
    }
    return bytes;
  }
}

export function createTeacherTranslator() {
  const options = { downloadTimeout: 45000 };
  let engine;
  let activeLanguage;
  let pending = Promise.resolve();

  async function releaseEngine() {
    const previous = engine;
    engine = null;
    if (previous) await previous.delete().catch(() => {});
  }

  return {
    translate(request, { signal } = {}) {
      const task = pending.then(async () => {
        signal?.throwIfAborted();
        if (activeLanguage !== request.to) await releaseEngine();
        signal?.throwIfAborted();
        // Keep only one pair in WASM memory when the teacher switches languages.
        if (!engine) engine = new LatencyOptimisedTranslator(options, new TeacherModelBacking(options));
        activeLanguage = request.to;
        try {
          await engine.worker;
          signal?.throwIfAborted();
          return await engine.translate(request);
        } catch (error) {
          await releaseEngine();
          throw error;
        }
      });
      pending = task.catch(() => {});
      return task;
    },
    async delete() {
      await pending;
      await releaseEngine();
    }
  };
}
