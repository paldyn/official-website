#!/usr/bin/env node
import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const SEMVER_RE = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/;

const PRODUCTS = [
  {
    id: 'branch',
    label: 'Branch',
    repo: 'paldyn/Branch-releases',
    globalName: 'BRANCH_RELEASES_SNAPSHOT',
    dataFile: 'assets/branch/releases-data.js',
    htmlFile: 'branch/releases/index.html',
    assetSrc: '../../assets/branch/releases-data.js',
    platformSpecs: [
      { key: 'mac-arm64', re: /^Branch_(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)_aarch64\.dmg$/ },
      { key: 'mac-x64', re: /^Branch_(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)_x64\.dmg$/ },
      { key: 'windows-x64', re: /^Branch_(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)_x64-setup\.exe$/ },
      { key: 'windows-arm64', re: /^Branch_(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)_arm64-setup\.exe$/ },
      { key: 'linux-x64', re: /^Branch_(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)_amd64\.AppImage$/ },
      { key: 'linux-arm64', re: /^Branch_(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)_aarch64\.AppImage$/ },
      { key: 'linux-x64-deb', re: /^Branch_(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)_amd64\.deb$/ },
      { key: 'linux-arm64-deb', re: /^Branch_(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)_arm64\.deb$/ },
      { key: 'linux-x64-rpm', re: /^Branch-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-1\.x86_64\.rpm$/ },
      { key: 'linux-arm64-rpm', re: /^Branch-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-1\.aarch64\.rpm$/ },
    ],
  },
  {
    id: 'querybase',
    label: 'QueryBase',
    repo: 'paldyn/QueryBase-releases',
    globalName: 'QUERYBASE_RELEASES_SNAPSHOT',
    dataFile: 'assets/querybase/releases-data.js',
    htmlFile: 'querybase/releases/index.html',
    assetSrc: '../../assets/querybase/releases-data.js',
    platformSpecs: [
      { key: 'mac-arm64', re: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-mac-arm64\.dmg$/ },
      { key: 'mac-x64', re: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-mac-x64\.dmg$/ },
      { key: 'windows-x64', re: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-win-x64\.exe$/ },
      { key: 'windows-arm64', re: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-win-arm64\.exe$/ },
      { key: 'linux-x64', re: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-linux-x86_64\.AppImage$/ },
      { key: 'linux-arm64', re: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-linux-arm64\.AppImage$/ },
      { key: 'linux-x64-deb', re: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-linux-amd64\.deb$/ },
      { key: 'linux-arm64-deb', re: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-linux-arm64\.deb$/ },
      { key: 'linux-x64-rpm', re: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-linux-x86_64\.rpm$/ },
      { key: 'linux-arm64-rpm', re: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-linux-aarch64\.rpm$/ },
      { key: 'linux-x64-tar', re: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-linux-x64\.tar\.gz$/ },
      { key: 'linux-arm64-tar', re: /^QueryBase-(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)-linux-arm64\.tar\.gz$/ },
    ],
  },
];

function parseArgs(argv) {
  let product = 'all';
  let dryRun = false;
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--product' && argv[i + 1]) {
      product = String(argv[++i]).trim().toLowerCase();
    } else if (arg.startsWith('--product=')) {
      product = arg.slice('--product='.length).trim().toLowerCase();
    } else if (arg === '--dry-run') {
      dryRun = true;
    } else if (arg === '--help' || arg === '-h') {
      console.log('Usage: node .github/scripts/sync-releases.mjs [--product all|branch|querybase] [--dry-run]');
      process.exit(0);
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  if (product !== 'all' && !PRODUCTS.some(p => p.id === product)) {
    throw new Error(`Unsupported product "${product}". Expected: all, branch, querybase`);
  }
  return { product, dryRun };
}

