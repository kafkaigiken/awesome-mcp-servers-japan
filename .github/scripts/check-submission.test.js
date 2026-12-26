// Run with: node --test .github/scripts/check-submission.test.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');

const checkSubmission = require('./check-submission.js');
const { COMMENT_MARKER, evaluate, findLinks, listingSlug, parseDescription, parseEntry } = checkSubmission;

const REPOSITORY_ROOT = path.join(__dirname, '..', '..');
const TEMPLATE = fs.readFileSync(path.join(REPOSITORY_ROOT, '.github', 'PULL_REQUEST_TEMPLATE.md'), 'utf8');
const LISTING = 'https://mcpnavi.jp/servers/example-mcp/';
const PAGE = 'https://example.com/news/';
const ENTRY = '- [Example MCP](https://example.com/) - 例を検索します。';

function filledTemplate(listing = LISTING, page = PAGE) {
  return TEMPLATE
    .replace(/(listing on MCPNavi:\*\*).*/, `$1 ${listing}`)
    .replace(/(links to MCPNavi:\*\*).*/, `$1 ${page}`);
}

function fakeFetch(pages) {
  return async (url) => {
    if (!(url in pages)) return { status: 404, ok: false, url, text: async () => '' };
    const { html = '', finalUrl = url } = typeof pages[url] === 'string' ? { html: pages[url] } : pages[url];
    return { status: 200, ok: true, url: finalUrl, text: async () => html };
  };
}

const LINKED_PAGES = { [LISTING]: '', [PAGE]: `<a href="${LISTING}">MCPNavi</a>` };

function run(overrides = {}) {
  return evaluate({
    body: filledTemplate(), patch: `@@ -1 +1,2 @@\n context\n+${ENTRY}`, baseReadme: '', fetchPage: fakeFetch(LINKED_PAGES),
    ...overrides,
  });
}

