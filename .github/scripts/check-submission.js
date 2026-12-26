// Checks a PR that adds or updates a service, then sets labels and writes one comment.
//
// The workflow runs this file from the base branch with write permission. Everything that comes from the PR
// (its description, its diff and the pages it names) is only read as text and never run.
const fs = require('node:fs');

const COMMENT_MARKER = '<!-- check-submission -->';
const MANAGED_LABELS = [
  'listing-missing', 'backlink-ok', 'backlink-missing', 'backlink-nofollow', 'invalid-format', 'duplicate',
];
const LISTING_HOST = 'mcpnavi.jp';
// A page on these hosts is not a page on the provider's own site. A PR is itself a page on github.com.
const UNCOUNTED_HOSTS = [LISTING_HOST, 'github.com', 'githubusercontent.com'];
const MAX_URLS = 5;
const MAX_PAGE_LENGTH = 2_000_000;
const FETCH_TIMEOUT_MILLISECONDS = 20_000;
const HTML_COMMENT = /<!--[\s\S]*?-->/g;
const URL_PATTERN = /https?:\/\/[^\s<>()"'`、。「」（）]+/g;

function parseUrl(text) {
  try {
    return new URL(text);
  } catch {
    return null;
  }
}

function normalizedAddress(text) {
  return text.replace(/\/+$/, '').toLowerCase();
}

/** The service a mcpnavi.jp listing page is about, the same for the Japanese and the English page. */
function listingSlug(text) {
  const url = parseUrl(text);
  if (!url || url.hostname !== LISTING_HOST) return null;
  return url.pathname.match(/^\/(?:en\/)?servers\/([a-z0-9_-]+)\/?$/)?.[1] ?? null;
}

function isCountedPage(text) {
  const hostname = parseUrl(text)?.hostname;
  return Boolean(hostname) && !UNCOUNTED_HOSTS.some((host) => hostname === host || hostname.endsWith(`.${host}`));
}

/** The URLs a contributor filled in under the two labels of the PR template. */
function parseDescription(body) {
  const description = (body ?? '').replace(HTML_COMMENT, '');
  const urlsUnder = (label) => {
    const labelStart = description.indexOf(label);
    if (labelStart === -1) return [];
    const section = description.slice(labelStart + label.length).split(/\n(?:\*\*|- \[)/)[0];
    const urls = (section.match(URL_PATTERN) ?? []).map((url) => url.replace(/[.,]+$/, ''));
    return [...new Set(urls)].slice(0, MAX_URLS);
  };
  return { listings: urlsUnder('listing on MCPNavi'), pages: urlsUnder('links to MCPNavi') };
}

function parseEntry(line) {
  const match = line.match(/^- \[([^\]]+)\]\((https?:\/\/[^)\s]+)\) - \S.*$/);
  return match && { name: match[1], address: normalizedAddress(match[2]) };
}

/** The entry lines a PR adds and removes. A line that only moves is in neither list. */
function changedEntryLines(patch) {
  const linesWith = (sign) => patch.split('\n')
    .filter((line) => line.startsWith(sign))
    .map((line) => line.slice(1).trimEnd())
    .filter((line) => /^\s*[-*+]\s*\[/.test(line) && !line.includes('](#'));
  const added = linesWith('+');
  const removed = linesWith('-');
  return {
    added: added.filter((line) => !removed.includes(line)),
    removed: removed.filter((line) => !added.includes(line)),
  };
}

function findLinks(html) {
  const links = [];
  for (const [tag] of html.replace(HTML_COMMENT, '').matchAll(/<a\s[^>]*>/gi)) {
    const attribute = (name) => {
      const match = tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
      return match ? (match[1] ?? match[2] ?? match[3]).replaceAll('&amp;', '&').trim() : '';
    };
    const href = attribute('href');
    if (href) links.push({ href, nofollow: /\bnofollow\b/i.test(attribute('rel')) });
  }
  return links;
}

async function fetchFromWeb(url) {
  return fetch(url, {
    headers: { 'User-Agent': 'awesome-mcp-servers-japan-check/1.0', Accept: 'text/html' },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MILLISECONDS),
  });
}

