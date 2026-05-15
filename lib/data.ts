// lib/data.ts — Central data store for all tools and site content

export interface Tool {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDesc: string;
  category: string;
  icon: string;
  color: string;
  popular?: boolean;
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export const CATEGORIES: Category[] = [
  {
    id: "input",
    name: "Input Devices",
    description: "Test your keyboard, mouse, touchscreen and other input devices",
    icon: "⌨️",
    color: "blue",
  },
  {
    id: "audio-video",
    name: "Audio & Video",
    description: "Test your microphone, webcam, and speaker output",
    icon: "🎙️",
    color: "purple",
  },
  {
    id: "display",
    name: "Display & Screen",
    description: "Check resolution, refresh rate, dead pixels, and color accuracy",
    icon: "🖥️",
    color: "green",
  },
  {
    id: "network",
    name: "Network & Speed",
    description: "Test internet speed, latency, and connection quality",
    icon: "🌐",
    color: "orange",
  },
  {
    id: "system",
    name: "System & Browser",
    description: "View detailed system info, battery status, and browser capabilities",
    icon: "💻",
    color: "blue",
  },
];

export const TOOLS: Tool[] = [
  {
    id: "keyboard-tester",
    name: "Keyboard Tester",
    slug: "keyboard-tester",
    description:
      "Test every key on your keyboard with our interactive visual tester. Instantly see which keys are working and detect any unresponsive or stuck keys.",
    shortDesc: "Detect stuck or broken keys in real-time",
    category: "input",
    icon: "⌨️",
    color: "blue",
    popular: true,
    tags: ["keyboard", "input", "keys", "hardware test"],
  },
  {
    id: "mouse-tester",
    name: "Mouse Tester",
    slug: "mouse-tester",
    description:
      "Test mouse buttons, scroll wheel, and pointer movement accuracy. Verify all mouse buttons function correctly with our interactive mouse testing tool.",
    shortDesc: "Test clicks, scroll and pointer accuracy",
    category: "input",
    icon: "🖱️",
    color: "blue",
    popular: true,
    tags: ["mouse", "click", "scroll", "pointer"],
  },
  {
    id: "microphone-tester",
    name: "Microphone Tester",
    slug: "microphone-tester",
    description:
      "Check if your microphone is working properly with real-time audio visualization. Test mic sensitivity, noise levels, and recording quality directly in your browser.",
    shortDesc: "Visualize audio input in real-time",
    category: "audio-video",
    icon: "🎙️",
    color: "purple",
    popular: true,
    tags: ["microphone", "mic", "audio", "recording"],
  },
  {
    id: "webcam-tester",
    name: "Webcam Tester",
    slug: "webcam-tester",
    description:
      "Test your webcam with live video preview. Check resolution, frame rate, and image quality. Works with all USB and built-in webcams.",
    shortDesc: "Live camera feed with quality checks",
    category: "audio-video",
    icon: "📷",
    color: "purple",
    popular: true,
    tags: ["webcam", "camera", "video", "live feed"],
  },
  {
    id: "speaker-test",
    name: "Speaker / Sound Test",
    slug: "speaker-test",
    description:
      "Test your speakers and headphones with frequency sweeps, channel tests (left/right), and bass/treble tests to ensure perfect audio output.",
    shortDesc: "Full speaker and headphone audio test",
    category: "audio-video",
    icon: "🔊",
    color: "purple",
    tags: ["speaker", "sound", "audio", "headphone", "stereo"],
  },
  {
    id: "screen-resolution",
    name: "Screen Resolution Checker",
    slug: "screen-resolution",
    description:
      "Instantly check your current screen resolution, viewport size, device pixel ratio, and color depth. Essential for developers and designers.",
    shortDesc: "Check resolution, DPI and viewport size",
    category: "display",
    icon: "📐",
    color: "green",
    popular: true,
    tags: ["screen", "resolution", "display", "viewport", "DPI"],
  },
  {
    id: "internet-speed-test",
    name: "Internet Speed Test",
    slug: "internet-speed-test",
    description:
      "Measure your internet download speed, upload speed, and latency with a beautiful real-time speed test UI. Get accurate broadband performance data.",
    shortDesc: "Download, upload & ping speed test",
    category: "network",
    icon: "⚡",
    color: "orange",
    popular: true,
    tags: ["speed", "internet", "broadband", "download", "upload"],
  },
  {
    id: "fps-test",
    name: "FPS Test",
    slug: "fps-test",
    description:
      "Measure your browser's rendering frame rate in real-time. Check if your display and GPU can handle smooth animations and high-refresh-rate content.",
    shortDesc: "Measure browser frame rate in real-time",
    category: "display",
    icon: "🎮",
    color: "green",
    tags: ["FPS", "frame rate", "gaming", "display", "performance"],
  },
  {
    id: "browser-info",
    name: "Browser Information",
    slug: "browser-info",
    description:
      "Get comprehensive details about your browser — version, engine, supported features, cookies, JavaScript, WebGL, and hardware concurrency.",
    shortDesc: "Full browser capabilities snapshot",
    category: "system",
    icon: "🌐",
    color: "blue",
    tags: ["browser", "user agent", "features", "WebGL", "JavaScript"],
  },
  {
    id: "system-info",
    name: "System Information",
    slug: "system-info",
    description:
      "View detailed system information including OS, CPU cores, memory, GPU, screen specs, and connection type from within your browser.",
    shortDesc: "OS, CPU, memory and GPU details",
    category: "system",
    icon: "💻",
    color: "blue",
    tags: ["system", "CPU", "memory", "OS", "hardware"],
  },
  {
    id: "dead-pixel-test",
    name: "Dead Pixel Test",
    slug: "dead-pixel-test",
    description:
      "Detect dead, stuck, or hot pixels on your monitor or laptop screen by cycling through solid color screens for easy visual inspection.",
    shortDesc: "Find dead or stuck pixels on any screen",
    category: "display",
    icon: "🔍",
    color: "green",
    tags: ["dead pixel", "stuck pixel", "monitor", "screen test"],
  },
  {
    id: "touch-screen-test",
    name: "Touch Screen Test",
    slug: "touch-screen-test",
    description:
      "Test your touchscreen's responsiveness, multi-touch support, and accuracy. Draw on the canvas to verify all touch zones are working properly.",
    shortDesc: "Multi-touch and responsiveness test",
    category: "input",
    icon: "👆",
    color: "blue",
    tags: ["touch", "touchscreen", "mobile", "multi-touch"],
  },
  {
    id: "monitor-refresh-rate",
    name: "Monitor Refresh Rate Test",
    slug: "monitor-refresh-rate",
    description:
      "Detect your monitor's actual refresh rate in Hz. See whether your display is running at 60Hz, 120Hz, 144Hz, 165Hz, or higher.",
    shortDesc: "Detect actual Hz of your display",
    category: "display",
    icon: "📺",
    color: "green",
    tags: ["refresh rate", "Hz", "monitor", "display", "60Hz", "144Hz"],
  },
  {
    id: "latency-ping-test",
    name: "Latency / Ping Test",
    slug: "latency-ping-test",
    description:
      "Measure your network latency and reaction time. Test ping to multiple servers, analyze jitter, and understand your connection quality.",
    shortDesc: "Network latency and reaction time test",
    category: "network",
    icon: "📡",
    color: "orange",
    tags: ["ping", "latency", "network", "jitter", "connection"],
  },
  {
    id: "battery-status",
    name: "Battery Status Checker",
    slug: "battery-status",
    description:
      "Check your laptop or mobile device battery level, charging status, and estimated time remaining using the Browser Battery API.",
    shortDesc: "Battery level, charge status & time left",
    category: "system",
    icon: "🔋",
    color: "green",
    tags: ["battery", "charging", "laptop", "power", "mobile"],
  },
];

export const POPULAR_TOOLS = TOOLS.filter((t) => t.popular);

export function getToolsByCategory(categoryId: string): Tool[] {
  return TOOLS.filter((t) => t.category === categoryId);
}

export function getRelatedTools(toolId: string, limit = 4): Tool[] {
  const tool = TOOLS.find((t) => t.id === toolId);
  if (!tool) return TOOLS.slice(0, limit);
  return TOOLS.filter(
    (t) => t.id !== toolId && (t.category === tool.category || t.tags.some((tag) => tool.tags.includes(tag)))
  ).slice(0, limit);
}

export function searchTools(query: string): Tool[] {
  const q = query.toLowerCase();
  return TOOLS.filter(
    (t) =>
      t.name.toLowerCase().includes(q) ||
      t.shortDesc.toLowerCase().includes(q) ||
      t.tags.some((tag) => tag.toLowerCase().includes(q))
  );
}

export const SITE = {
  name: "Online PC Test",
  tagline: "Test Your PC & Browser — Instantly, Free, Online",
  description:
    "Free online tools to test your keyboard, mouse, microphone, webcam, screen, internet speed, and more. No downloads needed.",
  url: "https://onlinepctest.com",
  twitter: "@onlinepctest",
};

export const BLOG_POSTS = [
  {
    id: "how-to-test-keyboard",
    title: "How to Test Your Keyboard for Stuck or Dead Keys",
    excerpt:
      "A step-by-step guide to identifying faulty keys on your keyboard using our free online keyboard tester tool.",
    date: "2025-01-15",
    readTime: "4 min read",
    category: "Guides",
    slug: "how-to-test-keyboard",
  },
  {
    id: "monitor-refresh-rate-explained",
    title: "Monitor Refresh Rate Explained: 60Hz vs 144Hz vs 240Hz",
    excerpt:
      "Understand what refresh rate means, how it affects your gaming experience, and how to check your actual Hz.",
    date: "2025-01-10",
    readTime: "6 min read",
    category: "Education",
    slug: "monitor-refresh-rate-explained",
  },
  {
    id: "internet-speed-test-tips",
    title: "Why Your Internet Speed Test Results May Be Wrong",
    excerpt:
      "Learn the factors that affect speed test accuracy and how to get the most reliable measurement of your broadband.",
    date: "2025-01-05",
    readTime: "5 min read",
    category: "Network",
    slug: "internet-speed-test-tips",
  },
];
