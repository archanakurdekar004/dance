#!/usr/bin/env node
/**
 * Brundavana Kalanikethana — Automated Event Video Tour
 *
 * Opens the live site in a clean fullscreen Chrome/Edge window (no automation banner,
 * no scrollbar) and scrolls smoothly at 60fps section-by-section across all pages
 * so you can record a crisp showreel video using OBS Studio or Windows Game Bar (Win+Alt+R).
 *
 * Usage:
 *   npm run tour
 *   node scripts/record-tour.mjs --url https://your-custom-domain.com
 *   node scripts/record-tour.mjs --speed 140 --windowed
 *   node scripts/record-tour.mjs --pages /,/about,/gallery
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import net from "node:net";
import { spawn } from "node:child_process";

const CONFIG = {
  // Change this URL when you move to your final domain (or pass --url https://...)
  siteUrl: "https://dance-ten-wine.vercel.app",

  // Fullscreen hides browser tabs, address bar, and taskbar for clean video recording.
  // Pass --windowed to run in a normal maximized window instead.
  fullscreen: true,

  // Constant scroll speed in pixels per second (~1.5x faster pacing).
  scrollSpeedPxPerSec: 90,

  // Pause at the top of each page before scrolling begins (ms).
  topHoldMs: 1700,

  // Gentle pause as each <section> reaches view (0 = non-stop continuous scroll).
  sectionPauseMs: 0,

  // Pause at the bottom of each page before transitioning to the next page (ms).
  bottomHoldMs: 1050,

  // Countdown after the first page loads so you can hit Record (OBS / Win+Alt+R).
  startCountdownSec: 7,

  // Hide scrollbars during the automated tour.
  hideScrollbar: true,

  // Return to the homepage hero at the end for a clean seamless loop.
  loopToHomeAtEnd: true,

  // Ordered pages for the full site tour.
  pages: [
    "/",
    "/about",
    "/founder",
    "/faculty",
    "/training/courses",
    "/training/examinations",
    "/performances",
    "/gallery",
    "/testimonials",
    "/admissions",
  ],
};

function parseArgs(argv) {
  const opts = { ...CONFIG };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--url" && argv[i + 1]) {
      opts.siteUrl = argv[++i];
    } else if (arg === "--speed" && argv[i + 1]) {
      const val = Number(argv[++i]);
      if (Number.isFinite(val) && val > 10) opts.scrollSpeedPxPerSec = val;
    } else if (arg === "--countdown" && argv[i + 1]) {
      const val = Number(argv[++i]);
      if (Number.isFinite(val) && val >= 0) opts.startCountdownSec = val;
    } else if (arg === "--section-pause" && argv[i + 1]) {
      const val = Number(argv[++i]);
      if (Number.isFinite(val) && val >= 0) opts.sectionPauseMs = val;
    } else if (arg === "--pages" && argv[i + 1]) {
      opts.pages = argv[++i]
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    } else if (arg === "--windowed") {
      opts.fullscreen = false;
    } else if (arg === "--no-loop") {
      opts.loopToHomeAtEnd = false;
    }
  }
  opts.siteUrl = opts.siteUrl.replace(/\/+$/, "");
  return opts;
}

function findBrowserExecutable() {
  const candidates = [
    process.env.TOUR_BROWSER_PATH,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    path.join(
      process.env.LOCALAPPDATA || "",
      "Google\\Chrome\\Application\\chrome.exe"
    ),
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
  ].filter(Boolean);

  for (const exe of candidates) {
    if (fs.existsSync(exe)) return exe;
  }
  return null;
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      const port = typeof addr === "object" && addr ? addr.port : 9222;
      server.close(() => resolve(port));
    });
  });
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForDebuggerTarget(port, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      if (res.ok) {
        const targets = await res.json();
        const page = targets.find(
          (t) => t.type === "page" && t.webSocketDebuggerUrl
        );
        if (page) return page.webSocketDebuggerUrl;
      }
    } catch {
      // Browser still starting up
    }
    await sleep(200);
  }
  throw new Error("Timed out waiting for Chrome DevTools endpoint.");
}

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.events = new Map();
  }

  connect() {
    return new Promise((resolve, reject) => {
      this.ws.addEventListener("open", () => resolve());
      this.ws.addEventListener("error", (err) =>
        reject(new Error(`CDP WebSocket error: ${err.message || err}`))
      );
      this.ws.addEventListener("message", (ev) => {
        const msg = JSON.parse(String(ev.data));
        if (msg.id && this.pending.has(msg.id)) {
          const { resolve: res, reject: rej } = this.pending.get(msg.id);
          this.pending.delete(msg.id);
          if (msg.error) {
            rej(new Error(msg.error.message || "CDP command failed"));
          } else {
            res(msg.result);
          }
        } else if (msg.method && this.events.has(msg.method)) {
          for (const handler of this.events.get(msg.method)) {
            handler(msg.params);
          }
        }
      });
    });
  }

  on(method, handler) {
    if (!this.events.has(method)) {
      this.events.set(method, new Set());
    }
    this.events.get(method).add(handler);
    return () => this.events.get(method)?.delete(handler);
  }

  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async evaluate(expression) {
    const result = await this.send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (result?.exceptionDetails) {
      throw new Error(
        result.exceptionDetails.text || "Page evaluation threw an exception"
      );
    }
    return result?.result?.value;
  }

  close() {
    try {
      this.ws.close();
    } catch {
      // Ignore close errors
    }
  }
}

async function navigateAndWait(cdp, url) {
  await cdp.send("Page.enable");
  const loadPromise = new Promise((resolve) => {
    const off = cdp.on("Page.loadEventFired", () => {
      off();
      resolve();
    });
    setTimeout(() => {
      off();
      resolve();
    }, 20000);
  });

  await cdp.send("Page.navigate", { url });
  await loadPromise;

  // Wait for fonts, initial images, and Next.js hydration to settle
  await cdp.evaluate(`
    (async () => {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready.catch(() => {});
      }
      // Force lazy images eager so scrolling doesn't reveal blank cards mid-video
      document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
        img.setAttribute('loading', 'eager');
      });
      const imgs = Array.from(document.images).slice(0, 14);
      await Promise.all(
        imgs.map((img) => {
          if (img.complete) return Promise.resolve();
          return new Promise((res) => {
            const done = () => res();
            img.addEventListener('load', done, { once: true });
            img.addEventListener('error', done, { once: true });
            setTimeout(done, 4000);
          });
        })
      );
      return true;
    })()
  `);

  await sleep(450);
}

async function preparePageForRecording(cdp, hideScrollbar) {
  await cdp.evaluate(`
    (() => {
      const styleId = '__bkn_tour_style__';
      let style = document.getElementById(styleId);
      if (!style) {
        style = document.createElement('style');
        style.id = styleId;
        document.head.appendChild(style);
      }
      style.textContent = \`
        html, body {
          scroll-behavior: auto !important;
          overflow-anchor: none !important;
          ${hideScrollbar
      ? "scrollbar-width: none !important; -ms-overflow-style: none !important;"
      : ""
    }
        }
        ${hideScrollbar ? "::-webkit-scrollbar { display: none !important; }" : ""}
      \`;
      window.scrollTo({ top: 0, behavior: 'instant' });
    })()
  `);
}

async function runSmoothSectionScroll(cdp, opts) {
  const { scrollSpeedPxPerSec, sectionPauseMs } = opts;
  await cdp.evaluate(`
    (async () => {
      const speed = ${Number(scrollSpeedPxPerSec)};
      const pauseMs = ${Number(sectionPauseMs)};
      const viewportH = window.innerHeight;
      const docHeight = () =>
        Math.max(
          document.body.scrollHeight,
          document.documentElement.scrollHeight
        );
      const getMaxScroll = () => Math.max(0, docHeight() - window.innerHeight);

      if (getMaxScroll() <= 20) return { scrolled: 0, sections: 0 };

      // Collect section & footer start positions, filtered for clean spacing
      const rawTargets = Array.from(
        document.querySelectorAll('main section, main footer, article section, footer')
      )
        .map((el) => {
          const rect = el.getBoundingClientRect();
          return Math.round(rect.top + window.scrollY);
        })
        .filter((y) => y > 180)
        .sort((a, b) => a - b);

      const headerOffset = 72;
      const waypoints = [];
      for (const y of rawTargets) {
        const targetY = Math.min(getMaxScroll(), Math.max(0, y - headerOffset));
        const prev = waypoints.length ? waypoints[waypoints.length - 1] : 0;
        if (targetY - prev >= Math.max(240, viewportH * 0.32)) {
          waypoints.push(targetY);
        }
      }

      const maxAtStart = getMaxScroll();
      if (
        !waypoints.length ||
        maxAtStart - waypoints[waypoints.length - 1] > 180
      ) {
        waypoints.push(maxAtStart);
      }

      const sleepLocal = (ms) => new Promise((r) => setTimeout(r, ms));

      function smoothSegment(fromY, toY, pxPerSec) {
        return new Promise((resolve) => {
          const distance = toY - fromY;
          if (distance <= 1) {
            window.scrollTo({ top: toY, behavior: 'instant' });
            resolve();
            return;
          }
          const durationMs = Math.max(500, (distance / pxPerSec) * 1000);
          // Ease gently only at the very start/end of a segment when section pauses are active
          const useEase = pauseMs > 0;
          const startTime = performance.now();

          function step(now) {
            const elapsed = now - startTime;
            const t = Math.min(1, elapsed / durationMs);
            let eased = t;
            if (useEase) {
              // C1 trapezoidal velocity curve: smooth accel -> constant cruise -> smooth decel
              const a = 0.15;
              const v = 1 / (1 - a);
              eased =
                t < a
                  ? (0.5 * v * t * t) / a
                  : t > 1 - a
                    ? 1 - (0.5 * v * (1 - t) * (1 - t)) / a
                    : 0.5 * v * a + v * (t - a);
            }
            const currentY = fromY + distance * Math.min(1, Math.max(0, eased));
            window.scrollTo({ top: currentY, behavior: 'instant' });
            if (t < 1) {
              requestAnimationFrame(step);
            } else {
              window.scrollTo({ top: toY, behavior: 'instant' });
              resolve();
            }
          }

          requestAnimationFrame(step);
        });
      }

      if (pauseMs <= 0) {
        // Pure non-stop constant glide all the way to the bottom
        await smoothSegment(0, getMaxScroll(), speed);
      } else {
        let current = 0;
        for (let i = 0; i < waypoints.length; i++) {
          const clampedTarget = Math.min(getMaxScroll(), waypoints[i]);
          if (clampedTarget > current + 8) {
            await smoothSegment(current, clampedTarget, speed);
            current = clampedTarget;
            if (i < waypoints.length - 1) {
              await sleepLocal(pauseMs);
            }
          }
        }
        const finalMax = getMaxScroll();
        if (finalMax > current + 8) {
          await smoothSegment(current, finalMax, speed);
        }
      }

      return { scrolled: getMaxScroll(), sections: waypoints.length };
    })()
  `);
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const browserPath = findBrowserExecutable();
  if (!browserPath) {
    console.error(
      "Could not find Chrome or Edge automatically. Set TOUR_BROWSER_PATH to chrome.exe and try again."
    );
    process.exit(1);
  }

  const port = await getFreePort();
  const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkn-tour-"));

  const chromeArgs = [
    `--remote-debugging-port=${port}`,
    "--remote-allow-origins=*",
    `--user-data-dir=${profileDir}`,
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-infobars",
    "--window-size=1920,1080",
    "--autoplay-policy=no-user-gesture-required",
    opts.fullscreen ? "--start-fullscreen" : "--start-maximized",
    "about:blank",
  ];

  console.log(`\nLaunching browser: ${browserPath}`);
  console.log(`Target URL:        ${opts.siteUrl}`);
  console.log(`Scroll speed:      ${opts.scrollSpeedPxPerSec} px/s`);
  console.log(`Mode:              ${opts.fullscreen ? "Fullscreen" : "Windowed"}`);

  const browserProc = spawn(browserPath, chromeArgs, {
    stdio: "ignore",
    detached: false,
  });

  let cdp = null;
  const cleanup = () => {
    try {
      cdp?.close();
    } catch {
      // ignore
    }
    try {
      if (!browserProc.killed) browserProc.kill("SIGTERM");
    } catch {
      // ignore
    }
    try {
      fs.rmSync(profileDir, { recursive: true, force: true });
    } catch {
      // ignore
    }
  };

  process.on("SIGINT", () => {
    console.log("\nTour interrupted. Closing browser...");
    cleanup();
    process.exit(0);
  });

  try {
    const wsUrl = await waitForDebuggerTarget(port);
    cdp = new CdpClient(wsUrl);
    await cdp.connect();

    const firstUrl = `${opts.siteUrl}${opts.pages[0] === "/" ? "/" : opts.pages[0]}`;
    console.log(`\nOpening ${firstUrl} ...`);
    await navigateAndWait(cdp, firstUrl);
    await preparePageForRecording(cdp, opts.hideScrollbar);

    if (opts.startCountdownSec > 0) {
      console.log(
        `\n>>> START RECORDING NOW (OBS / Win+Alt+R). Tour begins in ${opts.startCountdownSec}s...`
      );
      for (let s = opts.startCountdownSec; s >= 1; s--) {
        console.log(`    ${s}...`);
        await sleep(1000);
      }
    }

    for (let i = 0; i < opts.pages.length; i++) {
      const route = opts.pages[i];
      const fullUrl = `${opts.siteUrl}${route.startsWith("/") ? route : `/${route}`}`;
      if (i > 0) {
        console.log(`\n[${i + 1}/${opts.pages.length}] Navigating to ${fullUrl}`);
        await navigateAndWait(cdp, fullUrl);
        await preparePageForRecording(cdp, opts.hideScrollbar);
      } else {
        console.log(`\n[1/${opts.pages.length}] Touring ${fullUrl}`);
      }

      await sleep(opts.topHoldMs);
      const stats = await runSmoothSectionScroll(cdp, opts);
      console.log(
        `    Completed scroll (${stats?.scrolled ?? 0}px across ${stats?.sections ?? 0} sections).`
      );
      await sleep(opts.bottomHoldMs);
    }

    if (opts.loopToHomeAtEnd && opts.pages[0] === "/") {
      console.log(`\nReturning to ${opts.siteUrl}/ for clean loop ending...`);
      await navigateAndWait(cdp, `${opts.siteUrl}/`);
      await preparePageForRecording(cdp, opts.hideScrollbar);
      await sleep(opts.topHoldMs);
    }

    console.log("\nTour complete! You can stop your screen recording now.");
  } finally {
    cleanup();
  }
}

main().catch((err) => {
  console.error("Tour failed:", err);
  process.exit(1);
});
