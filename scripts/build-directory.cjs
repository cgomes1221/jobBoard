const dns = require('node:dns');
const fs = require('node:fs/promises');
const https = require('node:https');
const path = require('node:path');
const vm = require('node:vm');
const { httpsUrl, incomingCompanies, recruitingBoard } = require('../company-directory.js');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'dist');
const imageFolder = 'assets/images/job-companies/generated';
const jobBoardLogoUrl = /lever-client-logos\.|\/api\/images\/org-theme-logo\/|\/external_greenhouse_job_boards\/logos\//i;
const careersPath = /\/(?:careers?|jobs|open-positions|join-us)(?:\/|$)/i;

function publicIPv4(address) {
  const [a, b] = address.split('.').map(Number);
  return a > 0 && a < 224 && ![10, 127].includes(a)
    && !(a === 100 && b >= 64 && b <= 127)
    && !(a === 169 && b === 254) && !(a === 172 && b >= 16 && b <= 31)
    && !(a === 192 && [0, 168].includes(b)) && !(a === 198 && [18, 19].includes(b));
}

// Only fetch public HTTPS content, including after redirects.
function publicLookup(host, options, callback) {
  dns.lookup(host, { all: true, family: 4 }, (error, records) => {
    if (error) return callback(error);
    const valid = records.filter(record => publicIPv4(record.address));
    if (!valid.length) return callback(new Error('No public IPv4 address'));
    if (options.all) return callback(null, valid);
    callback(null, valid[0].address, 4);
  });
}

async function download(value, maxBytes, signal = AbortSignal.timeout(4500), redirects = 0) {
  const url = httpsUrl(value);
  if (!url || !/^[a-z0-9.-]+\.[a-z][a-z0-9-]*$/i.test(url.hostname) || redirects > 3) return null;
  try {
    const response = await new Promise((resolve, reject) => {
      const request = https.get(url, { lookup: publicLookup, signal, headers: { 'User-Agent': 'Pipeline01JobsDirectory/1.0' } }, res => {
        const status = res.statusCode;
        if (status >= 300 && status < 400 && res.headers.location) {
          res.resume();
          resolve({ redirect: res.headers.location });
          return;
        }
        if (status !== 200 || Number(res.headers['content-length']) > maxBytes) {
          res.destroy();
          resolve(null);
          return;
        }
        const chunks = [];
        let size = 0;
        res.on('data', chunk => {
          size += chunk.length;
          if (size > maxBytes) {
            resolve(null);
            res.destroy();
          } else chunks.push(chunk);
        });
        res.on('end', () => resolve({ data: Buffer.concat(chunks), url: url.href }));
        res.on('error', reject);
      });
      request.on('error', reject);
    });
    return response?.redirect
      ? await download(new URL(response.redirect, url).href, maxBytes, signal, redirects + 1)
      : response;
  } catch {
    return null;
  }
}

async function readPage(url) {
  const response = await download(url, 2_000_000);
  if (!response) return null;
  const html = response.data.toString('utf8');
  if (!/<(?:html|head|body)[\s>]/i.test(html) || /<title>[^<]*(?:not found|access denied|just a moment)/i.test(html)) return null;
  return { html, url: response.url };
}

function attribute(tag, name) {
  const match = tag.match(new RegExp('\\b' + name + '\\s*=\\s*(["\'])(.*?)\\1', 'i'));
  return match ? match[2].replaceAll('&amp;', '&') : '';
}

function absolute(link, page) {
  try { return link ? httpsUrl(new URL(link, page).href)?.href || '' : ''; } catch { return ''; }
}

function organization(page) {
  for (const match of page.html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (attribute(match[1], 'type') !== 'application/ld+json') continue;
    try {
      const json = JSON.parse(match[2]);
      const values = Array.isArray(json) ? json : [json, ...(Array.isArray(json?.['@graph']) ? json['@graph'] : [])];
      const employer = values.find(entry => entry?.hiringOrganization)?.hiringOrganization;
      if (employer) return employer;
    } catch {}
  }
  return {};
}