function compareSemverDesc(a, b) {
  const ma = SEMVER_RE.exec(a);
  const mb = SEMVER_RE.exec(b);
  if (!ma || !mb) return b.localeCompare(a);
  for (let i = 1; i <= 3; i += 1) {
    const diff = Number(mb[i]) - Number(ma[i]);
    if (diff !== 0) return diff;
  }
  if (ma[4] && !mb[4]) return 1;
  if (!ma[4] && mb[4]) return -1;
  return (mb[4] || '').localeCompare(ma[4] || '');
}

async function fetchAllReleases(repo, knownTags) {
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'paldyn-official-website-release-sync',
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const all = [];
  for (let page = 1; page <= 10; page += 1) {
    const url = `https://api.github.com/repos/${repo}/releases?per_page=100&page=${page}`;
    const res = await fetch(url, { headers });
    if (!res.ok) {
      throw new Error(`GitHub API ${res.status} for ${repo} (page ${page})`);
    }
    const batch = await res.json();
    if (!Array.isArray(batch) || !batch.length) break;
    all.push(...batch);
    if (batch.length < 100) break;
  }

  // GitHub's paginated /releases list can lag behind a newly published release,
  // whereas /releases/latest reflects it immediately. Merge it in so sync never
  // reverts the releases page to a previous version.
  const latestUrl = `https://api.github.com/repos/${repo}/releases/latest`;
  const latestRes = await fetch(latestUrl, { headers });
  if (latestRes.ok) {
    const latest = await latestRes.json();
    if (latest && typeof latest === 'object' && !Array.isArray(latest)) {
      all.push(latest);
    }
  } else if (latestRes.status !== 404) {
    throw new Error(`GitHub API ${latestRes.status} for ${repo} (latest)`);
  }

  // The public list can also miss a published release for days (Branch v0.25.1 since
  // 2026-12-24), which would drop it from the page once a newer one is the latest.
  // Ask for each release the page already has that is in neither answer: only a 404
  // means that it was taken down.
  const found = new Set(all.map(release => release?.tag_name));
  for (const tag of knownTags) {
    if (found.has(tag)) continue;
    const tagRes = await fetch(`https://api.github.com/repos/${repo}/releases/tags/${encodeURIComponent(tag)}`, { headers });
    if (tagRes.ok) {
      all.push(await tagRes.json());
      console.log(`${repo}: ${tag} is not in the public list, kept from its own page`);
    } else if (tagRes.status === 404) {
      console.log(`${repo}: ${tag} was taken down, removed`);
    } else {
      throw new Error(`GitHub API ${tagRes.status} for ${repo} (${tag})`);
    }
  }

  return all;
}

function snapshotTags(js, spec) {
  if (!js) return [];
  try {
    const [, list] = new RegExp(`window\\.${spec.globalName} = (\\[.*\\]);\\s*$`, 's').exec(js);
    return JSON.parse(list).map(item => item.tag);
  } catch {
    console.warn(`${spec.dataFile} could not be read and is written anew from the public list`);
    return [];
  }
}

function normalizeReleases(rawList, spec) {
  const downloadPrefix = `https://github.com/${spec.repo}/releases/download/`;
  const tagBase = `https://github.com/${spec.repo}/releases/tag/`;
  const byVersion = new Map();

  for (const raw of rawList) {
    if (!raw || raw.draft || raw.prerelease) continue;
    const rawTag = String(raw.tag_name || '').trim();
    const version = rawTag.replace(/^v/i, '');
    if (!SEMVER_RE.test(version)) continue;

    const downloads = {};
    for (const asset of raw.assets || []) {
      if (!asset?.name || !asset?.browser_download_url) continue;
      if (!asset.browser_download_url.startsWith(downloadPrefix) || !asset.browser_download_url.endsWith(`/${asset.name}`)) {
        continue;
      }
      for (const platform of spec.platformSpecs) {
        if (platform.re.test(asset.name)) {
          downloads[platform.key] = {
            name: asset.name,
            url: asset.browser_download_url,
            size: Number(asset.size) || 0,
          };
        }
      }
    }

    byVersion.set(version, {
      version,
      tag: `v${version}`,
      name: String(raw.name || `${spec.label} ${version}`).trim(),
      publishedAt: String(raw.published_at || raw.created_at || '').slice(0, 10),
      body: String(raw.body || '').replace(/\r\n?/g, '\n').trim(),
      url: `${tagBase}v${version}`,
      downloads,
    });
  }

  return [...byVersion.values()].sort((a, b) => compareSemverDesc(a.version, b.version));
}

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

