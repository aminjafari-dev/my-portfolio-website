import type { Plugin } from "vite";
const apps = [
  {
    slug: "stow-and-sail",
    name: "Stow &amp; Sail",
    id: "tech.byto.stowsail",
    genre: "Sorting puzzle",
    text: "Sort seaside treasures, tidy your little houseboat and set sail for the next adventure.",
  },
  {
    slug: "hush-and-glow",
    name: "Hush &amp; Glow",
    id: "tech.byto.hushglow",
    genre: "Line puzzle",
    text: "Follow glowing threads, reunite tiny twins and wake the star animals sleeping in the valley.",
  },
  {
    slug: "beadrift",
    name: "Beadrift",
    id: "tech.byto.beadrift",
    genre: "Color puzzle",
    text: "Slide shiny beads onto matching strands and watch each color clear with a sparkle.",
  },
  {
    slug: "livedub",
    name: "Livedub",
    id: "ajo.company.livedub",
    genre: "Live video dubbing",
    text: "Hear videos in your language as they play. Requires Android 10+, compatible media and your own Gemini API key.",
  },
  {
    slug: "tumbledawn",
    name: "Tumbledawn",
    id: "",
    genre: "In development",
    text: "Launch a sleepy sun over frozen hills. Gather warmth and wake a little more of the world each day.",
  },
];
type Product = (typeof apps)[number];
const paths = {
  share:
    "M8 11l8-5M8 13l8 5 M8 12a3 3 0 1 0-6 0 3 3 0 1 0 6 0M22 5a3 3 0 1 0-6 0 3 3 0 1 0 6 0M22 19a3 3 0 1 0-6 0 3 3 0 1 0 6 0",
  next: "m9 6 6 6-6 6",
  prev: "m15 6-6 6 6 6",
  close: "M6 6l12 12M6 18 18 6",
  qr: "M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM15 15h2v2h-2zM21 15v4h-3v2M14 21h.1M21 21h.1",
  arrow: "M4 12h16m-6-6 6 6-6 6",
  star: "M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z",
};
const icon = (key: keyof typeof paths) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" fill="${key === "star" ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`;
const play = `<svg aria-hidden="true" viewBox="0 0 24 26"><path fill="#41c6ff" d="M2 1L14 13 2 25Q1 25 1 23V3Q1 1 2 1"/><path fill="#37d178" d="M2 1Q3 0 5 1L18 9 14 13Z"/><path fill="#ff4357" d="M2 25Q3 26 5 25L18 17 14 13Z"/><path fill="#ffcb44" d="M14 13L18 9 23 12Q24 13 23 14L18 17Z"/></svg>`;
const url = (a: Product) => "/play/" + a.slug + "/";
const art = (a: Product) =>
  "/play/media/" + a.slug + (a.id ? "" : "-1") + ".webp";
const store = (a: Product) =>
  `<a class="install" aria-label="Get ${a.name} on Google Play" href="https://play.google.com/store/apps/details?id=${a.id}">${play} Get on Google Play</a>`;
const actions = (a: Product) =>
  `<div class="actions">${store(a)}<button class="qr" data-app="${a.slug}" aria-label="Scan to install ${a.name}" title="Scan to install">${icon("qr")}</button></div>`;
const brand =
  '<a class="brand" href="/play/"><img src="/play/media/logo.svg" alt="">Jafari <span>Play</span></a>';
const games = apps.slice(0, 3);
function page(product?: Product) {
  const title = product
    ? product.name + " | Jafari Play"
    : "Jafari Play | Android games &amp; apps";
  const desc =
    product?.text ??
    "Explore cozy puzzle games and helpful Android apps from Jafari Play. Download directly from Google Play.";
  const route = product ? url(product) : "/play/";
  const slides = product ? [product] : games;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title>
 <meta name="description" content="${desc}"><link rel="canonical" href="https://aminjafari.me${route}">
 <meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:image" content="https://aminjafari.me${art(slides[0])}">
 <link rel="icon" href="/play/media/logo.svg"><link rel="preload" href="/play/media/nunito.woff2" as="font" type="font/woff2" crossorigin>
 <link rel="stylesheet" href="/play/style.css"><script defer src="/play/site.js"></script></head>
 <body><header>${brand}<nav><a href="/play/#games">Games</a><a href="/play/#apps">Apps</a></nav><button id="share" aria-label="Share this page">${icon("share")}<span>Share</span></button></header>
 <main><section class="hero" aria-label="Featured" aria-live="polite">
 ${slides
   .map(
     (a, i) => `<article class="slide ${a.slug}" ${i ? "hidden" : ""}>
 <img class="scene" src="${art(a)}" alt="" fetchpriority="${i ? "low" : "high"}">
 <div class="copy"><span class="tag">${icon("star")}${product ? a.genre : "Featured game"}</span>
 <h1>${product ? a.name : `<a href="${url(a)}">${a.name}</a>`}</h1>
 <p>${a.text}</p>${a.id ? actions(a) : '<a href="#screens" class="install">See gameplay ↓</a>'}</div></article>`,
   )
   .join("")}
 ${
   product
     ? ""
     : `<div class="controls"><div class="dots">${games.map((a, i) => `<button aria-label="Show ${a.name}" aria-pressed="${!i}"></button>`).join("")}</div>
 <button aria-label="Previous game" id="prev">${icon("prev")}</button><button aria-label="Next game" id="next">${icon("next")}</button></div>`
 }</section>
 ${product && product.slug !== "livedub" ? `<section id="screens"><h2>Inside ${product.name}</h2><div class="shots">${[1, 2, 3, 4].map((i) => `<img src="/play/media/${product.slug}-${i}.webp" alt="${product.name} gameplay screenshot ${i}">`).join("")}</div></section>` : ""}
 <section id="games"><h2>${product ? "More games" : "Games"}</h2><div class="cards">
 ${[
   ...(product
     ? games.filter((a) => a !== product)
     : [games[1], games[2], games[0]]),
   ...(product && games.includes(product) ? [apps[4]] : []),
 ]
   .map(
     (a) => `<article class="card">
 <a href="${url(a)}"><img class="cover" src="${art(a)}" alt=""><div class="info">${a.id ? `<img src="/play/media/${a.slug}-icon.webp" alt="">` : ""}<div><h3>${a.name}</h3>${a.genre}</div>${icon("arrow")}</div></a>
 ${a.id ? actions(a) : `<a class="install" href="${url(a)}">Preview game</a>`}</article>`,
   )
   .join("")}</div></section>
 ${[...(!product ? [apps[4]] : []), apps[3]]
   .filter((a) => a !== product)
   .map(
     (a) =>
       `<section ${a.id ? 'id="apps"><h2>Apps</h2>' : 'class="upcoming">'}<article class="wide"><a href="${url(a)}"><img src="${art(a)}" alt=""><div><h3>${a.name}</h3>${a.genre}</div></a>${a.id ? actions(a) : `<a class="preview" href="${url(a)}">Preview game ${icon("arrow")}</a>`}</article></section>`,
   )
   .join("")}
 </main><footer>${brand}${product?.slug === "tumbledawn" ? `<a href="/play/tumbledawn/privacy/">Privacy policy</a>` : ""}<a href="/">Amin Jafari ↗</a></footer>
 ${product?.id ? `<aside hidden>${product.name}${store(product)}</aside>` : ""}
 <dialog><button id="close" aria-label="Close">${icon("close")}</button><h2></h2><img alt="Google Play QR code" hidden><input readonly aria-label="Link to share" hidden><p></p></dialog>
 </body></html>`;
}
export function playPages(): Plugin {
  const pages = new Map([
    ["/play/", page()],
    ...apps.map((a) => [url(a), page(a)] as const),
  ]);
  return {
    name: "play-pages",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = req.url?.split("?")[0] ?? "";
        const html = pages.get(path.endsWith("/") ? path : path + "/");
        if (!html) return next();
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end(html);
      });
    },
    generateBundle() {
      for (const [path, source] of pages)
        this.emitFile({
          type: "asset",
          fileName: path.slice(1) + "index.html",
          source,
        });
    },
  };
}
