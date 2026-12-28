const slides = [...document.querySelectorAll(".slide")];
const dots = [...document.querySelectorAll(".dots button")];
let active = 0;
function show(index) {
  active = (index + slides.length) % slides.length;
  slides.forEach((s, i) => {
    s.hidden = i !== active;
    dots[i].setAttribute("aria-pressed", String(i === active));
  });
}
dots.forEach((dot, i) => (dot.onclick = () => show(i)));
if (dots.length) {
  document.querySelector("#prev").onclick = () => show(active - 1);
  document.querySelector("#next").onclick = () => show(active + 1);
  const hero = document.querySelector(".hero");
  let x, y;
  hero.ontouchstart = (e) => {
    x = e.touches[0].clientX;
    y = e.touches[0].clientY;
  };
  hero.ontouchend = (e) => {
    const dx = e.changedTouches[0].clientX - x;
    if (
      Math.abs(dx) > 60 &&
      Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - y)
    )
      show(active - Math.sign(dx));
  };
}
const dialog = document.querySelector("dialog"),
  image = dialog.querySelector("img"),
  field = dialog.querySelector("input");
function popup(title, text, slug) {
  dialog.querySelector("h2").textContent = title;
  dialog.querySelector("p").textContent = text;
  image.hidden = !slug;
  field.hidden = !!slug;
  if (slug) image.src = "/play/media/" + slug + "-qr.svg";
  dialog.showModal();
}
document.querySelector("#close").onclick = () => dialog.close();
document
  .querySelectorAll(".qr")
  .forEach(
    (button) =>
      (button.onclick = () =>
        popup(
          button.getAttribute("aria-label"),
          "Point your Android camera at the code to open Google Play.",
          button.dataset.app,
        )),
  );
document.querySelector("#share").onclick = async () => {
  const url = location.origin + location.pathname;
  try {
    if (navigator.share) {
      await navigator.share({ title: document.title, url });
      return;
    }
  } catch (e) {
    if (e.name === "AbortError") return;
  }
  let message = "Copy the link to share this page.";
  try {
    await navigator.clipboard.writeText(url);
    message = "Link copied!";
  } catch {}
  field.value = url;
  popup("Share this page", message);
  field.select();
};
// Pass explicit campaign tags to Play without adding third-party trackers.
const params = new URLSearchParams(location.search);
const tags = new URLSearchParams();
for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content"]) {
  const value = params.get(key);
  if (value && /^[a-z0-9._-]{1,80}$/i.test(value)) tags.set(key, value);
}
if (tags.size)
  document.querySelectorAll("a[href]").forEach((a) => {
    const url = new URL(a.href);
    if (url.hostname === "play.google.com")
      url.searchParams.set("referrer", tags.toString());
    else if (
      url.origin === location.origin &&
      url.pathname.startsWith("/play/")
    )
      url.search = tags.toString();
    else return;
    a.href = url;
  });

const bar = document.querySelector("aside");
if (bar && "IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => {
    bar.hidden = entry.boundingClientRect.bottom > 0;
  }).observe(document.querySelector(".slide .install"));
}