function iconLinks(page) {
  const icons = [...page.html.matchAll(/<link\b[^>]+>/gi)].map(([tag]) => ({
    rel: attribute(tag, 'rel'), href: absolute(attribute(tag, 'href'), page.url), size: parseInt(attribute(tag, 'sizes'), 10) || 0
  })).filter(link => /\bicon\b/i.test(link.rel) && link.href && !/\.svg(?:[?#]|$)/i.test(link.href));
  icons.sort((a, b) => b.size - a.size);
  return [...icons.slice(0, 2).map(link => link.href), new URL('/favicon.ico', page.url).href];
}

function hostedLogos(page) {
  return [...new Set([...page.html.matchAll(/https:\/\/[^\s"'<>\\]+/g)]
    .map(([link]) => link.replaceAll('&amp;', '&')).filter(link => jobBoardLogoUrl.test(link)))].slice(0, 3);
}

function isRecruitingHost(value) {
  const host = new URL(value).hostname;
  return /(?:^|\.)(?:ashbyhq\.com|lever\.co|greenhouse\.io|workable\.com|myworkdayjobs\.com|smartrecruiters\.com|polymer\.co|comeet\.com)$/i.test(host);
}

function canReadBranding(value) {
  return !isRecruitingHost(value) && !/(?:^|\.)(?:linkedin\.com|facebook\.com|instagram\.com|x\.com|twitter\.com)$/i.test(new URL(value).hostname);
}

function rasterExtension(bytes) {
  if (bytes.length < 16) return '';
  if (bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return 'png';
  if (bytes[0] === 0 && bytes[1] === 0 && bytes[2] === 1 && bytes[3] === 0) return 'ico';
  if (bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) return 'jpg';
  if (bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  return '';
}

function corporateCareers(page) {
  const origin = new URL(page.url).origin;
  const match = new URL(page.url).pathname.match(careersPath);
  if (match && /<title>[^<]*(?:career|jobs|work with us|join us)/i.test(page.html)) return origin + match.input.slice(0, match.index + match[0].length);
  return [...page.html.matchAll(/<a\b[^>]+>/gi)].map(([tag]) => absolute(attribute(tag, 'href'), page.url))
    .find(link => link.startsWith(origin + '/') && /\/(?:careers?|jobs|open-positions|join-us)\/?$/i.test(new URL(link).pathname)) || '';
}

async function resolveCompany(entries, hasLogo) {
  const explicitCareers = entries.map(job => httpsUrl(job.careersUrl)?.href).find(Boolean);
  const board = entries.map(job => recruitingBoard(job.applyUrl)).find(Boolean);
  const url = explicitCareers || board || entries[0].applyUrl;
  const page = await readPage(url) || (url !== entries[0].applyUrl ? await readPage(entries[0].applyUrl) : null);
  const boardLogos = page && !hasLogo ? hostedLogos(page) : [];
  const details = board && !hasLogo && !boardLogos.length && page?.url !== entries[0].applyUrl
    ? await readPage(entries[0].applyUrl) : null;
  const employer = (details || page) ? organization(details || page) : {};
  const explicitSite = entries.map(job => httpsUrl(job.companyWebsite)?.href).find(Boolean);
  const site = explicitSite || httpsUrl(employer.sameAs || employer.url)?.href;
  const sitePage = site && (!page || new URL(site).origin !== new URL(page.url).origin) ? await readPage(site) : null;
  let careers = explicitCareers || board || '';
  if (!careers && (sitePage || page)) {
    const candidate = corporateCareers(sitePage || page);
    if (candidate && await readPage(candidate)) careers = candidate;
  }
  if (hasLogo) return { careers };
  const employerLogo = employer.logo?.url || employer.logo;
  const logoCandidates = [
    ...((details || page) ? [absolute(typeof employerLogo === 'string' ? employerLogo : '', (details || page).url), ...boardLogos] : []),
    ...(sitePage && canReadBranding(sitePage.url) ? iconLinks(sitePage) : []),
    ...(page && canReadBranding(page.url) ? iconLinks(page) : [])
  ];
  for (const url of new Set(logoCandidates.filter(Boolean))) {
    const logo = await download(url, 450_000);
    const ext = logo && rasterExtension(logo.data);
    if (ext) return { careers, logo: logo.data, ext };
  }
  return { careers };
}

async function build() {
  const originals = await fs.readdir(root, { withFileTypes: true });
  await fs.mkdir(output, { recursive: true });
  for (const entry of originals) {
    if (entry.isFile() && /\.(?:html|css|js|txt|xml)$/i.test(entry.name)) {
      await fs.copyFile(path.join(root, entry.name), path.join(output, entry.name));
    }
  }
  await fs.cp(path.join(root, 'assets'), path.join(output, 'assets'), { recursive: true });
  const jobSource = await fs.readFile(path.join(root, 'jobs-imported.js'), 'utf8');
  const logoSource = await fs.readFile(path.join(root, 'jobs-company-logos.js'), 'utf8');
  const jobs = vm.runInNewContext(jobSource + '\nimportedJobs', {}, { timeout: 1000 });
  const existingLogos = vm.runInNewContext(logoSource + '\njobCompanyLogos', {}, { timeout: 1000 });
  const incoming = [...incomingCompanies(jobs)].sort(([a], [b]) => a.localeCompare(b));
  const careers = Object.create(null);
  const logos = Object.create(null);

  await fs.mkdir(path.join(output, imageFolder), { recursive: true });
  for (let i = 0; i < incoming.length; i += 6) {
    await Promise.all(incoming.slice(i, i + 6).map(async ([name, entries], j) => {
      const hasLogo = Object.hasOwn(existingLogos, name) || entries.some(job => job.logo);
      const found = await resolveCompany(entries, hasLogo);
      if (found.careers) careers[name] = found.careers;
      if (found.logo) {
        const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'company';
        const relative = imageFolder + '/' + (i + j + 1) + '-' + slug + '.' + found.ext;
        await fs.writeFile(path.join(output, relative), found.logo);
        logos[name] = relative;
      } else if (!hasLogo) {
        console.warn('Company directory: using initials for ' + name);
      }
      if (!found.careers) console.warn('Company directory: no careers URL for ' + name);
    }));
  }
  const target = path.join(output, 'jobs-company-logos.js');
  const jsonString = value => JSON.stringify(JSON.stringify(value));
  await fs.appendFile(target, '\nconst generatedCompanyCareers = JSON.parse(' + jsonString(careers)
    + ');\nfor (const [name, src] of Object.entries(JSON.parse(' + jsonString(logos)
    + '))) Object.defineProperty(jobCompanyLogos, name, { value: src, enumerable: true });\n');
  console.log('Company directory: ' + incoming.length + ' new employers, ' + Object.keys(logos).length + ' downloaded logos.');
}

build().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
