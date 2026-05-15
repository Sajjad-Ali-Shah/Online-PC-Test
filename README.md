# Online PC Test 🖥️

A modern, fast, SEO-optimized tools website for PC and browser hardware testing.
Built with **Next.js 16**, **Tailwind CSS v4**, and **TypeScript**.

---

## ✨ Features

- **15 fully functional tools** — all run in the browser using native Web APIs
- **Dark / Light mode** — persisted to localStorage, respects OS preference
- **SEO optimized** — meta tags, Open Graph, schema.org, sitemap.xml, robots.txt
- **Mobile responsive** — works on phones, tablets, and desktops
- **No data collection** — all tests run locally; nothing is sent to servers
- **AdSense-ready** — placeholder ad slots on every page
- **34 static pages** — fully pre-rendered at build time

---

## 🧰 Tools Included

| Tool | API Used | Category |
|---|---|---|
| Keyboard Tester | keydown/keyup events | Input Devices |
| Mouse Tester | MouseEvent API | Input Devices |
| Touch Screen Test | TouchEvent API | Input Devices |
| Microphone Tester | MediaDevices + Web Audio API | Audio & Video |
| Webcam Tester | MediaDevices.getUserMedia | Audio & Video |
| Speaker / Sound Test | Web Audio API (OscillatorNode) | Audio & Video |
| Screen Resolution | window.screen + devicePixelRatio | Display |
| Dead Pixel Test | Fullscreen solid colors | Display |
| FPS Test | requestAnimationFrame loop | Display |
| Monitor Refresh Rate | requestAnimationFrame timing | Display |
| Internet Speed Test | fetch + performance.now() | Network |
| Latency / Ping Test | fetch timing + Reaction test | Network |
| Browser Information | navigator object | System |
| System Information | navigator + performance.memory | System |
| Battery Status | Battery Status API | System |

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Production build
npm run build && npm run start
```

Open http://localhost:3000

---

## ☁️ Deploy to Vercel

```bash
npm i -g vercel
vercel
```

Or connect your GitHub repo at vercel.com — zero config needed.

---

## 🗂️ Project Structure

```
app/                    # Next.js App Router pages
  tools/                # 15 individual tool pages
  blog/                 # Blog listing + SSG post pages
  categories/           # All tools by category
  about|contact|...     # Static info pages
components/
  layout/               # Navbar, Footer, ThemeProvider, ToolPageLayout
  tools/                # 15 interactive tool components ("use client")
  ui/                   # ToolCard, ContactForm
lib/
  data.ts               # Tools, categories, blog data + helpers
```

---

## 🎨 Adding a New Tool

1. Add tool to `TOOLS` array in `lib/data.ts`
2. Create `app/tools/your-slug/page.tsx`
3. Create `components/tools/YourTool.tsx` with `"use client"`
4. Auto-appears in search, categories, and related tools

---

## 📄 License

MIT — free to use, modify, and deploy commercially.
