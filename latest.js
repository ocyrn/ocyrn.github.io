// The LATEST page never changes. Its pictures live as attachments on the newest
// GitHub Release of this repo, outside git, so swapping or deleting them leaves
// no trace in the commit history.
const RELEASE_API = 'https://api.github.com/repos/ocyrn/ocyrn.github.io/releases/latest';
const IMAGE = /\.(png|jpe?g|gif|webp|avif|svg)$/i;
const VIDEO = /\.(mp4|webm|mov)$/i;

const $ = (sel) => document.querySelector(sel);

function media(asset) {
  const link = document.createElement('a');
  link.className = 'shot';
  link.href = asset.browser_download_url;
  link.target = '_blank';
  link.rel = 'noreferrer';
  let el;
  if (VIDEO.test(asset.name)) {
    el = document.createElement('video');
    Object.assign(el, { src: asset.browser_download_url, muted: true, loop: true, autoplay: true, playsInline: true });
  } else {
    el = document.createElement('img');
    el.loading = 'lazy';
    el.alt = asset.label || '';
    el.src = asset.browser_download_url;
  }
  link.append(el);
  return link;
}

async function load() {
  let release;
  try {
    const res = await fetch(RELEASE_API, { headers: { Accept: 'application/vnd.github+json' } });
    if (!res.ok) return;
    release = await res.json();
  } catch {
    return;
  }

  const files = (release.assets || [])
    .filter((a) => IMAGE.test(a.name) || VIDEO.test(a.name))
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));

  if (release.name) {
    $('[data-title]').textContent = release.name;
    document.title = `${release.name} · OCYRN`;
  }
  if (release.body && release.body.trim()) {
    const note = $('[data-note]');
    note.textContent = release.body.trim();
    note.hidden = false;
  }

  const shots = $('[data-shots]');
  if (files.length === 1) shots.classList.add('shots-one');
  shots.append(...files.map(media));
}

load();
