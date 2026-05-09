# AvatarMuse

AvatarMuse is a premium AI avatar identity studio built with Next.js, TypeScript, Tailwind CSS, and the App Router. It lets a user upload source portraits, choose a visual universe, control identity strength, generate style-skill prompts, preview avatar results, and explore refinement or animation hooks.

Live demo: [https://avatarmuse.vercel.app](https://avatarmuse.vercel.app)

Deployment: [https://avatarmuse-ka2bcplnk-bristar666s-projects.vercel.app](https://avatarmuse-ka2bcplnk-bristar666s-projects.vercel.app)

## 1. Project Overview

AvatarMuse is a production-style demo site for personalized avatar generation. The app presents a dark editorial AI art gallery on the home page, a hands-on creation studio at `/create`, and a curated gallery page at `/gallery`.

The project includes:

- A polished premium homepage with real local artwork assets.
- An interactive Create studio with local photo previews.
- Six style directions: Anime Persona, 3D Cartoon Muse, Cyber Skin, Eastern Fantasy, Game Hero, and Soft Cartoon IP.
- A structured style skill system for prompt generation.
- Provider-ready image generation, refinement, and animation API routes.
- Local demo result mode for presentation while GPT Image 2 API access is pending verification.

## 2. Context, User, and Problem

AvatarMuse is designed for users who want to quickly turn one or more personal photos into stylized avatar identities for social profiles, creative portfolios, games, online personas, or demo storytelling.

The workflow being improved is the slow and inconsistent process of manually writing prompts, testing many visual styles, and trying to preserve facial identity across AI-generated images. This matters because identity-preserving avatar creation is useful but difficult for non-technical users. Without guidance, results often drift into generic characters, change gender presentation or face shape, lose background quality, or produce weak proportions.

AvatarMuse turns that workflow into a guided studio experience: upload a portrait, choose a visual universe, set identity strength, generate a skill prompt, and preview an avatar result.

## 3. Solution and Design

AvatarMuse is a Next.js web app with:

- Home page with premium product and gallery presentation.
- Create studio page with photo upload, style selection, identity strength control, skill prompt generation, avatar generation preview, demo result fallback, and animation/refinement hooks.
- Gallery page with visual examples.
- Style skill system in `src/lib/avatar-skills.ts`.
- GPT Image 2 / OpenAI provider path in `src/lib/openai-image.ts`.
- Local demo result mode in `src/lib/demo-results.ts`.
- Video animation route prepared separately in `src/lib/video.ts` and `src/app/api/generate-video/route.ts`.

Key design choices:

- English-first interface.
- Premium glassmorphism and Mac-key visual style.
- Style-specific avatar skills.
- Explicit identity preservation rules.
- Identity strength modes: Balanced, High, Maximum.
- Structured background, proportion, quality, and negative rules.
- Local demo mode because GPT Image 2 API organization verification is pending.
- Secrets handled through environment variables and never committed.

## 4. Evaluation and Results

Simple evaluation baseline:

| Approach | Description |
| --- | --- |
| Baseline A | Raw prompt-only generation without style skills. |
| Baseline B | Generic image generation without identity, proportion, or background rules. |
| AvatarMuse approach | Style skill + identity strength + structured background/proportion/negative rules. |

Evaluation criteria:

- Identity preservation.
- Style match.
- Background richness.
- Body proportion quality.
- Demo usability.
- User workflow clarity.

Test cases:

- Anime Persona.
- 3D Cartoon Muse.
- Cyber Skin.
- Eastern Fantasy.
- Game Hero.
- Soft Cartoon IP.

Results summary:

The skill-based prompts produced more consistent style direction, better background control, and clearer identity-preserving instructions than generic prompt-only generation. Because GPT Image 2 API access is pending organization verification, local ChatGPT-generated demo results are used to demonstrate the intended output quality in the live demo.

## 5. Artifact Snapshot

Live demo: [https://avatarmuse.vercel.app](https://avatarmuse.vercel.app)

Production deployment: [https://avatarmuse-ka2bcplnk-bristar666s-projects.vercel.app](https://avatarmuse-ka2bcplnk-bristar666s-projects.vercel.app)

Screenshots and visual assets:

- Home and gallery artwork assets live in `public/home-assets/`.
- Create page artwork assets live in `public/create-assets/`.
- Sample generated avatar outputs live in `public/demo-results/`.

Sample workflow:

1. Upload photo.
2. Choose style.
3. Set identity strength.
4. Generate.
5. Optionally refine or animate.

## 6. Setup and Usage

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open:

```bash
http://localhost:3000
```

Quality checks:

```bash
npm run lint
npm run build
```

Generate Create page demo artwork assets if needed:

```bash
npm run generate:create-assets
```

Use `-- --force` to overwrite existing generated Create assets:

```bash
npm run generate:create-assets -- --force
```

## 7. Environment Variables

Recommended production demo settings:

```bash
IMAGE_PROVIDER=openai
OPENAI_IMAGE_MODEL=gpt-image-2
DEMO_RESULT_MODE=local
IMAGE_REFINEMENT_PROVIDER=openai
VIDEO_PROVIDER=replicate
```

Optional secrets for real provider features:

```bash
OPENAI_API_KEY=
REPLICATE_API_TOKEN=
REPLICATE_VIDEO_MODE=
REPLICATE_VIDEO_MODEL=
```

Do not commit `.env.local`. Use `.env.example` as the safe template.

## 8. Demo Mode Explanation

When `DEMO_RESULT_MODE=local`, the app can show local manually generated ChatGPT image examples from `public/demo-results/` while GPT Image 2 API verification is pending.

Expected local demo result files:

- `public/demo-results/demo-anime-persona.png`
- `public/demo-results/demo-3d-cartoon-muse.png`
- `public/demo-results/demo-cyber-skin.png`
- `public/demo-results/demo-eastern-fantasy.png`
- `public/demo-results/demo-game-hero.png`
- `public/demo-results/demo-soft-cartoon-ip.png`

To create a new local demo result:

1. Open `/create`.
2. Select a style and identity strength.
3. Click `Copy Skill Prompt`.
4. Generate the image manually in ChatGPT Images.
5. Save the file into `public/demo-results/` with the matching filename.
6. Restart the dev server if needed.

Set `DEMO_RESULT_MODE=off` to use the standard mock fallback behavior instead.

## 9. Project Structure

```text
src/app/
  api/generate-image/route.ts      Image generation API route
  api/refine-image/route.ts        Optional image refinement API route
  api/generate-video/route.ts      Video animation API route
  create/page.tsx                  Create studio page
  gallery/page.tsx                 Gallery page
  page.tsx                         Homepage

src/components/
  CreateStudio.tsx                 Create page state and flow
  GenerationPreview.tsx            Production brief, identity strength, prompt copy, generate button
  ResultGrid.tsx                   Generated result cards, refine, animate, video preview
  StyleSelector.tsx                Visual universe selection
  UploadPanel.tsx                  Local source photo previews
  HomeEditorial.tsx                Homepage editorial/gallery presentation

src/lib/
  avatar-skills.ts                 Style skill prompt system
  openai-image.ts                  GPT Image 2/OpenAI image provider path
  demo-results.ts                  Local demo result mapping
  ai.ts                            Main provider router and fallback logic
  refine-image.ts                  Optional refinement provider logic
  video.ts                         Animation provider architecture
  prompts.ts                       Legacy prompt helpers and style prompt data
  mock-data.ts                     Style and gallery data

public/
  create-assets/                   Create page artwork assets
  demo-results/                    Local generated demo result images
  home-assets/                     Homepage artwork assets

scripts/
  generate-create-assets.mjs       OpenAI image asset generation helper
```

## 10. Limitations and Future Work

- GPT Image 2 API access is currently pending organization verification, so local demo images are used for presentation.
- Multi-image identity fusion is not implemented yet.
- Authentication and persistent user galleries are not included.
- No database is connected.
- Download buttons are presentation placeholders.
- Video animation provider support is scaffolded, with Replicate/Runway-style provider hooks ready for future integration.
- Future work could add user accounts, saved generations, production image storage, multi-photo identity modeling, real download/export flows, and provider polling for long-running video jobs.
