# Infinite Landing Pages

**Procedural engine**

![Infinite Landing Pages](preview.webp)

A deterministic procedural landing page engine: every seed builds a different brand with its own 3D world as the hero, then a full scrolling page (features, product, numbers, customers, pricing) with its own fonts, colours and layout. The world turns and drifts as you scroll. Try the Random button.

## Built with

Three.js, GSAP, Vite, React, TypeScript, Express, postprocessing

## Run locally

```bash
npm install
npm run dev
npm run build   # production build
```

The server needs a `.env` with `MONGODB_URI`, `APP_AWS_REGION`, `APP_AWS_ACCESS_KEY_ID`, `APP_AWS_SECRET_ACCESS_KEY`, `APP_AWS_S3_BUCKET` and `BEDROCK_MODEL_ID`. See `ARCHITECTURE.md` for how it fits together.

---

By [Aayush Chouhan](https://github.com/aayushchouhan24)