/** Read one page. `failure` says why it could not be read. */
async function readPage(url, fetchPage) {
  try {
    const response = await fetchPage(url);
    if (!response.ok) return { failure: `HTTP ${response.status}` };
    return { finalUrl: response.url || url, html: (await response.text()).slice(0, MAX_PAGE_LENGTH) };
  } catch (error) {
    return { failure: error.name === 'TimeoutError' ? 'timeout' : 'connection error' };
  }
}

/** Text from a PR as inline code, so it cannot add Markdown or mention people. */
function code(text) {
  return `\`${text.replace(/[`\r\n]/g, '').slice(0, 200)}\``;
}

function problem(japanese, english, details = []) {
  return [`- ${japanese}<br>${english}`, ...details.map((detail) => `  - ${detail}`)].join('\n');
}

async function checkListings(listings, fetchPage) {
  const slugs = new Set();
  const unusable = [];
  await Promise.all(listings.map(async (listing) => {
    const slug = listingSlug(listing);
    const failure = slug ? (await readPage(listing, fetchPage)).failure : 'https://mcpnavi.jp/servers/…/';
    if (slug) slugs.add(slug);
    if (failure) unusable.push(`${code(listing)} (${failure})`);
  }));
  return { slugs, unusable };
}

async function checkBacklinks(pages, slugs, fetchPage) {
  const linked = new Map();
  const notes = [];
  await Promise.all(pages.map(async (page) => {
    if (!isCountedPage(page)) {
      notes.push(`${code(page)} (GitHub / MCPNavi)`);
      return;
    }
    const { failure, finalUrl, html } = await readPage(page, fetchPage);
    if (failure) {
      notes.push(`${code(page)} (${failure})`);
      return;
    }
    if (!isCountedPage(finalUrl)) {
      notes.push(`${code(page)} → ${code(finalUrl)}`);
      return;
    }
    const found = findLinks(html).filter(({ href }) => slugs.has(listingSlug(href)));
    if (!found.length) notes.push(`${code(page)} (リンクなし / no link)`);
    for (const { href, nofollow } of found) {
      const slug = listingSlug(href);
      linked.set(slug, linked.get(slug) || !nofollow);
    }
  }));
  const everyListingIsLinked = slugs.size > 0 && [...slugs].every((slug) => linked.has(slug));
  return { everyListingIsLinked, hasNofollow: [...linked.values()].includes(false), notes };
}

