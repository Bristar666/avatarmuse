import { existsSync } from "node:fs";
import { join } from "node:path";

const localDemoResults: Record<string, string> = {
  "Anime Persona": "/demo-results/demo-anime-persona.png",
  "3D Cartoon Muse": "/demo-results/demo-3d-cartoon-muse.png",
  "Cyber Skin": "/demo-results/demo-cyber-skin.png",
  "Eastern Fantasy": "/demo-results/demo-eastern-fantasy.png",
  "Game Hero": "/demo-results/demo-game-hero.png",
  "Soft Cartoon IP": "/demo-results/demo-soft-cartoon-ip.png",
};

export function getLocalDemoResult(styleName: string) {
  const demoResult = localDemoResults[styleName];

  if (!demoResult) {
    return null;
  }

  const demoResultPath = join(process.cwd(), "public", demoResult);

  return existsSync(demoResultPath) ? demoResult : null;
}
