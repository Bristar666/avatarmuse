import { Buffer } from "node:buffer";
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const rootDir = process.cwd();
const outputDir = path.join(rootDir, "public", "create-assets");
const force = process.argv.includes("--force");

const assets = [
  {
    fileName: "create-anime-preview.png",
    prompt:
      "Premium anime avatar portrait, young male character in a purple neon creative studio, cinematic lighting, futuristic screens, polished editorial composition, high-end AI avatar product visual, no text, 4:5.",
  },
  {
    fileName: "create-cyber-preview.png",
    prompt:
      "Cyberpunk male avatar portrait wearing sleek futuristic glasses, teal city lights, neon green rim light, rainy midnight atmosphere, premium character concept art, cinematic lighting, no text, 4:5.",
  },
  {
    fileName: "create-3d-preview.png",
    prompt:
      "Cute premium 3D cartoon avatar boy holding a small plush companion, warm studio lighting, soft rounded features, collectible toy-like render, high-end product visual, no text, 4:5.",
  },
  {
    fileName: "style-anime-persona.png",
    prompt:
      "Anime-inspired male avatar character portrait, refined clean linework, cinematic lighting, stylish outfit, youthful confident expression, premium anime illustration, no text, 4:5.",
  },
  {
    fileName: "style-3d-cartoon-muse.png",
    prompt:
      "Premium 3D cartoon muse character, soft rounded young male avatar, glossy toy-like material, warm collectible studio lighting, charming expression, no text, 4:5.",
  },
  {
    fileName: "style-cyber-skin.png",
    prompt:
      "High-end cyberpunk avatar portrait, male character with sleek visor, chrome details, teal and violet neon city background, cinematic rain, premium AI character concept art, no text, 4:5.",
  },
  {
    fileName: "style-eastern-fantasy.png",
    prompt:
      "Eastern fantasy male avatar wearing elegant silk robes, floating mountains and clouds behind him, moonlit cinematic fantasy lighting, graceful heroic pose, premium character concept art, no text, 4:5.",
  },
  {
    fileName: "style-game-hero.png",
    prompt:
      "Heroic game character avatar, young male warrior in detailed fantasy armor, warm battlefield glow, cinematic dramatic lighting, strong stance, premium AAA character concept art, no text, 4:5.",
  },
  {
    fileName: "style-soft-cartoon-ip.png",
    prompt:
      "Soft mascot-style cartoon avatar, cute rounded male character with friendly expression, warm personal brand mascot style, soft studio lighting, premium IP character design, no text, 4:5.",
  },
  {
    fileName: "source-portrait-placeholder.png",
    prompt:
      "Minimal premium portrait placeholder for AI avatar upload, abstract human bust silhouette inside a glass photo frame, dark cinematic studio background, subtle teal and violet glow, elegant product UI asset, no text, 4:5.",
  },
];

async function loadLocalEnv() {
  const envPath = path.join(rootDir, ".env.local");

  if (!existsSync(envPath)) {
    return;
  }

  const contents = await readFile(envPath, "utf8");

  for (const line of contents.split(/\r?\n/)) {
    const trimmed = line.trim();

    if (!trimmed || trimmed.startsWith("#")) {
      continue;
    }

    const separatorIndex = trimmed.indexOf("=");

    if (separatorIndex === -1) {
      continue;
    }

    const key = trimmed.slice(0, separatorIndex).trim();
    const rawValue = trimmed.slice(separatorIndex + 1).trim();
    const value = rawValue.replace(/^['"]|['"]$/g, "");

    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

function getImagePayload(json) {
  const first = json?.data?.[0];

  if (first?.b64_json) {
    return {
      type: "base64",
      value: first.b64_json,
    };
  }

  if (first?.url) {
    return {
      type: "url",
      value: first.url,
    };
  }

  const outputItem = json?.output?.find?.((item) => item?.type === "image");
  const imageUrl = outputItem?.url || outputItem?.image_url;
  const imageBase64 = outputItem?.b64_json || outputItem?.base64;

  if (imageBase64) {
    return {
      type: "base64",
      value: imageBase64,
    };
  }

  if (imageUrl) {
    return {
      type: "url",
      value: imageUrl,
    };
  }

  return null;
}

async function downloadImage(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Could not download generated image (${response.status}).`);
  }

  return Buffer.from(await response.arrayBuffer());
}

async function generateImage({ apiKey, model, prompt }) {
  const response = await fetch("https://api.openai.com/v1/images/generations", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      prompt,
      size: "1024x1536",
      n: 1,
    }),
  });

  const text = await response.text();
  const json = text ? JSON.parse(text) : {};

  if (!response.ok) {
    const message =
      json?.error?.message ||
      `OpenAI image generation failed with status ${response.status}.`;
    throw new Error(message);
  }

  const payload = getImagePayload(json);

  if (!payload) {
    throw new Error("OpenAI returned an unsupported image response shape.");
  }

  if (payload.type === "base64") {
    return Buffer.from(payload.value, "base64");
  }

  return downloadImage(payload.value);
}

async function main() {
  await loadLocalEnv();
  await mkdir(outputDir, { recursive: true });

  const apiKey = process.env.OPENAI_API_KEY;
  const model = process.env.OPENAI_IMAGE_MODEL || "gpt-image-2";

  if (!apiKey) {
    console.log(
      "OPENAI_API_KEY is missing. Add it to .env.local to generate Create page assets.",
    );
    console.log("No files were generated.");
    return;
  }

  console.log(`Generating Create page assets with ${model}.`);
  console.log(`Output folder: ${path.relative(rootDir, outputDir)}`);
  console.log(force ? "Force mode: existing files will be overwritten." : "Existing files will be skipped.");

  for (const asset of assets) {
    const outputPath = path.join(outputDir, asset.fileName);

    if (!force && existsSync(outputPath)) {
      console.log(`Skipping ${asset.fileName} because it already exists.`);
      continue;
    }

    console.log(`Generating ${asset.fileName}...`);
    const imageBuffer = await generateImage({
      apiKey,
      model,
      prompt: asset.prompt,
    });

    await writeFile(outputPath, imageBuffer);
    console.log(`Saved ${path.relative(rootDir, outputPath)}.`);
  }

  console.log("Create page asset generation complete.");
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