/** Decide the labels and the problems of a PR. */
async function evaluate({ body, patch, baseReadme, fetchPage = fetchFromWeb }) {
  const { added, removed } = changedEntryLines(patch);
  const labels = [];
  const problems = [];
  if (!added.length) return { labels, problems };

  const { listings, pages } = parseDescription(body);
  const { slugs, unusable } = await checkListings(listings, fetchPage);
  if (!listings.length || unusable.length) {
    labels.push('listing-missing');
    problems.push(problem(
      'PRの説明に、MCPNaviの掲載ページのURLを記載してください。未掲載のサービスは、先に[掲載依頼フォーム](https://mcpnavi.jp/forms/listing-request/)から依頼してください。',
      'Add the URL of your MCPNavi listing to the PR description. If the service has no listing yet, first send the [listing request form](https://mcpnavi.jp/forms/en/listing-request/).',
      unusable,
    ));
  }

  const { everyListingIsLinked, hasNofollow, notes } = await checkBacklinks(pages, slugs, fetchPage);
  if (everyListingIsLinked) {
    labels.push('backlink-ok');
    if (hasNofollow) labels.push('backlink-nofollow');
  } else {
    labels.push('backlink-missing');
    problems.push(problem(
      '提供元のサイトから、MCPNaviの掲載ページへのリンクを確認できませんでした。リンクを設置し、そのページのURLをPRの説明に記載してください。GitHubのページは対象外です。',
      'We could not find a link from your own site to your MCPNavi listing. Add the link, then put the URL of that page in the PR description. A page on GitHub does not count.',
      notes,
    ));
  }

  const malformed = added.filter((line) => !parseEntry(line));
  if (malformed.length) {
    labels.push('invalid-format');
    problems.push(problem(
      '1つのサービスを、次の形式の1行で書いてください。 `- [サービス名](https://example.com/) - サービスでできることを1文で説明します。`',
      'Write one service on one line in this format: `- [Service name](https://example.com/) - One sentence that says what the service does.`',
      malformed.slice(0, 10).map(code),
    ));
  }

  const listedAddresses = new Set(baseReadme.split('\n').map((line) => line.trimEnd())
    .filter((line) => !removed.includes(line)).map((line) => parseEntry(line)?.address).filter(Boolean));
  const duplicates = added.filter((line) => listedAddresses.has(parseEntry(line)?.address));
  if (duplicates.length) {
    labels.push('duplicate');
    problems.push(problem(
      '同じURLのサービスがすでに一覧にあります。同じサービスの場合は、今ある行を更新してください。',
      'The list already has an entry with this URL. If it is the same service, update the existing line.',
      duplicates.slice(0, 10).map(code),
    ));
  }
  return { labels, problems };
}

function commentBody(problems) {
  const lines = problems.length ? [
    'PRをありがとうございます。次の点を修正してください。PRを更新すると、もう一度自動で確認します。',
    '',
    'Thank you for the PR. Please fix the points below. The check runs again when you update the PR.',
    '',
    ...problems,
    '',
    '書き方と条件 / Requirements: [CONTRIBUTING.md](../blob/main/CONTRIBUTING.md)',
  ] : [
    '修正をありがとうございます。自動で確認する項目に、問題は残っていません。担当者が内容を確認してからマージします。',
    '',
    'Thank you for the changes. The automatic check found no remaining problems. A person checks the PR before we merge it.',
  ];
  return [COMMENT_MARKER, ...lines].join('\n');
}

async function checkSubmission({ github, context, readmePath = 'README.md', fetchPage = fetchFromWeb }) {
  const { number, body } = context.payload.pull_request;
  const issue = { ...context.repo, issue_number: number };
  const { issues, pulls } = github.rest;

  const files = await github.paginate(pulls.listFiles, { ...context.repo, pull_number: number, per_page: 100 });
  const readme = files.find(({ filename }) => filename === 'README.md');
  if (readme?.changes && !readme.patch) throw new Error('GitHub gave no diff for README.md. Check this PR by hand.');

  const { labels, problems } = await evaluate({
    body, patch: readme?.patch ?? '', baseReadme: fs.readFileSync(readmePath, 'utf8'), fetchPage,
  });

  const currentLabels = (await github.paginate(issues.listLabelsOnIssue, { ...issue, per_page: 100 })).map(({ name }) => name);
  const newLabels = labels.filter((name) => !currentLabels.includes(name));
  if (newLabels.length) await issues.addLabels({ ...issue, labels: newLabels });
  for (const name of MANAGED_LABELS) {
    if (currentLabels.includes(name) && !labels.includes(name)) await issues.removeLabel({ ...issue, name });
  }

  const comments = await github.paginate(issues.listComments, { ...issue, per_page: 100 });
  const ownComment = comments.find((comment) => comment.user?.type === 'Bot' && comment.body?.startsWith(COMMENT_MARKER));
  const text = commentBody(problems);
  if (ownComment) {
    if (ownComment.body !== text) await issues.updateComment({ ...context.repo, comment_id: ownComment.id, body: text });
  } else if (problems.length) {
    await issues.createComment({ ...issue, body: text });
  }
}

module.exports = Object.assign(checkSubmission, {
  COMMENT_MARKER, evaluate, findLinks, listingSlug, parseDescription, parseEntry,
});