test('every entry in the README has the accepted format', () => {
  const lines = fs.readFileSync(path.join(REPOSITORY_ROOT, 'README.md'), 'utf8').split('\n');
  const entryLines = lines.filter((line) => /^- \[.*\]\(http/.test(line));
  assert.ok(entryLines.length > 600);
  assert.deepEqual(entryLines.filter((line) => !parseEntry(line)), []);
});

test('the untouched template gives no URL', () => {
  assert.deepEqual(parseDescription(TEMPLATE), { listings: [], pages: [] });
  assert.deepEqual(parseDescription(null), { listings: [], pages: [] });
});

test('the filled template gives both URLs, also on the next line or as a Markdown link', () => {
  const expected = { listings: [LISTING], pages: [PAGE] };
  assert.deepEqual(parseDescription(filledTemplate()), expected);
  assert.deepEqual(parseDescription(filledTemplate(`\r\n${LISTING}`, `\r\n[news](${PAGE})`)), expected);
});

test('a listing is the same service in both languages, and other pages are no listing', () => {
  for (const url of [LISTING, 'https://mcpnavi.jp/en/servers/example-mcp?a=1#top', 'http://mcpnavi.jp/servers/example-mcp']) {
    assert.equal(listingSlug(url), 'example-mcp');
  }
  for (const url of ['https://mcpnavi.jp/', 'https://mcpnavi.jp/servers/', 'https://mcpnavi.jp/servers/filter/remote/',
    'https://mcpnavi.jp.example.com/servers/example-mcp/', 'not a url']) {
    assert.equal(listingSlug(url), null);
  }
});

test('links are read from anchors only, and nofollow is noted', () => {
  const html = `<!-- <a href="https://hidden.example/">x</a> --> <p>https://text.example/</p>
    <A class=x HREF='https://one.example/?a=1&amp;b=2' rel="noopener nofollow">1</A> <a href=https://two.example/>2</a>
    <a data-href="https://wrong.example/">3</a>`;
  assert.deepEqual(findLinks(html), [
    { href: 'https://one.example/?a=1&b=2', nofollow: true },
    { href: 'https://two.example/', nofollow: false },
  ]);
});

test('a complete submission passes', async () => {
  assert.deepEqual(await run(), { labels: ['backlink-ok'], problems: [] });
});

test('a nofollow link passes with an extra label', async () => {
  const pages = { ...LINKED_PAGES, [PAGE]: `<a rel="nofollow" href="${LISTING}">MCPNavi</a>` };
  assert.deepEqual((await run({ fetchPage: fakeFetch(pages) })).labels, ['backlink-ok', 'backlink-nofollow']);
});

test('an empty template is asked for both URLs', async () => {
  const { labels, problems } = await run({ body: TEMPLATE });
  assert.deepEqual(labels, ['listing-missing', 'backlink-missing']);
  assert.equal(problems.length, 2);
});

test('a listing that does not exist is reported', async () => {
  const { labels } = await run({ fetchPage: fakeFetch({ [PAGE]: LINKED_PAGES[PAGE] }) });
  assert.ok(labels.includes('listing-missing'));
});

test('a page without the link, or with a link to another service, does not count', async () => {
  for (const html of ['', '<a href="https://mcpnavi.jp/">x</a>', '<a href="https://mcpnavi.jp/servers/other/">x</a>']) {
    const { labels } = await run({ fetchPage: fakeFetch({ ...LINKED_PAGES, [PAGE]: html }) });
    assert.deepEqual(labels, ['backlink-missing']);
  }
});

test('GitHub and MCPNavi pages do not count, also after a redirect', async () => {
  const html = LINKED_PAGES[PAGE];
  for (const page of ['https://github.com/example/example', LISTING]) {
    const { labels } = await run({ body: filledTemplate(LISTING, page), fetchPage: fakeFetch({ [LISTING]: html, [page]: html }) });
    assert.deepEqual(labels, ['backlink-missing']);
  }
  const redirected = { ...LINKED_PAGES, [PAGE]: { html, finalUrl: 'https://github.com/example/example' } };
  assert.deepEqual((await run({ fetchPage: fakeFetch(redirected) })).labels, ['backlink-missing']);
});

test('a page that cannot be opened is reported and does not stop the check', async () => {
  const fetchPage = async (url) => {
    if (url === PAGE) throw new Error('timeout');
    return fakeFetch(LINKED_PAGES)(url);
  };
  assert.deepEqual((await run({ fetchPage })).labels, ['backlink-missing']);
});

test('wrong entry formats are reported', async () => {
  for (const line of ['- [Example](https://example.com/)', '* [Example](https://example.com/) - 例です。',
    '- [Example](example.com) - 例です。', '- [Example](https://example.com/): 例です。']) {
    const { labels } = await run({ patch: `+${line}` });
    assert.ok(labels.includes('invalid-format'), line);
  }
});

test('an address that is already listed is a duplicate, unless its line is replaced', async () => {
  const oldLine = '- [Example MCP](https://example.com) - 古い説明です。';
  assert.ok((await run({ baseReadme: oldLine })).labels.includes('duplicate'));
  const update = await run({ baseReadme: oldLine, patch: `-${oldLine}\n+${ENTRY}` });
  assert.deepEqual(update.labels, ['backlink-ok']);
});

test('a PR with no new entry is not checked', async () => {
  const moved = await run({ body: '', patch: `-${ENTRY}\n+${ENTRY}` });
  const textOnly = await run({ body: '', patch: '+新しい文です。\n+  - [開発ツール](#japan-dev-tools)' });
  for (const result of [moved, textOnly]) assert.deepEqual(result, { labels: [], problems: [] });
});

test('text from the PR cannot leave its code span or mention people', async () => {
  const { problems } = await run({ patch: '+- [x](bad) ` @someone' });
  const formatProblem = problems.join('\n');
  assert.ok(formatProblem.includes('`- [x](bad)  @someone`'));
});

function fakeGithub({ files, labels = [], comments = [] }) {
  const calls = [];
  const record = (name) => async (parameters) => { calls.push([name, parameters]); return { data: {} }; };
  const listFiles = () => {};
  const listComments = () => {};
  const listLabelsOnIssue = () => {};
  const answers = new Map([[listFiles, files], [listComments, comments],
    [listLabelsOnIssue, labels.map((name) => ({ name }))]]);
  return {
    calls,
    paginate: async (method) => answers.get(method),
    rest: {
      pulls: { listFiles },
      issues: {
        listComments, listLabelsOnIssue, addLabels: record('addLabels'), removeLabel: record('removeLabel'),
        createComment: record('createComment'), updateComment: record('updateComment'),
      },
    },
  };
}

function runWorkflow(github, body) {
  const context = { repo: { owner: 'o', repo: 'r' }, payload: { pull_request: { number: 1, body } } };
  return checkSubmission({ github, context, readmePath: path.join(REPOSITORY_ROOT, 'README.md'), fetchPage: fakeFetch(LINKED_PAGES) });
}

const README_FILE = { filename: 'README.md', patch: `+${ENTRY}` };

test('problems give labels and one comment', async () => {
  const github = fakeGithub({ files: [README_FILE] });
  await runWorkflow(github, TEMPLATE);
  assert.deepEqual(github.calls.map(([name]) => name), ['addLabels', 'createComment']);
  assert.ok(github.calls[1][1].body.startsWith(COMMENT_MARKER));
});

test('a corrected PR swaps the labels and updates the same comment', async () => {
  const comments = [
    { id: 6, user: { type: 'User' }, body: COMMENT_MARKER },
    { id: 7, user: { type: 'Bot' }, body: `${COMMENT_MARKER}\nold` },
  ];
  const github = fakeGithub({ files: [README_FILE], labels: ['backlink-missing', 'by-hand'], comments });
  await runWorkflow(github, filledTemplate());
  assert.deepEqual(github.calls.map(([name]) => name), ['addLabels', 'removeLabel', 'updateComment']);
  assert.equal(github.calls[1][1].name, 'backlink-missing');
  assert.equal(github.calls[2][1].comment_id, 7);
});

test('a README change that GitHub does not show stops the check with an error', async () => {
  await assert.rejects(runWorkflow(fakeGithub({ files: [{ filename: 'README.md', changes: 9000 }] }), ''), /README/);
});