async function syncProduct(spec, dryRun) {
  const dataPath = path.join(ROOT_DIR, spec.dataFile);
  const prevJs = await fs.readFile(dataPath, 'utf8').catch(() => '');
  const rawList = await fetchAllReleases(spec.repo, snapshotTags(prevJs, spec));
  const items = normalizeReleases(rawList, spec);
  if (!items.length) {
    throw new Error(`Refusing to overwrite ${spec.dataFile}: GitHub returned 0 published releases for ${spec.repo}`);
  }

  const latest = items[0];
  const serialized = JSON.stringify(items).replace(/<\/script/gi, '<\\/script');
  const nextJs = `// Initial snapshot of published ${spec.label} releases (auto-refreshed live from GitHub Releases API in releases.js).\nwindow.${spec.globalName} = ${serialized};\n`;

  const htmlPath = path.join(ROOT_DIR, spec.htmlFile);
  const dataChanged = prevJs !== nextJs;

  const prevHtml = await fs.readFile(htmlPath, 'utf8');
  const metaRe = /(<dd id="meta-latest" class="releases-meta-ver">)([^<]*)(<\/dd>)/;
  const metaMatch = metaRe.exec(prevHtml);
  if (!metaMatch) {
    throw new Error(`Could not find #meta-latest element in ${spec.htmlFile}`);
  }
  const metaChanged = metaMatch[2] !== latest.tag;

  const srcRe = new RegExp(`(<script defer src="${escapeRegExp(spec.assetSrc)}\\?v=)([^"]*)("></script>)`);
  if (!srcRe.test(prevHtml)) {
    throw new Error(`Could not find releases-data.js script tag in ${spec.htmlFile}`);
  }

  let nextHtml = prevHtml;
  if (dataChanged || metaChanged) {
    const dateCompact = (latest.publishedAt || new Date().toISOString().slice(0, 10)).replace(/-/g, '');
    const shortHash = createHash('sha256').update(nextJs).digest('hex').slice(0, 6);
    const cacheTag = `${dateCompact}-${latest.tag}-${shortHash}`;
    nextHtml = nextHtml.replace(metaRe, `$1${latest.tag}$3`).replace(srcRe, `$1${cacheTag}$3`);
  }
  const htmlChanged = nextHtml !== prevHtml;

  if (!dryRun) {
    if (dataChanged) await fs.writeFile(dataPath, nextJs, 'utf8');
    if (htmlChanged) await fs.writeFile(htmlPath, nextHtml, 'utf8');
  }

  return {
    id: spec.id,
    label: spec.label,
    latestTag: latest.tag,
    count: items.length,
    changed: dataChanged || htmlChanged,
    dataChanged,
    htmlChanged,
  };
}

async function main() {
  const { product, dryRun } = parseArgs(process.argv.slice(2));
  const targets = product === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.id === product);
  const results = [];

  for (const spec of targets) {
    const result = await syncProduct(spec, dryRun);
    results.push(result);
    const status = result.changed ? (dryRun ? 'would update' : 'updated') : 'up to date';
    console.log(`${result.label}: ${result.latestTag} (${result.count} releases) — ${status}`);
  }

  const changed = results.filter(r => r.changed);
  const summary = changed.map(r => `${r.label} ${r.latestTag}`).join(', ');
  if (process.env.GITHUB_OUTPUT) {
    await fs.appendFile(
      process.env.GITHUB_OUTPUT,
      `changed=${changed.length > 0 ? 'true' : 'false'}\nsummary=${summary}\n`,
      'utf8',
    );
  }
}

main().catch(err => {
  console.error(err?.stack || String(err));
  process.exit(1);
});
