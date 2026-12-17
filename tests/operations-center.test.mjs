import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFile, readdir } from 'node:fs/promises';

const html = await readFile(new URL('../operations-center.html', import.meta.url), 'utf8');
const css = await readFile(new URL('../operations-center.css', import.meta.url), 'utf8');
const js = await readFile(new URL('../operations-center.js', import.meta.url), 'utf8');
const application = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const dashboard = await readFile(new URL('../dashboard.html', import.meta.url), 'utf8');
const progress = await readFile(new URL('../progress.html', import.meta.url), 'utf8');
const customerOperations = await readFile(new URL('../customer-operations.js', import.meta.url), 'utf8');
const auth = await readFile(new URL('../auth.js', import.meta.url), 'utf8');

test('Operations Center is the one Settings workspace destination and R&D Highlights opens first', () => {
  assert.equal((dashboard.match(/id="settingsOperationsCenterOpen"/g) || []).length, 1);
  assert.match(application, /operations-center\.html\?release=rd-highlights/);
  assert.doesNotMatch(dashboard, /id="settingsWorkspacesCard"|id="settingsWorkspaceSelect"/);
  assert.doesNotMatch(dashboard, /<option value="(?:build-board|integration-readiness|feature-catalog|progress|feedback|feedback-admin)\.html">/);
  assert.match(html, /id="tab-highlights"[\s\S]*aria-selected="true"/);
  assert.ok(html.indexOf('id="tab-highlights"') < html.indexOf('id="tab-reports"'));
  const order = [...html.matchAll(/data-tab="([^"]+)"/g)].map(([, key]) => key);
  assert.deepEqual(order.slice(-3), ['access', 'incidents', 'reports']);
  assert.match(html, /id="reportsFrame"[^>]+src="progress\.html\?embed=1&amp;release=tracker-eol"/);
  assert.match(html, /class="operations-tab--deprecated"[^>]+id="tab-reports"[\s\S]*?<span class="operations-tab__status">Deprecated<\/span>/);
  assert.match(css, /\.operations-tabs \.operations-tab--deprecated\[aria-selected="true"\]/);
  assert.match(css, /#panel-reports, #reportsFrame \{ background: #0f172a; \}/);
  assert.match(js, /frame\.id === 'reportsFrame' \? '#0f172a' : 'transparent'/);
  assert.match(js, /frame\.id === 'readinessFrame'/);
  assert.match(js, /\.workspace-header \.header-actions > a \{ display: none !important; \}/);
  assert.match(js, /\.workspace-header \.header-actions \{[\s\S]*justify-content: flex-end !important/);
  assert.match(html, /src="operations-center\.js\?v=10"/);
  assert.match(js, /activate\(requestedTab \|\| 'highlights'/);
});

test('the consolidated tabs preserve every existing operational workspace', () => {
  for (const tab of ['highlights', 'reports', 'customers', 'build', 'readiness', 'features', 'patents', 'feedback', 'settings', 'access', 'incidents']) {
    assert.match(html, new RegExp(`data-tab="${tab}"`));
    assert.match(html, new RegExp(`data-panel="${tab}"`));
  }
  for (const path of ['build-board.html?embed=1', 'integration-readiness.html?embed=1', 'feature-catalog.html?embed=1', 'patent-workspace.html?embed=1']) {
    assert.match(html, new RegExp(path.replace(/[.?]/g, '\\$&')));
  }
  assert.match(js, /feedback-admin\.html\?embed=1/);
  assert.match(js, /feedback\.html\?embed=1/);
  assert.match(css, /max-width: 1180px/);
  assert.match(css, /@media \(max-width: 760px\)/);
});

test('Incidents loads on demand and keeps report files out of the public shell', async () => {
  assert.match(html, /id="tab-incidents" aria-controls="panel-incidents"/);
  assert.match(html, /id="panel-incidents" role="tabpanel" aria-labelledby="tab-incidents" data-panel="incidents" hidden/);
  assert.match(js, /if \(next === 'incidents'\)[\s\S]*?import\('\.\/operations-incidents\.js\?v=2'\)/);
  const source = await readFile(new URL('../operations-incidents.js', import.meta.url), 'utf8');
  assert.match(source, /api\.getAsset\(key, asset.id, session\)/);
  assert.doesNotMatch(source, /innerHTML|localStorage|sessionStorage|fetch\(/);
  assert.doesNotMatch(html + source, /data:application\/pdf|incident[^'"\n]*\.pdf["']\s*target=/i);
});

test('incident upload is versioned, retryable and deduplicated in the signed-in workspace', async () => {
  const { addIncident } = await import('../operations-incidents.js');
  const session = { correlationId: 'test' };
  const details = { title: 'Review', summary: 'Example', date: '2026-01-01', decision: '' };
  const file = new File(['%PDF-1.7\nexample'], 'report.pdf', { type: 'application/pdf' });
  const state = { workspace: null, assets: [] };
  let conflict = true;
  const api = {
    get(name, auth) {
      assert.equal(name, 'operations-incidents');
      assert.equal(auth, session);
      return state;
    },
    save(name, { document, expectedVersion }, auth) {
      assert.equal(name, 'operations-incidents');
      assert.equal(auth, session);
      assert.equal(expectedVersion, state.workspace?.version || 0);
      if (expectedVersion && conflict) {
        conflict = false;
        state.workspace.version++;
        throw Object.assign(new Error('conflict'), { status: 409 });
      }
      state.workspace = { document, version: expectedVersion + 1 };
      return state;
    },
    async uploadAsset(name, pdf, { section, session: auth }) {
      assert.equal(name, 'operations-incidents');
      assert.equal(auth, session);
      assert.equal(section, 'reports');
      const hash = await crypto.subtle.digest('SHA-256', await pdf.arrayBuffer());
      const asset = { id: String(state.assets.length + 1), section_key: section, content_hash: 'sha256:' + Buffer.from(hash).toString('hex') };
      state.assets.push(asset);
      return { asset };
    }
  };
  await assert.rejects(addIncident(api, session, details, new File(['wrong'], 'no.pdf')), /Choose a PDF/);
  assert.equal(state.workspace, null);
  await assert.rejects(addIncident(api, session, details, file), { status: 409 });
  const result = await addIncident(api, session, details, file);
  assert.deepEqual(result.workspace.document.incidents, [{ ...details, assetId: '1', number: 1 }]);
  await assert.rejects(addIncident(api, session, details, file), /already in the register/);
  assert.equal(state.assets.length, 1);
  const second = new File(['%PDF-1.7\nsecond'], 'second.pdf', { type: 'application/pdf' });
  await addIncident(api, session, details, second);
  assert.deepEqual(state.workspace.document.incidents.map(item => item.number), [2, 1]);
});

test('the real workspace client authenticates the entire first incident save and readback', async () => {
  const { addIncident } = await import('../operations-incidents.js');
  const clientSource = await readFile(new URL('../application-client.js', import.meta.url), 'utf8');
  const session = { accessToken: 'example-token', organizationId: 'example-org' };
  const file = new File(['%PDF-1.7\nexample'], 'report.pdf', { type: 'application/pdf' });
  const hash = await crypto.subtle.digest('SHA-256', await file.arrayBuffer());
  const asset = { id: 'a1', section_key: 'reports', content_hash: 'sha256:' + Buffer.from(hash).toString('hex') };
  const methods = [];
  const state = { workspace: null, assets: [] };
  const context = {
    Blob, URL, URLSearchParams, MXGENIUS_CONFIG: {},
    fetch: async (url, { headers, method, body }) => {
      assert.equal(headers.Authorization, 'Bearer example-token');
      assert.equal(headers['X-MXG-Organization-ID'], session.organizationId);
      assert.ok(url.startsWith('/api/project-workspaces/operations-incidents'));
      methods.push(method);
      if (method === 'PUT') {
        const save = JSON.parse(body);
        assert.equal(save.expected_version, state.workspace?.version || 0);
        state.workspace = { version: save.expected_version + 1, document: save.document };
      }
      if (method === 'POST') {
        assert.equal(body, file);
        assert.match(url, /section=reports/);
        state.assets.push(asset);
        return Response.json({ asset });
      }
      if (url.endsWith('/assets/a1/content')) return new Response(file);
      return Response.json(state);
    }
  };
  vm.runInNewContext(clientSource, context);
  const api = context.MXApplicationClient.projectWorkspaces;
  const result = await addIncident(api, session, { title: 'Review', date: '2026-01-01', summary: 'Sample' }, file);
  const entry = result.workspace.document.incidents[0];
  const saved = await api.getAsset('operations-incidents', entry.assetId, session);
  assert.equal(await saved.text(), await file.text());
  assert.deepEqual(methods, ['GET', 'PUT', 'POST', 'PUT', 'GET']);
});

test('embedded Build keeps its save controls visible for persistent checklist updates', () => {
  assert.match(js, /frame\.id === 'buildFrame'/);
  assert.match(js, /\.board-header \{/);
  assert.match(js, /\.board-header \.header-actions/);
  assert.match(js, /\$\{buildControls\}/);
});

test('provider settings own the server-managed JetNet connection', () => {
  assert.doesNotMatch(dashboard, /id="settingsJetNetCard"/);
  assert.match(html, /id="tab-settings"[\s\S]*id="panel-settings"/);
  assert.match(html, /id="settingsJetNetCard"[\s\S]*JetNet Connection/);
  assert.match(js, /MXApplicationClient\.jetnetConnection\.get/);
  assert.match(js, /MXApplicationClient\.jetnetConnection\.put/);
  assert.match(js, /MXApplicationClient\.jetnetConnection\.delete/);
  assert.match(js, /authenticatedSession\(\{ forceRefresh: true \}\)/);
  assert.doesNotMatch(js, /localStorage|sessionStorage/);
});

test('provider settings own one staged model-context uploader for files and folders', () => {
  assert.doesNotMatch(dashboard, /settingsContentUploadInput|settingsContentUploadChoose|Content Expansion/);
  assert.match(html, /id="settingsModelKnowledgeCard"[\s\S]*Model Knowledge/);
  assert.match(html, /id="settingsModelKnowledgeFiles"[^>]+multiple/);
  assert.match(html, /id="settingsModelKnowledgeFolder"[^>]+webkitdirectory[^>]+multiple/);
  assert.match(html, /id="settingsModelKnowledgePublish"[\s\S]*Publish to model context/);
  assert.match(js, /MXApplicationClient\.content\.upload/);
  assert.match(js, /result\.status !== 'available_in_model_context'/);
  assert.match(js, /Number\(result\.indexed_chunks\) > 0/);
  assert.match(js, /webkitRelativePath/);
  assert.match(js, /50 \* 1024 \* 1024/);
  assert.match(css, /\.model-knowledge-list/);
});

test('R&D Highlights preserves report videos and adds the four hardware build recordings', async () => {
  const reportsRoot = new URL('../Generated Reports/', import.meta.url);
  const weekFolders = (await readdir(reportsRoot, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory() && /^week-\d+$/.test(entry.name));
  const expected = [];
  for (const folder of weekFolders) {
    const reportUrl = new URL(`${folder.name}/${folder.name}-report.md`, reportsRoot);
    let report;
    try {
      report = await readFile(reportUrl, 'utf8');
    } catch (error) {
      if (error?.code === 'ENOENT') continue;
      throw error;
    }
    for (const match of report.matchAll(/🎬\s+\*\*Video:\*\*\s*(.+)/g)) {
      expected.push(`Generated Reports/${folder.name}/${match[1].trim()}`);
    }
  }

  const catalog = [...html.matchAll(/data-report-video="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(expected.length, 7);
  assert.deepEqual(catalog.toSorted(), expected.toSorted());
  const buildVideos = [...html.matchAll(/data-build-video="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(buildVideos.toSorted(), [
    'media/build/2026-10-07/flir-exploded-assembly.mp4',
    'media/build/2026-10-07/mxgenius-logo-print.mp4',
    'media/build/2026-10-07/xdrive-exploded-assembly.mp4',
    'media/build/2026-10-23/xdrive-v7-bench-walkthrough.mp4'
  ]);
  assert.equal((html.match(/<video controls playsinline preload="metadata"/g) || []).length, expected.length + buildVideos.length);
  for (const path of [...expected, ...buildVideos]) {
    const encoded = path.split('/').map((segment) => encodeURIComponent(segment)).join('/');
    assert.ok(html.includes(`https://media.githubusercontent.com/media/MxGenius-io/mxgenius.io/main/${encoded}`), path);
  }
  for (const path of buildVideos) {
    await readFile(new URL(`../${path}`, import.meta.url));
    await readFile(new URL(`../${path.replace(/\.mp4$/, '.jpg')}`, import.meta.url));
    assert.ok(html.includes(`poster="${path.replace(/\.mp4$/, '.jpg')}"`));
  }
  for (const path of [
    'media/build/2026-11-09/xdrive-compute-cartridge.jpg',
    'media/build/2026-11-09/xdrive-cooling-package.jpg',
    'media/build/2026-11-09/xdrive-reinforced-footer.jpg',
    'media/build/2026-10-23/xdrive-v7-authored-exploded.png',
    'media/build/2026-10-23/xdrive-v7-viewer-exploded.png',
    'media/build/2026-10-23/xdrive-concept-dewalt.webp',
    'media/build/2026-10-23/xdrive-concept-makita.webp',
    'media/build/2026-10-23/xdrive-concept-milwaukee.webp'
  ]) {
    await readFile(new URL(`../${path}`, import.meta.url));
    assert.ok(html.includes(path), path);
  }
  assert.match(html, /Completion and mounting fit remain to be confirmed/);
  assert.match(html, /data-build-update="2026-11-09"/);
  assert.match(html, /XDrive enters V1/);
  assert.match(html, /data-build-update="2026-10-16"/);
  assert.match(html, /build-readiness-2026-11-09\.html/);
  assert.match(html, /build-readiness-2026-10-23\.html/);
  assert.match(html, /build-readiness-2026-10-16\.html/);
  const currentRecord = await readFile(new URL('../build-readiness-2026-11-09.html', import.meta.url), 'utf8');
  const previousRecord = await readFile(new URL('../build-readiness-2026-10-23.html', import.meta.url), 'utf8');
  const buildRecord = await readFile(new URL('../build-readiness-2026-10-16.html', import.meta.url), 'utf8');
  const archive = await readFile(new URL('../build-readiness-2026-10-07.html', import.meta.url), 'utf8');
  assert.match(archive, /October 7 archive\.[\s\S]*build-readiness-2026-11-09\.html/);
  assert.match(buildRecord, /October 16 concept-stage archive\.[\s\S]*build-readiness-2026-11-09\.html/);
  assert.match(previousRecord, /October 23 build archive\.[\s\S]*build-readiness-2026-11-09\.html/);
  assert.match(previousRecord, /Current state: the V7 enclosure is the active build candidate/);
  assert.match(previousRecord, /five enclosure parts, calibrated Raspberry Pi reference board/);
  assert.match(previousRecord, /ready to test rather than field accepted/);
  assert.match(previousRecord, /reinforced battery-handle/);
  assert.match(currentRecord, /XDrive enters V1/);
  assert.match(currentRecord, /cordless-tool-battery-powered field appliance/);
  assert.match(currentRecord, /Milled aluminum/);
  assert.match(currentRecord, /Flexible printed elastomer filament/);
  assert.match(currentRecord, /40 mm-class speaker/);
  assert.match(currentRecord, /Six-fastener target/);
  assert.match(currentRecord, /End-of-week target/);
  assert.match(currentRecord, /build-readiness-2026-10-16\.html/);
  assert.match(currentRecord, /build-readiness-2026-10-07\.html/);
  for (const path of [
    'media/build/2026-11-09/xdrive-compute-cartridge.jpg',
    'media/build/2026-11-09/xdrive-cooling-package.jpg',
    'media/build/2026-11-09/xdrive-reinforced-footer.jpg',
    'media/build/2026-11-09/xdrive-cartridge-engineering.png'
  ]) {
    await readFile(new URL(`../${path}`, import.meta.url));
    assert.ok(currentRecord.includes(path), path);
  }
  assert.match(buildRecord, /2 in including wires/);
  assert.match(buildRecord, /V1 field acceptance stays open/);
  const hardwarePhotos = [...buildRecord.matchAll(/<img src="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(hardwarePhotos.length, 9);
  assert.match(buildRecord, /drill-style grip/);
  assert.match(buildRecord, /retention strap/);
  for (const path of hardwarePhotos) await readFile(new URL(`../${path}`, import.meta.url));
  assert.match(js, /if \(next !== 'highlights'\) highlightVideos\.forEach\(\(video\) => video\.pause\(\)\)/);
  assert.match(js, /candidate !== video && !candidate\.paused/);
});

test('the access registry moved out of Settings and remains server-managed', () => {
  assert.doesNotMatch(dashboard, /id="betaWhitelist(?:Input|AddBtn|Tags|Status)"/);
  assert.match(html, /id="accessRuleInput"/);
  assert.match(html, /id="accessRuleRows"/);
  assert.match(js, /MXApplicationClient\.betaAccess\.list/);
  assert.match(js, /MXApplicationClient\.betaAccess\.add/);
  assert.match(js, /MXApplicationClient\.betaAccess\.delete/);
  assert.doesNotMatch(js, /localStorage|sessionStorage/);
});

test('Operations Center participates in the authenticated return boundary', () => {
  assert.match(auth, /dashboard\|operations-center\|progress/);
  assert.match(auth, /operations-center\|progress\|patent-workspace/);
  assert.match(html, /id="auth-gate"/);
  assert.match(html, /src="auth\.js\?v=\d+"/);
  assert.match(html, /src="application-client\.js\?v=\d+"/);
});

test('the retired weekly tracker points to the active scaled workspaces', () => {
  assert.match(progress, /Progress tracking has matured\./);
  assert.match(progress, /active work now lives in Build, Readiness, and R&amp;D Highlights/);
  assert.match(progress, /This tracker remains available as the historical record\./);
  assert.doesNotMatch(progress, /Weekly tracker retired · extension continues/);
  assert.match(progress, /class="weekly-report-section expanded"/);
  assert.match(progress, /<span class="timeline-week">Extension<\/span>/);
  assert.match(progress, /Sep 14 - Sep 16, 2026/);
  assert.match(progress, /<span class="week-status eol">EOL<\/span>/);
  assert.match(progress, /reached end of life on September 16/);
  assert.doesNotMatch(progress, /Draft Update|delivery-extension-2026-09-14\/delivery-extension-draft\.html|Open ended/);
  assert.match(progress, /<details class="legacy-plan">/);
  assert.doesNotMatch(progress, /updateCountdown|getElementById\('countdown'\)/);
});

test('customer operations accepts both RFC 3339 and OffsetDateTime tuple timestamps', () => {
  assert.match(customerOperations, /Array\.isArray\(value\)/);
  assert.match(customerOperations, /Date\.UTC\(year, 0, 1/);
  assert.match(customerOperations, /offsetMilliseconds/);
  assert.match(customerOperations, /date = new Date\(value\)/);
});
