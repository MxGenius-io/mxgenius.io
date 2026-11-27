import assert from 'node:assert/strict';
import { access, readFile, readdir } from 'node:fs/promises';
import { test } from 'node:test';

const dashboard = await readFile(new URL('../dashboard.html', import.meta.url), 'utf8');
const rootReadme = await readFile(new URL('../README.md', import.meta.url), 'utf8');
const featureCatalog = await readFile(new URL('../FEATURES.md', import.meta.url), 'utf8');
const featureCatalogPage = await readFile(new URL('../feature-catalog.html', import.meta.url), 'utf8');
const operationsCenter = await readFile(new URL('../operations-center.html', import.meta.url), 'utf8');
const operationsCenterScript = await readFile(new URL('../operations-center.js', import.meta.url), 'utf8');
const customerOperations = await readFile(new URL('../customer-operations.js', import.meta.url), 'utf8');
const landing = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const application = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const client = await readFile(new URL('../application-client.js', import.meta.url), 'utf8');
const cache = await readFile(new URL('../cache.js', import.meta.url), 'utf8');
const caseWorkspace = await readFile(new URL('../case-workspace.js', import.meta.url), 'utf8');
const demoVisuals = await readFile(new URL('../demo-visual-registry.js', import.meta.url), 'utf8');
const realtimeClient = await readFile(new URL('../realtime-client.js', import.meta.url), 'utf8');
const capabilityWorkbench = await readFile(new URL('../capability-workbench.js', import.meta.url), 'utf8');
const runtimeConfig = await readFile(new URL('../runtime-config.js', import.meta.url), 'utf8');
const auth = await readFile(new URL('../auth.js', import.meta.url), 'utf8');
const viewer = await readFile(new URL('../3d-viewer/index.html', import.meta.url), 'utf8');
const viewerVrButton = await readFile(new URL('../3d-viewer/lib/webxr/VRButton.js', import.meta.url), 'utf8');
const xrMediaPanel = await readFile(new URL('../3d-viewer/xr-media-panel.js', import.meta.url), 'utf8');
const xrAnimationScrubber = await readFile(new URL('../3d-viewer/xr-animation-scrubber.js', import.meta.url), 'utf8');
const xrMaintenanceHud = await readFile(new URL('../3d-viewer/xr-maintenance-hud.js', import.meta.url), 'utf8');
const xrUiAudio = await readFile(new URL('../xr-ui-audio.js', import.meta.url), 'utf8');
const xrGlobeHud = await readFile(new URL('../xr-globe-hud.js', import.meta.url), 'utf8');
const globeVr = await readFile(new URL('../globe-vr.html', import.meta.url), 'utf8');
const onboarding = await readFile(new URL('../onboarding.js', import.meta.url), 'utf8');
const onboardingStyles = await readFile(new URL('../onboarding.css', import.meta.url), 'utf8');
const dashboardSplash = await readFile(new URL('../dashboard-splash.js', import.meta.url), 'utf8');
const dashboardSplashStyles = await readFile(new URL('../dashboard-splash.css', import.meta.url), 'utf8');
const soundSettings = await readFile(new URL('../sound-settings.js', import.meta.url), 'utf8');
const soundStorage = await readFile(new URL('../sound-storage.js', import.meta.url), 'utf8');
const soundCueSchema = await readFile(new URL('../assets/xr-ui-fx/sound-cues.csv', import.meta.url), 'utf8');
const guidedTooltip = await readFile(new URL('../guided-tooltip.js', import.meta.url), 'utf8');
const guidedTooltipStyles = await readFile(new URL('../guided-tooltip.css', import.meta.url), 'utf8');
const tooltipManifest = JSON.parse(
  await readFile(new URL('../services/mcp/config/environment-manifest.json', import.meta.url), 'utf8')
);
const tooltipVoiceoverMaster = await readFile(
  new URL('../assets/xr-ui-fx/audio/tooltips/scripts/voiceover-master.txt', import.meta.url),
  'utf8'
);
const viewerNavigationCaptions = await readFile(
  new URL('../assets/xr-ui-fx/audio/tooltips/captions/3d-viewer-navigation.vtt', import.meta.url),
  'utf8'
);
const applicationStyles = await readFile(new URL('../app-styles.css', import.meta.url), 'utf8');
const modelCatalog = JSON.parse(await readFile(new URL('../3d-viewer/models.json', import.meta.url), 'utf8'));
const fleetProxy = await readFile(new URL('../services/fleet-proxy/server.js', import.meta.url), 'utf8');
const gitAttributes = await readFile(new URL('../.gitattributes', import.meta.url), 'utf8');
const mcpGitAttributes = await readFile(new URL('../services/mcp/.gitattributes', import.meta.url), 'utf8');
const liveProbe = await readFile(new URL('../scripts/live-field-probe.mjs', import.meta.url), 'utf8');
const pagesWorkflow = await readFile(new URL('../.github/workflows/deploy.yml', import.meta.url), 'utf8');
const packageManifest = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
const rustToolchain = await readFile(new URL('../services/mcp/rust-toolchain.toml', import.meta.url), 'utf8');
const reportDisplay = await readFile(new URL('../report-display.html', import.meta.url), 'utf8');
const progress = await readFile(new URL('../progress.html', import.meta.url), 'utf8');
const week19Report = await readFile(new URL('../Generated Reports/week-19/week-19-report.md', import.meta.url), 'utf8');
const week22Report = await readFile(new URL('../Generated Reports/week-22/week-22-report.md', import.meta.url), 'utf8');
const week23Report = await readFile(new URL('../Generated Reports/week-23/week-23-report.md', import.meta.url), 'utf8');
const week23ReportScript = await readFile(new URL('../Generated Reports/week-23/week-23-report.js', import.meta.url), 'utf8');

function matches(pattern, text = dashboard) {
  return [...text.matchAll(pattern)].map((match) => match[1]);
}

test('dashboard element IDs are unique', () => {
  const ids = matches(/\bid="([^"]+)"/g);
  const duplicates = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))].sort();
  assert.deepEqual(duplicates, []);
});

test('landing ChatGPT link uses the locally bundled official OpenAI Blossom', async () => {
  assert.match(landing, /class="gpt-icon"[\s\S]*src="assets\/openai-blossom-white\.svg"/);
  await access(new URL('../assets/openai-blossom-white.svg', import.meta.url));
});

test('landing navigation uses the canonical MxGenius logo asset', async () => {
  assert.match(landing, /<img class="brand-logo" src="assets\/mxgenius_logo\.png" alt="MxGenius logo">/);
  assert.doesNotMatch(landing, /class="brand-mark"/);
  await access(new URL('../assets/mxgenius_logo.png', import.meta.url));
});

test('landing desktop navigation keeps the authenticated dashboard action on one line', () => {
  assert.match(landing, /\.brand \{[^}]*flex: 0 0 auto;[^}]*white-space: nowrap;/);
  assert.match(landing, /\.nav-links a \{[^}]*white-space: nowrap;/);
  assert.match(landing, /\.nav-links \.nav-cta \{[^}]*min-width: 132px;[^}]*display: inline-flex;[^}]*justify-content: center;/);
  assert.equal((landing.match(/class="nav-marketing-link"/g) || []).length, 4);
  assert.match(landing, /@media \(max-width: 980px\) \{[\s\S]*?\.nav-marketing-link \{ display: none; \}/);
  assert.match(landing, /@media \(max-width: 760px\) \{[\s\S]*?\.nav-links\.open \.nav-marketing-link \{ display: block; \}/);
  assert.match(landing, /@media \(max-width: 760px\) \{[\s\S]*?\.nav-links \.nav-cta \{[^}]*width: 100%;[^}]*display: flex;/);
});

test('public landing offers the PIN-based live service entrance', () => {
  assert.match(landing, /href="witness\.html">Join live service/);
  assert.doesNotMatch(landing, /witness\.html\?invite=/);
});

test('every navigation tab resolves to exactly one panel', () => {
  const tabs = matches(/\bdata-tab="([^"]+)"/g);
  assert.deepEqual(tabs.sort(), ['3d-viewer', 'case', 'dashboard', 'settings']);

  for (const tab of tabs) {
    const escaped = tab.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const panelCount = (dashboard.match(new RegExp(`id="tab-${escaped}"`, 'g')) || []).length;
    assert.equal(panelCount, 1, `tab-${tab} should exist exactly once`);
  }

  assert.doesNotMatch(dashboard, /id="tab-parts"/);
});

test('critical retained surfaces remain present', () => {
  const requiredIds = [
    'tab-dashboard',
    'tab-3d-viewer',
    'tab-settings',
    'globeViz',
    'aircraftGrid',
    'acDetailModal',
    'ai-chat-panel',
    'tab-case'
  ];

  for (const id of requiredIds) {
    assert.match(dashboard, new RegExp(`id="${id}"`), `${id} should remain present`);
  }
  assert.match(application, /function buildMROSignals\(/, 'fleet triage attributes should remain available');
});

test('Pages release retains generated report content', () => {
  assert.match(
    pagesWorkflow,
    /cp -R --[^\n]*"Generated Reports"[^\n]*_site\//,
    'the Pages artifact must include the report scripts, images, and media referenced by report-display.html'
  );
  assert.doesNotMatch(pagesWorkflow, /cp -R --[^\n]*"Training Data"/);
  assert.match(pagesWorkflow, /rm -f -- _site\/_local-preview\.html[\s\S]*_site\/tmp_demo_guide\.png/);
  assert.match(pagesWorkflow, /find "_site\/Generated Reports\/drafts" -type f ! -name '\*\.html' -delete/);
  assert.doesNotMatch(pagesWorkflow, /\*\.md CNAME _site/);
});

test('Pages validation uses supported and reproducible toolchains', () => {
  assert.equal(packageManifest.engines.node, '>=24');
  assert.match(pagesWorkflow, /uses: actions\/checkout@v7/g);
  assert.match(pagesWorkflow, /uses: actions\/setup-node@v7/);
  assert.match(pagesWorkflow, /node-version: '24'/);
  assert.match(pagesWorkflow, /uses: actions\/configure-pages@v6/);
  assert.match(pagesWorkflow, /uses: actions\/upload-pages-artifact@v5/);
  assert.match(pagesWorkflow, /uses: actions\/deploy-pages@v5/);
  assert.match(
    pagesWorkflow,
    /deploy:[\s\S]*Materialize guided tooltip videos[\s\S]*git lfs pull --include="assets\/xr-ui-fx\/visual\/tooltips\/\*\.mp4" --exclude=""[\s\S]*Assemble static release/,
    'the Pages release must materialize Git LFS video payloads before assembling the site'
  );
  assert.doesNotMatch(
    pagesWorkflow,
    /deploy:[\s\S]*uses: actions\/checkout@v7\s+with:\s+lfs: true/,
    'the Pages release must not download multi-gigabyte report videos when only tooltip media changed'
  );
  assert.match(pagesWorkflow, /toolchain: 1\.98\.0/);
  assert.match(
    pagesWorkflow,
    /cp -- services\/mcp\/config\/environment-manifest\.json _site\/services\/mcp\/config\/environment-manifest\.json/,
    'the Pages release must publish the same environment manifest compiled by the server'
  );
  assert.match(rustToolchain, /channel = "1\.98\.0"/);
  assert.doesNotMatch(pagesWorkflow, /node-version: '20'/);
});

test('report display preserves external image schemes and constrains report media', () => {
  assert.match(
    reportDisplay,
    /externalSource = \/\^\(\?:https\?:\|data:\|blob:\)/,
    'data and remote image sources must not have their URI schemes encoded'
  );
  assert.match(reportDisplay, /\.report-image\s*\{[\s\S]*max-height:\s*72vh/);
});

test('progress tracker retires cleanly into the scaled operations workspaces', () => {
  assert.match(progress, /Progress tracking has matured\./);
  assert.match(progress, /active work now lives in Build, Readiness, and R&amp;D Highlights/);
  assert.doesNotMatch(progress, /Weekly tracker retired · extension continues/);
  assert.match(progress, /Workflow Hardening &amp; Parts/);
  assert.match(progress, /Fleet, Market &amp; Demo Integration/);
  assert.doesNotMatch(progress, /viewReport\(20\)|viewReport\(21\)/);
  assert.match(progress, /viewReport\(22\)/);
  assert.match(progress, /viewReport\(23\)/);
  assert.match(progress, /Sep 14 - Sep 16, 2026/);
  assert.match(progress, /<span class="week-status eol">EOL<\/span>/);
  assert.doesNotMatch(progress, /Draft Update|delivery-extension-2026-09-14\/delivery-extension-draft\.html|Open ended/);
});

test('week 23 report credits the team and stays focused on completed weekly work', () => {
  assert.match(week23Report, /## Executive Summary/);
  assert.match(week23Report, /Kudos first to Josh/);
  assert.match(week23Report, /Rocky turned “report a bug” into an accountable debug flow/);
  assert.match(week23Report, /Native iOS became its own spatial experience/);
  assert.match(week23Report, /60 commits after the Week 22 cutoff/);
  assert.match(week23Report, /signed MxGenius 3\.2\.0 Build 33/);
  assert.match(week23Report, /0\.1\.0-poc\.12/);
  assert.doesNotMatch(week23Report, /## Recommended next steps|## Further questions|## Caveats and assumptions/);
  assert.doesNotMatch(week23Report, /These counts describe the audited change footprint/);
  const embeddedReport = week23ReportScript.match(/^reportLoaded\(`([\s\S]*)`\);\s*$/)?.[1];
  assert.equal(embeddedReport, week23Report.trimEnd());
});

test('week 22 report separates validated plumbing from pending live headset tests', async () => {
  assert.match(week22Report, /## Executive Summary/);
  assert.match(week22Report, /## Week 22 in motion/);
  assert.match(week22Report, /🎬 \*\*Video:\*\* 817-walkthrough\.mp4/);
  assert.match(week22Report, /XR edge hardware pivot/);
  assert.match(week22Report, /0\.1\.0-poc\.4/);
  assert.match(week22Report, /did \*\*not\*\* close with a claim that live FLIR pixels/);
  assert.match(week22Report, /Work committed on Aug 17 belongs to the next reporting period/);
  assert.match(gitAttributes, /^\*\.mp4 filter=lfs diff=lfs merge=lfs -text$/m);
  assert.match(reportDisplay, /https:\/\/media\.githubusercontent\.com\/media\/MxGenius-io\/mxgenius\.io\/main\//);
  await access(new URL('../Generated Reports/week-22/817-walkthrough.mp4', import.meta.url));
});

test('week 19 screenshots stay paired with the sections they depict', async () => {
  const expectedPairs = [
    ['Back end clean-up and service', 'image-4.png'],
    ['map expansion', 'image-6.png'],
    ['side panels', 'image-7.png'],
    ['Rocky update', 'image-5.png'],
    ['settings update', 'image-8.png'],
    ['3d Viewer update', 'image-9.png'],
    ['maintenance case deep-dive', 'image-10.png'],
    ['landing page refresh', 'image-11.png'],
    ['dashboard active cases', 'image-12.png'],
    ['AI triage advisory', 'image-13.png'],
    ['aircraft detail panel', 'image-14.png'],
    ['the full picture', 'image-15.png']
  ];

  for (const [heading, image] of expectedPairs) {
    const section = week19Report.split(`## ${heading}`)[1]?.split('\n## ')[0] ?? '';
    assert.match(section, new RegExp(`\\(${image.replace('.', '\\.')}\\)`), `${heading} should use ${image}`);
  }

  assert.doesNotMatch(week19Report, /\(image-[23]\.png\)/, 'supporting expense screenshots should not leak into later sections');

  const referencedImages = [...week19Report.matchAll(/!\[[^\]]*\]\((image-\d+\.png)\)/g)]
    .map((match) => match[1])
    .sort();
  const publishedImages = (await readdir(new URL('../Generated Reports/week-19/', import.meta.url)))
    .filter((name) => /^image-\d+\.png$/.test(name))
    .sort();
  assert.deepEqual(publishedImages, referencedImages, 'Week 19 should not publish unreferenced image files');
});

test('generated report image references resolve to published files', async () => {
  const reportsRoot = new URL('../Generated Reports/', import.meta.url);
  const weeks = await readdir(reportsRoot, { withFileTypes: true });

  for (const week of weeks.filter((entry) => entry.isDirectory())) {
    const reportUrl = new URL(`${week.name}/${week.name}-report.md`, reportsRoot);
    let markdown;
    try {
      markdown = await readFile(reportUrl, 'utf8');
    } catch {
      continue;
    }
    const references = [...markdown.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)]
      .map((match) => match[1])
      .filter((source) => !/^(?:data:|https?:|blob:)/i.test(source));

    for (const reference of references) {
      await assert.doesNotReject(
        access(new URL(`${week.name}/${reference}`, reportsRoot)),
        `${week.name} image should exist: ${reference}`
      );
    }
  }
});

test('technical evidence stays behind case and chat boundaries instead of a dead library tab', () => {
  assert.doesNotMatch(dashboard, /data-tab="docs"/);
  assert.doesNotMatch(dashboard, /id="tab-docs"/);
  assert.match(application, /MXApplicationClient\.aircraft\.lookup/);
  assert.match(application, /MXApplicationClient\.compliance\.applicableAds/);
  assert.match(client, /mxg\.compliance\.applicable_ads/);
});

test('FAA aircraft detail remains an evidence-backed candidate review instead of a compliance claim', () => {
  assert.match(application, /FAA AD candidates/);
  assert.match(application, /Candidate matches from FAA DRS/);
  assert.match(application, /Qualified review is required to determine serial\/effectivity applicability and compliance status/);
  assert.match(application, /ad\.effective_at/);
  assert.match(application, /ad\.source_reference/);
  assert.match(application, /Open in FAA DRS/);
  assert.match(application, /retrieved_at/);
  assert.match(application, /Showing 15 of/);
  assert.match(application, /FAA source checked successfully\. No candidate ADs matched this aircraft profile/);
  assert.match(application, /Identity needed/);
  assert.match(application, /setAdState\('degraded', 'Degraded'\)/);
  assert.doesNotMatch(application, /FAA applicable directives/);
});

test('all mounted typed capabilities are surfaced through the settings operations workbench', () => {
  assert.match(dashboard, /id="settingsOperationsCard"/);
  assert.match(dashboard, /id="capabilityCatalog"/);
  assert.match(dashboard, /id="capabilityFields"/);
  assert.match(dashboard, /Advanced request/);
  assert.match(dashboard, /id="capabilityResultSummary"/);
  assert.match(dashboard, /src="capability-workbench\.js(?:\?v=\d+)?"/);
  assert.match(capabilityWorkbench, /MXApplicationClient\.capabilities\.list/);
  assert.match(capabilityWorkbench, /MXApplicationClient\.capabilities\.call/);
  assert.match(capabilityWorkbench, /mxg:case-selected/);
  assert.match(capabilityWorkbench, /readinessOf/);
  assert.match(capabilityWorkbench, /capability-readiness/);
  assert.match(dashboard, /id="capabilityShowPlanned"/);
});

test('known POC-only data and loaders are absent', () => {
  for (const loader of ['loadProspecting', 'loadBases', 'loadCompliance', 'loadMarketplace']) {
    assert.doesNotMatch(application, new RegExp(loader), `${loader} must be removed`);
  }

  for (const fakeRecord of ['Acme Aviation', 'Advanced AOG Primary', 'N100GS', 'AeroParts Global']) {
    assert.doesNotMatch(application, new RegExp(fakeRecord), `${fakeRecord} must not ship as product data`);
  }

  assert.doesNotMatch(application, /Token Marketplace/i);
  assert.doesNotMatch(dashboard, /API Console|consolePanel|settingsAutoSpeak/i);
  assert.doesNotMatch(dashboard, />\s*(?:Overdue|Current)\s*</i);
  assert.doesNotMatch(dashboard, /MRO Scan/i);
  assert.doesNotMatch(application, /D-check overdue|Higher hours = more overdue maintenance/i);
  assert.doesNotMatch(application, /faa_data\/faa_ads_slim\.json/);
  assert.doesNotMatch(application, /__MXG_CHAT_API_KEY__|apiKey\s*:/);
  assert.doesNotMatch(application, /__MXG_API_EMAIL__|__MXG_API_PASSWORD__|adminLogin/);
  assert.doesNotMatch(client, /Admin\/APILogin|adminLogin/);
  assert.match(auth, /getCompatibilitySession/);
  assert.doesNotMatch(auth, /mx_beta_whitelist/);
  assert.match(auth, /\/api\/profile/);
  assert.match(operationsCenter, /MXApplicationClient|application-client\.js/);
  assert.match(operationsCenter, /@domain\.com/);
  assert.doesNotMatch(dashboard, /Work Order Invoice|Email Invoice|Pending AI/i);
});

test('maintenance case workspace is mounted through the canonical client boundary', () => {
  assert.match(dashboard, /id="caseIntakeForm"/);
  assert.match(dashboard, /id="caseIntakeOpenButton"[^>]*aria-haspopup="dialog"[\s\S]*<dialog id="caseIntakePanel" class="case-intake-panel"[\s\S]*<form id="caseIntakeForm"/);
  assert.match(dashboard, /<form id="caseIntakeForm"[\s\S]*id="casePartSelection"[\s\S]*id="caseMarkerControls"/);
  assert.doesNotMatch(dashboard, /caseIntakeDisclosure|<details[^>]*class="case-intake"/);
  assert.match(caseWorkspace, /panel\.showModal\(\)/);
  assert.match(caseWorkspace, /panel\.classList\.add\('is-closing'\)[\s\S]*panel\.close\(\)/);
  assert.match(caseWorkspace, /caseIntakePanel'\)\?\.addEventListener\('cancel'/);
  assert.doesNotMatch(dashboard, /id="work-order-panel"/);
  assert.doesNotMatch(application, /setupWorkOrderPanel|<workorder>/i);
  assert.match(dashboard, /id="caseWorkspaceResult"/);
  assert.match(caseWorkspace, /MXApplicationClient\.caseWorkspace\.runFirstSlice/);
  assert.match(caseWorkspace, /mxg:case-selected/);
  assert.match(caseWorkspace, /mxgenius:part-selected/);
  assert.match(application, /activeCaseId/);
  assert.match(application, /MX3DViewer\.setContext/);
  assert.match(dashboard, /id="activeCaseCard"/);
  assert.match(dashboard, /id="activeCaseImage"[\s\S]*id="activeCaseLabel"[\s\S]*id="activeCaseMeta"/);
  assert.match(application, /const MXCaseState/);
  assert.match(application, /activeCaseStatus/);
  assert.match(application, /activeCasePriority/);
  assert.match(application, /raw_discrepancy/);
  assert.doesNotMatch(application, /Active maintenance case -[\s\S]*version/);
  assert.match(application, /data-aircraft-reg/);
  assert.match(application, /case-card-badge/);
  assert.match(application, /activeUrgencyFilter === 'active-case'/);
  assert.match(application, /cluster\.hasActiveCase/);
  assert.match(application, /case-context-banner/);
  assert.match(dashboard, /id="caseMarkerButton"/);
  assert.match(caseWorkspace, /digitalTwin\.inspectSelection/);
  assert.match(caseWorkspace, /digitalTwin\.attachMarker/);
  assert.match(caseWorkspace, /component\?\.canonical/);
  assert.match(dashboard, /id="caseExistingSelect"/);
  assert.doesNotMatch(dashboard, /id="caseOpenButton"|>View case</);
  assert.match(dashboard, /id="caseClearButton"[^>]*>Clear<\/button>/);
  assert.match(dashboard, /id="caseWorkspaceStatus" class="case-workspace__status case-workspace__status--sr-only"/);
  assert.match(caseWorkspace, /MXApplicationClient\.cases\.list/);
  assert.match(caseWorkspace, /sort\(\(left, right\)[\s\S]*updated_at[\s\S]*Default — no active case/);
  assert.match(caseWorkspace, /function clearActiveCase[\s\S]*localStorage\.removeItem\('mxg_active_case_id'\)[\s\S]*result\.replaceChildren\(\)[\s\S]*result\.hidden = true/);
  assert.match(caseWorkspace, /if \(!event\.currentTarget\.value\) \{[\s\S]*clearActiveCase\(\)/);
  assert.match(caseWorkspace, /void openExistingCase\(event\.currentTarget\.value\)/);
  assert.match(caseWorkspace, /caseClearButton'\)\?\.addEventListener\('click', \(\) => clearActiveCase\(\)\)/);
  assert.doesNotMatch(caseWorkspace, /caseOpenButton|caseRefreshButton/);
  assert.match(caseWorkspace, /void loadExistingCases\(\{ openLatest: true \}\)/);
  assert.match(caseWorkspace, /openLatest && cases\[0\]\?\.case_id[\s\S]*await openExistingCase\(cases\[0\]\.case_id\)/);
  assert.match(application, /clear\(\) \{[\s\S]*this\.active = null[\s\S]*No case available/);
  assert.match(application, /MXTargetContext\?\.clear\([\s\S]*maintenance-case-cleared/);
  assert.match(application, /No maintenance case is selected\./);
  assert.doesNotMatch(caseWorkspace, /Status \/ version|· v\$\{/);
  assert.match(caseWorkspace, /mxg\.maintenance_case\.build_context/);
  assert.match(caseWorkspace, /const MAINTENANCE_CONTEXT_INCLUDE = Object\.freeze\(/);
  assert.doesNotMatch(caseWorkspace, /\bparts:/);
  assert.doesNotMatch(caseWorkspace, /facilities: true/);
  assert.match(caseWorkspace, /mxg_active_case_id/);
});

test('fleet compatibility translation is scoped and market intelligence uses subscribed dropdown options', () => {
  assert.match(dashboard, /id="outreachModeMarket"[^>]+setOutreachMode\('market'\)[^>]*>Market Intelligence<\/button>/);
  assert.match(dashboard, /id="outreach-market"/);
  assert.doesNotMatch(dashboard, /id="marketIntelCollapsible"/);
  assert.doesNotMatch(application, /window\.fetch\s*=/);
  assert.match(client, /method: method === 'PUT' \? 'POST' : method/);
  assert.match(client, /Model\/getModelIntelligence/);
  assert.match(application, /loadMarketIntelCatalog/);
  assert.match(application, /mode === 'market'[\s\S]*loadMarketIntelCatalog/);
  assert.match(application, /updateMarketModelOptions/);
  assert.match(application, /Array\.isArray\(payload\?\.modelIntelligence\)/);
  assert.doesNotMatch(application, /modelOperationCosts|modelPerformanceSpecs|modelMarketTrends/);
  assert.match(dashboard, /<select id="mktMake"/);
  assert.match(dashboard, /<select id="mktModel"/);
  assert.match(application, /escapeMarkup\(formatted\)/);
  assert.match(application, /market-intel-metrics--compact/);
  assert.match(application, /market-intel-metrics--profile/);
  assert.match(applicationStyles, /grid-template-columns:\s*repeat\(auto-fit,\s*minmax\(min\(100%,\s*150px\),\s*1fr\)\)/);
  assert.match(applicationStyles, /\.chart-bar-bg\s*\{[^}]*min-width:\s*0;/s);
});

test('detailed JetNet success statuses remain renderable and cacheable', () => {
  const detailedStatusGuard = /\^success\\b\/i\.test\(String\(data\.responsestatus\)\.trim\(\)\)/g;
  assert.equal(
    (application.match(detailedStatusGuard) || []).length,
    2,
    'aircraft and globe views should accept JetNet SUCCESS: detail summaries'
  );
  assert.match(
    cache,
    /\^success\\b\/i\.test\(String\(data\.responsestatus\)\.trim\(\)\)/,
    'successful detailed JetNet pages should be cached'
  );
});

test('complete demo data is explicit, tenant-authenticated, and user initiated', () => {
  assert.match(dashboard, /id="settingsLoadDemoData"/);
  assert.match(dashboard, /Demo Content/);
  assert.doesNotMatch(dashboard, /id="settingsShowAllData"/);
  assert.match(application, /Hide Demo Content/);
  assert.match(application, /demoPresentation\.hide\(\)/);
  assert.match(application, /MXApplicationClient\.demoData\.load\(await settingsSession\(\)\)/);
  assert.match(application, /syncDemoPresentationControls\(`Demo content is on:/);
  assert.match(client, /\/api\/demo-data/);
  assert.match(client, /LOAD_DEMO_DATA/);

  const settingsStart = application.indexOf('function initSettings()');
  const settingsEnd = application.indexOf('function closeModal', settingsStart);
  const demoHandler = application.indexOf("loadDemoDataButton?.addEventListener('click'", settingsStart);
  const marketIntelStart = application.indexOf('function setupMarketIntel()');
  const marketIntelEnd = application.indexOf('async function loadMarketIntelCatalog', marketIntelStart);

  assert.ok(demoHandler > settingsStart && demoHandler < settingsEnd, 'demo handler must stay inside initSettings scope');
  assert.equal(
    application.slice(marketIntelStart, marketIntelEnd).includes('loadDemoDataButton'),
    false,
    'market intelligence startup must not reference settings-local demo controls'
  );
});

test('application script order preserves cache and client prerequisites', () => {
  const cacheIndex = dashboard.indexOf('<script src="cache.js"></script>');
  const clientIndex = dashboard.search(/<script src="application-client\.js\?v=\d+"><\/script>/);
  const realtimeIndex = dashboard.search(/<script src="realtime-client\.js\?v=\d+"><\/script>/);
  const appIndex = dashboard.search(/<script src="app\.js\?v=\d+"><\/script>/);
  const productionUiIndex = dashboard.search(/<link rel="stylesheet" href="production-ui\.css\?v=\d+">/);

  assert.ok(cacheIndex >= 0, 'cache.js should be loaded');
  assert.ok(clientIndex > cacheIndex, 'application-client.js should load after cache.js');
  assert.ok(realtimeIndex > clientIndex, 'realtime-client.js should load after application-client.js');
  assert.ok(appIndex > clientIndex, 'app.js should load after application-client.js');
  assert.ok(productionUiIndex >= 0, 'production UI layer should be loaded');
});

test('Realtime WebRTC is mounted without exposing server credentials', () => {
  for (const id of ['realtimeState', 'realtimeTranscript', 'realtimeInterruptBtn', 'realtimeConfirmation']) {
    assert.match(dashboard, new RegExp(`id="${id}"`));
  }
  assert.match(realtimeClient, /new RTCPeerConnection\(\)/);
  assert.match(realtimeClient, /getUserMedia/);
  assert.match(realtimeClient, /createDataChannel\('oai-events'\)/);
  assert.match(realtimeClient, /response\.function_call_arguments\.done/);
  assert.match(client, /\/realtime\/calls/);
  assert.match(client, /\/confirmations/);
  assert.match(application, /requires_human_approval/);
  assert.match(application, /confirmations\.issue/);
  assert.match(application, /HUMAN_DECLINED/);
  assert.match(realtimeClient, /configureTools/);
  assert.match(realtimeClient, /function_call_output/);
  assert.doesNotMatch(`${dashboard}\n${application}\n${client}\n${realtimeClient}`, /sk-(?:proj-)?[A-Za-z0-9_-]{20,}/);
});

test('native AR preserves independent anchors, VR data flow, and spatial Realtime audio', () => {
  assert.match(application, /anchors: 3/);
  assert.match(application, /plugin\.addListener\('pinSelected'/);
  assert.match(application, /plugin\.addListener\('aircraftSelected'/);
  assert.match(application, /MXApplicationClient\.aircraftBundle/);
  assert.match(application, /MXApplicationClient\.aircraftImageBlobUrl/);
  assert.match(application, /state\?\.state === 'ai-mic-toggle-request'/);
  assert.match(application, /globalThis\.MXRealtimeVoiceBridge/);
  assert.match(application, /await voice\.connect\(\)/);
  assert.match(application, /toggleNativeARRealtime\(state\?\.connected === true\)/);
  assert.match(application, /if \(nativeConnected\)/);
  assert.match(application, /'server-answer-received': 'MXGenius answered/);
  assert.match(application, /await startRealtimeVoice\(\{ rethrow: true \}\)/);
  assert.match(realtimeClient, /oniceconnectionstatechange/);
  assert.match(realtimeClient, /transport: 'data-channel'/);
  assert.match(dashboard, /realtime-client\.js\?v=8/);
  assert.match(dashboard, /app\.js\?v=\d+/);
  assert.match(realtimeClient, /REALTIME_CHANNEL_TIMEOUT/);
  assert.match(realtimeClient, /waitForIceGathering/);
  assert.match(realtimeClient, /localCandidateCount/);
  assert.match(application, /realtimeSession\.disconnect\(\)/);
  assert.match(application, /plugin\.addListener\('aiSpatialAudio'/);
  assert.match(application, /panningModel = 'HRTF'/);
  assert.match(application, /distanceModel = 'inverse'/);
});

test('3D viewer exposes raycast selection through the application boundary', () => {
  assert.match(viewer, /new THREE\.Raycaster\(\)/);
  assert.match(viewer, /intersectObject\(currentModel, true\)/);
  assert.match(viewer, /mxgenius\.viewer\.part-selected/);
  assert.match(viewer, /mxgenius\.viewer\.highlight-part/);
  assert.match(application, /window\.MX3DViewer = MX3DViewer/);
  assert.match(application, /mxgenius:part-selected/);
});

test('3D viewer uses an immersive HDRI workspace during XR presentation', () => {
  assert.match(dashboard, /allow="xr-spatial-tracking; fullscreen"/);
  assert.match(dashboard, /id="spatialWorkspaceBtn"/);
  assert.doesNotMatch(viewer, /id="enter-vr-button"|VRButton\.createButton/);
  assert.match(viewer, /window\.MXSpatialWorkspace = Object\.freeze/);
  assert.match(viewer, /navigator\.xr\.requestSession\(requestedSessionMode/);
  assert.match(viewer, /await renderer\.xr\.setSession\(session\)/);
  assert.match(viewer, /renderer\.xr\.enabled = true/);
  assert.match(viewer, /renderer\.setAnimationLoop\(animate\)/);
  assert.match(viewer, /renderer\.xr\.addEventListener\('sessionstart'/);
  assert.match(viewer, /renderer\.xr\.addEventListener\('sessionend'/);
  assert.match(viewer, /stageSceneForXR\('local-floor', \{ sessionMode: activeSpatialSessionMode \}\)/);
  assert.match(viewer, /alpha: true/);
  assert.match(viewer, /else if \(hdriTexture\) \{[\s\S]*scene\.background = hdriTexture;[\s\S]*scene\.environment = hdriTexture;/);
  assert.match(viewer, /sceneBackground: scene\.background/);
  assert.match(viewer, /sceneEnvironment: scene\.environment/);
  assert.doesNotMatch(viewer, /setReferenceSpaceType/);
  assert.match(viewer, /restoreSceneFromXR\(\)/);
  assert.match(viewer, /renderer\.xr\.getController/);
  assert.match(viewer, /renderer\.xr\.getHand/);
  assert.match(viewer, /index-finger-tip/);
  assert.match(viewer, /mxgenius:xr-action/);
  assert.match(viewer, /mxgenius\.viewer\.xr-action/);
  assert.match(application, /message\.type === 'mxgenius\.viewer\.xr-action'/);
  assert.doesNotMatch(`${viewer}\n${viewerVrButton}`, /Apple Vision/);
});

test('3D viewer no-HDRI mode uses a lit inspection grid without changing HDRI choices', () => {
    assert.match(dashboard, /3d-viewer\/index\.html\?v=53/);
  assert.match(viewer, /<option value="">No HDRI · Grid<\/option>/);
  assert.match(viewer, /new THREE\.GridHelper\(10, 50, 0x38bdf8, 0x1e3a5f\)/);
  assert.match(viewer, /inspectionGrid\.position\.y = bounds\.min\.y - 0\.035/);
  assert.match(viewer, /inspectionGrid\.visible = forceVisible \|\| !state\.hdriEnabled/);
  assert.match(viewer, /function addLights\(\)[\s\S]*new THREE\.AmbientLight[\s\S]*new THREE\.DirectionalLight[\s\S]*new THREE\.HemisphereLight/);
  assert.match(viewer, /<option value="hdri\/neon_grid_2k\.hdr">Electric Blue Studio<\/option>/);
});

test('root documentation exposes one status-marked product feature catalog', () => {
  assert.match(rootReadme, /\[Complete feature catalog\]\(FEATURES\.md\)/);
  assert.match(featureCatalog, /^# MXGenius feature catalog/m);
  assert.match(featureCatalog, /## Status legend/);
  for (const surface of [
    'Identity, tenancy, and platform access',
    'Fleet intelligence and JetNet',
    'Maintenance cases',
    'AI copilot, maintenance advisory, and Realtime voice',
    '3D inspection and digital-twin bridge',
    'Fleet globe XR',
    'Sensor bridge, FLIR, and Pi diagnostics',
    'Native iOS AR',
    'Onboarding, help, audio, and motion',
    'Feedback, project workspaces, and reports',
    'Compliance, manuals, weather, scheduling, and operations',
    'Security, integrity, and release controls',
    'Explicit product boundaries'
  ]) assert.match(featureCatalog, new RegExp(surface.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  assert.match(featureCatalog, /\[x\]/);
  assert.match(featureCatalog, /\[~\]/);
  assert.match(featureCatalog, /\[!\]/);
  assert.match(featureCatalog, /\[-\]/);
});

test('Settings exposes one Operations Center while the living feature catalog remains available inside it', () => {
  assert.match(dashboard, /id="settingsOperationsCenterOpen"[^>]*>Open Operations Center/);
  assert.doesNotMatch(dashboard, /id="settingsWorkspacesCard"|id="settingsWorkspaceSelect"/);
  assert.doesNotMatch(dashboard, /<option value="(?:build-board|integration-readiness|feature-catalog|progress)\.html">/);
  assert.match(featureCatalogPage, /fetch\('FEATURES\.md\?v=20260915b', \{ cache: 'no-store' \}\)/);
  assert.match(featureCatalogPage, /id="featureSearch"/);
  assert.match(featureCatalogPage, /id="featureStatus"/);
  assert.match(featureCatalogPage, /const escapeHtml =/);
  assert.match(featureCatalogPage, /href="build-board\.html"/);
  assert.match(featureCatalogPage, /href="progress\.html"/);
  assert.match(featureCatalogPage, /href="dashboard\.html#settings"/);
  assert.doesNotMatch(`${dashboard}\n${featureCatalogPage}`, /valuation briefing|build_valuation_pdf|MXGenius_Valuation/i);
});

test('WebXR maintenance HUD has a desktop preview and continuous spatial reveal sequence', () => {
  assert.match(viewer, /id="hud-preview-button"/);
  assert.match(viewer, /import \{ XRMaintenanceHUD \}/);
  assert.match(viewer, /xrMaintenanceHUD\?\.setPresenting\(showContext && Boolean\(selectedMesh\), camera\)/);
  assert.match(viewer, /const taskWindowOpen = Boolean\(snapshot\?\.activeId\)/);
  assert.match(viewer, /xrMaintenanceHUD\?\.interactiveObjects\(\)/);
  assert.match(viewer, /xrMaintenanceHUD\?\.fingerTargetAt/);
  assert.match(viewer, /raycaster\.intersectObjects\(xrMaintenanceHUD\?\.interactiveObjects\(\) \|\| \[\], true\)/);
  assert.match(viewer, /xrMaintenanceHUD\?\.update\(delta, time, \{ camera \}\)/);
  assert.match(xrMaintenanceHud, /TOOL_ACTIONS/);
  assert.match(xrMaintenanceHud, /OBSERVATION/);
  assert.match(xrMaintenanceHud, /INTERPRETATION/);
  assert.match(xrMaintenanceHud, /ACTION/);
  assert.match(xrMaintenanceHud, /const brackets = windowedProgress/);
  assert.match(xrMaintenanceHud, /const outline = windowedProgress/);
  assert.match(xrMaintenanceHud, /const leader = windowedProgress/);
  assert.match(xrMaintenanceHud, /const card = windowedProgress/);
  assert.match(xrMaintenanceHud, /const effect = windowedProgress/);
  assert.match(xrMaintenanceHud, /new THREE\.EdgesGeometry\(object\.geometry, 38\)/);
  assert.match(xrMaintenanceHud, /edgeSegmentCount <= 220/);
  assert.match(xrMaintenanceHud, /side: THREE\.BackSide/);
  assert.match(xrMaintenanceHud, /prefers-reduced-motion: reduce/);
  assert.match(xrMaintenanceHud, /clearTarget\(\)/);
  assert.doesNotMatch(xrMaintenanceHud, /buildStatusRail|statusPanel/);
  assert.doesNotMatch(xrMaintenanceHud, /setInterval|visibility\s*=\s*!/);
});

test('chat users can explicitly clear saved conversations from the active context', () => {
  assert.match(dashboard, /id="chatClearThreadsBtn"[^>]*>Clear<\/button>/);
  assert.match(dashboard, /class="chat-thread-controls"/);
  assert.match(applicationStyles, /\.chat-thread-controls\s*\{[\s\S]*grid-template-columns:\s*minmax\(0, 1fr\) auto auto/);
  assert.match(applicationStyles, /\.chat-thread-controls \.search-input\s*\{[\s\S]*min-width:\s*0/);
  assert.match(application, /new Set\(\[\.\.\.visibleThreadIds, activeThreadId\]\.filter\(Boolean\)\)/);
  assert.match(application, /threadIdsToClear\.map\(threadId => MXApplicationClient\.threads\.archive\(threadId, session\)\)/);
  assert.match(application, /window\.confirm\(`Clear \$\{threadIdsToClear\.length\} saved conversation/);
  assert.match(application, /localStorage\.removeItem\('mxg_active_thread_id'\)/);
});

test('WebXR controllers expose a visible widget laser and use the same targets for activation', () => {
  assert.match(viewer, /function createXRControllerLaser\(controller\)/);
  assert.match(viewer, /line\.name = 'MXGeniusWidgetLaser'/);
  assert.match(viewer, /reticle\.name = 'MXGeniusWidgetLaserReticle'/);
  assert.match(viewer, /function xrWidgetInteractionTargets\(\)/);
  assert.match(viewer, /raycaster\.intersectObjects\(xrInteractionTargets\(\), true\)/);
  assert.match(viewer, /const widgetHit = Boolean\(hit && belongsToXRTarget\(hit\.object, widgetTargets\)\)/);
  assert.match(viewer, /updateXRControllerLasers\(\)/);
});

test('WebXR maintenance audio maps every delivered cue and completes the live frontend actions', async () => {
  assert.match(viewer, /id="hud-sound-button"/);
  assert.match(viewer, /new XRUIAudio\(\{ camera, onStateChange: updateXRAudioStatus \}\)/);
  assert.match(viewer, /xrWindowManager\?\.open\('voice', \{ input, reason: 'capability-registry' \}\)/);
  assert.match(viewer, /await xrVoice\?\.connect\(input\)/);
  assert.match(viewer, /return xrVoice\?\.captureSnapshot\(input\)/);
  assert.match(viewer, /onSnapshotRequest: requestMaintenanceSnapshot/);
  assert.match(viewer, /xrSensors\?\.state === 'connected'/);
  assert.match(viewer, /return requestViewerSnapshot\(options\)/);
  assert.match(viewer, /renderer\.readRenderTargetPixels/);
  assert.match(viewer, /action === 'clear'\) clearPartSelection\(\)/);
  assert.match(viewer, /updateHUDPointerFocus/);
  assert.match(viewer, /updateXRControllerHUDFocus/);
  assert.match(xrMaintenanceHud, /HUD_ACTION_CUES/);
  assert.match(xrMaintenanceHud, /setFocusedObject/);
  assert.match(xrUiAudio, /new THREE\.PositionalAudio\(this\.listener\)/);
  assert.match(xrUiAudio, /linearRampToValueAtTime\(0/);
  assert.match(xrUiAudio, /cueForXRAction/);
  const cueFiles = [...xrUiAudio.matchAll(/file: '([^']+\.wav)'/g)].map((match) => match[1]);
  assert.equal(cueFiles.length, 26);
  await Promise.all(cueFiles.map((file) => access(new URL(`../assets/xr-ui-fx/audio/${file}`, import.meta.url))));
});

test('shared XR audio covers the viewer, sensor bridge, and globe scene', () => {
  assert.match(viewer, /from '\.\.\/xr-ui-audio\.js\?v=3'/);
  assert.match(globeVr, /from '\.\/xr-ui-audio\.js\?v=3'/);
  assert.match(viewer, /application-client\.js\?v=50[\s\S]*sound-storage\.js\?v=2[\s\S]*xr-ui-audio\.js\?v=3/);
  assert.match(globeVr, /application-client\.js\?v=50[\s\S]*sound-storage\.js\?v=2[\s\S]*xr-ui-audio\.js\?v=3/);
  assert.match(xrUiAudio, /mxgenius:ui-sounds-updated/);
  assert.match(xrUiAudio, /invalidateCues/);
  assert.match(globeVr, /id="sceneSoundButton"/);
  assert.match(globeVr, /new XRUIAudio\(\{ camera, onStateChange: updateSceneSoundState \}\)/);
  assert.match(globeVr, /function emitSceneAction\(/);
  assert.match(globeVr, /emitSceneAction\('sensor-status'/);
  assert.match(globeVr, /emitSceneAction\('toggle-globe-rotation'/);
  assert.match(globeVr, /emitSceneAction\(detail\.action/);
  assert.match(xrUiAudio, /playAction\(action, target = \{\}, \{ object = null, gain = 1 \} = \{\}\)/);
  assert.match(xrUiAudio, /case 'open-fleet-location'/);
  assert.match(xrUiAudio, /case 'toggle-thermal-screen'/);
  assert.match(xrUiAudio, /case 'sensor-status'/);
});

test('web wrapper exposes fleet and 3D viewer entry points for the native AR camera bridge', () => {
  assert.match(dashboard, /id="globeArButton"/);
  assert.match(dashboard, /Open fleet globe in augmented reality/);
  assert.match(application, /Capacitor\?\.Plugins\?\.JetNetNative/);
  assert.match(application, /function nativeARBridgeIsReady\(plugin = nativeARGlobePlugin\(\)\)/);
  assert.match(application, /Boolean\(plugin\?\.isARSupported && \(plugin\?\.showGlobe \|\| plugin\?\.showSpatialScene\)\)/);
  assert.doesNotMatch(application, /function isNativeIOSGlobeHost\(\)/);
  assert.match(application, /plugin\.isARSupported\(\)/);
  assert.match(application, /plugin\.showGlobe\(\{/);
  assert.match(application, /MAX_NATIVE_AR_PINS = 750/);
  assert.match(application, /plugin\.addListener\('cameraPose'/);
  assert.match(application, /async function bindNativeARListeners\(plugin = nativeARGlobePlugin\(\)\)/);
  assert.match(application, /if \(capability\?\.supported\) await bindNativeARListeners\(plugin\)/);
  assert.match(application, /if \(state\?\.state === 'ai-mic-toggle-request'\) await toggleNativeARRealtime\(state\?\.connected === true\)/);
  assert.match(application, /mxgenius:ar-camera-pose/);
  assert.match(application, /plugin\.addListener\('pinSelected'/);
  assert.match(viewer, /id="enter-ar-button"/);
  assert.match(viewer, /mxgenius\.viewer\.ar-request/);
  assert.match(viewer, /mxgenius\.viewer\.ar-capability/);
  assert.doesNotMatch(viewer, /function isNativeIOSViewerHost\(\)/);
  assert.match(viewer, /const supported = Boolean\(message\.supported\)/);
  assert.match(viewer, /#ar-button-container\[hidden\] \{ display: none !important; \}/);
  assert.match(applicationStyles, /#globeArButton\[hidden\],[\s\S]*#globeArGuide\[hidden\][\s\S]*display: none !important/);
  assert.match(application, /message\.type === 'mxgenius\.viewer\.ar-request'/);
  assert.match(application, /plugin\.showSpatialScene/);
  assert.match(application, /anchors: 3/);
  assert.match(application, /pointCloud: true/);
  assert.match(viewer, /modelAssetURL: entry\.file \? new URL\(entry\.file, window\.location\.href\)\.href : null/);
  assert.match(application, /modelConnected: Boolean\(modelId \|\| modelFile \|\| modelAssetURL\)/);
});

test('mobile globe panels keep controls reachable and avoid overlapping drawers', () => {
  assert.match(dashboard, /class="globe-sidebar-wrapper collapsed"/);
  assert.doesNotMatch(dashboard, /id="globeContainer" style=/);
  assert.match(applicationStyles, /\.globe-texture-buttons \{[\s\S]*overflow-y: auto/);
  assert.match(applicationStyles, /\.globe-sheet \{[\s\S]*width: calc\(100% - 52px\)/);
  assert.match(applicationStyles, /\.globe-sheet-toggle \{[\s\S]*width: 40px/);
  assert.match(applicationStyles, /\.globe-sheet-toggle \{[\s\S]*background: rgba\(8, 15, 30, 0\.94\)/);
  assert.match(applicationStyles, /\.globe-filter-hamburger \{[\s\S]*border: 1px solid rgba\(103, 232, 249, 0\.72\)/);
  assert.match(application, /const setSheetState = \(nextState\) =>/);
  assert.match(application, /if \(currentState > 0 && sidebarWrapper\)/);
  assert.match(application, /if \(willExpand\) setSheetState\(0\)/);
});

test('XR procedure media uses direct video assets with optional timed mesh pairing', () => {
  assert.match(dashboard, /3d-viewer\/index\.html\?v=53/);
  assert.match(viewer, /id="procedure-media-video"/);
  assert.match(viewer, /id="procedure-media-button"/);
  assert.match(viewer, /import \{ XRMediaPanel \}/);
  assert.match(viewer, /mxgenius\.viewer\.set-tutorial/);
  assert.match(application, /setTutorial\(tutorial, context\)/);
  assert.match(xrMediaPanel, /new THREE\.VideoTexture\(video\)/);
  assert.match(xrMediaPanel, /mediaUrl/);
  assert.match(xrMediaPanel, /definition\.cues/);
  assert.match(xrMediaPanel, /onMeshSelector/);
  assert.match(xrMediaPanel, /toggle-playback/);
  assert.doesNotMatch(xrMediaPanel, /youtube\.com|youtu\.be/);
});

test('3D viewer header remains reachable in narrow embedded layouts', () => {
  assert.doesNotMatch(dashboard, /data-guide-id="3d-viewer-navigation"/);
  assert.equal((viewer.match(/data-guide-id="3d-viewer-navigation"/g) || []).length, 1);
  assert.match(viewer, /\.header-action-cluster \{[\s\S]*justify-content: flex-end;[\s\S]*margin-left: auto;/);
  assert.match(viewer, /@media \(max-width: 768px\)[\s\S]*\.header-action-cluster \{[\s\S]*flex-wrap: wrap;[\s\S]*justify-content: flex-end;/);
  assert.match(viewer, /#advanced-controls \{[\s\S]*flex-wrap: wrap !important;[\s\S]*overflow-x: hidden !important;/);
  assert.match(viewer, /id="back-to-dashboard-btn"[\s\S]*aria-label="Back to dashboard"[\s\S]*<svg/);
  assert.match(viewer, /class="model-selector-shell"[\s\S]*id="model-select" aria-label="Select active 3D model"/);
  assert.match(viewer, /class="header-action-cluster"[\s\S]*class="header-end-actions"/);
  assert.match(viewer, /id="advanced-controls" style="display: none;/);
  assert.doesNotMatch(viewer, /View tools|viewer-tools-menu/);
  assert.match(viewer, /id="model-library-button"[\s\S]*aria-label="Open model library"/);
  assert.match(viewer, /id="hud-preview-button"[\s\S]*aria-label="Show spatial HUD preview"/);
  assert.match(viewer, /id="hud-sound-button"[\s\S]*aria-label="Mute spatial interface sound"/);
  assert.match(viewer, /id="toggle-advanced-controls"[\s\S]*aria-label="Show display controls"/);
  assert.match(viewer, /document\.addEventListener\('pointerdown',[\s\S]*setAdvancedControlsOpen\(false\)/);
  assert.match(viewer, /#reset-camera \{[\s\S]*right: 16px;[\s\S]*bottom: 16px;/);
  assert.doesNotMatch(viewer, /id="enter-vr-button"|id="vr-support-message"/);
  assert.match(dashboard, /id="spatialWorkspaceBtn"[^>]*disabled[^>]*data-state="unavailable"/);
  assert.match(viewer, /navigator\.xr\?\.isSessionSupported\?\.\(sessionMode\)/);
  assert.match(application, /setupSpatialWorkspaceLauncher\(\)/);
  assert.match(application, /MX3DViewer\.requestSpatialSession/);
});

test('feature catalog keeps unverified Quest guest audio behind a physical acceptance gate', () => {
  assert.match(featureCatalog, /Customer-to-technician audio remains unconfirmed on the physical Quest/);
  assert.match(featureCatalog, /Treat guest voice as unavailable until end-to-end microphone negotiation/);
});

test('XR animation scrubber drives authored clips from controller or fingertip position', () => {
  assert.match(viewer, /import \{ XRAnimationScrubber \}/);
  assert.match(viewer, /xrAnimationScrubber\.scrubAtWorldPoint/);
  assert.match(viewer, /xrAnimationScrubber\?\.fingerScrub/);
  assert.match(xrAnimationScrubber, /action\.time = normalized \* this\.clip\.duration/);
  assert.match(xrAnimationScrubber, /scrub-animation/);
  assert.match(xrAnimationScrubber, /EXPLODED VIEW/);
  assert.match(xrAnimationScrubber, /presentationTarget/);
  assert.match(xrAnimationScrubber, /Math\.exp\(-12/);
  assert.match(xrMediaPanel, /presentationTarget/);
  assert.match(xrMediaPanel, /Math\.exp\(-12/);
});

test('XR workspace uses one-grab translation and two-grab scale rotation', () => {
  assert.match(viewer, /squeezestart/);
  assert.match(viewer, /squeezeend/);
  assert.match(viewer, /mode: 'move-world'/);
  assert.match(viewer, /mode: 'scale-rotate-world'/);
  assert.match(viewer, /setFromUnitVectors/);
  assert.match(viewer, /distance \/ xrWorldGesture\.distance/);
});

test('owned and uploaded GLB models remain available without a Sketchfab catalog dependency', async () => {
  assert.ok(modelCatalog.some((model) => model.file?.endsWith('.glb')), 'local GLB models must remain available');
  assert.ok(
    modelCatalog.some((model) => model.file === 'models/SingleBoardComputer_Prototype_v1.glb'),
    'the single-board computer apparatus model must remain selectable'
  );
  assert.ok(
    modelCatalog.some(
      (model) => model.file === 'models/BlackPicatinnyRail_v1.glb' && model.name === 'Black Picatinny Rail'
    ),
    'the black Picatinny rail model must remain selectable'
  );
  assert.ok(
    modelCatalog.some(
      (model) => model.file === 'models/FLIRThermalCamera_v1.glb' && model.name === 'FLIR Thermal Camera'
    ),
    'the FLIR thermal camera model must remain selectable'
  );
  await Promise.all(
    ['models/BlackPicatinnyRail_v1.glb', 'models/FLIRThermalCamera_v1.glb'].map((file) =>
      access(new URL(`../3d-viewer/${file}`, import.meta.url))
    )
  );
  assert.equal(modelCatalog.some((model) => model.provider === 'sketchfab'), false);
  assert.doesNotMatch(JSON.stringify(modelCatalog), /sketchfab/i);
});

test('viewer quick access is limited to the curated local model folder set', async () => {
  const quickAccessModels = modelCatalog.filter((model) => model.quickAccess === true);
  assert.deepEqual(
    quickAccessModels.map((model) => model.name).sort(),
    [
      'MXGenius Logo',
      'Black Picatinny Rail',
      'Digital Electrical Tester',
      'DeWalt Charging Station',
      'FLIR Thermal Camera',
      'DeWalt Power Tool Battery',
      'Pelican Case',
      'Raspberry Pi Power Converter',
      'Single-Board Computer Prototype',
      'Virtual Reality Headset',
      'Build - XDrive V7 - Exploded Assembly',
      'Build - XDrive V10 - Fit Kit Preview',
      'Build - FLIR Quest3S - Exploded Assembly'
    ].sort()
  );
  await Promise.all(
    quickAccessModels.map((model) => access(new URL(`../3d-viewer/${model.file}`, import.meta.url)))
  );
  assert.ok(modelCatalog.some((model) => model.quickAccess === false), 'older demos should remain in the Models drawer');
  assert.match(viewer, /filter\(\(\{ entry \}\) => entry\.quickAccess === true\)/);
  assert.match(viewer, /referenceCatalogEntries = catalog\.filter\(\(entry\) => entry\.quickAccess !== true\)/);
  assert.match(viewer, /<option value="workspace">Workspace models<\/option>/);
});

test('one header launcher opens cached fleet World inside the canonical spatial renderer', () => {
  assert.match(dashboard, /id="spatialWorkspaceBtn"/);
  assert.doesNotMatch(dashboard, /id="globeVrButton"/);
  assert.match(application, /function clusterAltitude\(\) \{ return 0\.0015; \}/);
  assert.match(application, /function attentionClusters/);
  assert.match(application, /\.ringsData\(attentionClusters\(initialDisplayClusters\)\)/);
  assert.match(application, /\.ringColor\(clusterRingColor\)/);
  assert.match(application, /function cacheFleetForSpatialWorkspace\(\)/);
  assert.match(application, /mxg_globe_vr_data/);
  assert.match(application, /aircraft: cluster\.aircraft\.map/);
  assert.match(application, /await MX3DViewer\.requestSpatialSession\(\{ mode, context: current \}\)/);
  assert.doesNotMatch(application, /window\.location\.assign\('globe-vr\.html\?scene=bridge/);
  assert.match(viewer, /new XROperationsSurface\(/);
  assert.match(viewer, /scene\.add\(xrOperations\.group\)/);
  assert.doesNotMatch(viewer, /openMatureOperationsGlobe/);
  assert.doesNotMatch(viewer, /mxgenius\.viewer\.operations-request/);
  assert.match(globeVr, /VRButton\.createButton\(renderer,/);
  assert.match(globeVr, /three\/addons\/webxr\/VRButton\.js/);
  assert.match(globeVr, /alpha: true/);
  assert.match(globeVr, /scene\.background = null/);
  assert.match(globeVr, /renderer\.setAnimationLoop/);
  assert.match(globeVr, /mxg_globe_vr_data/);
  assert.match(globeVr, /function setControllerRay\(controller\)/);
  assert.match(globeVr, /intersectObjects\(sceneTargets, true\)/);
  assert.match(globeVr, /MXGeniusSensorWidgetLaser/);
  assert.match(globeVr, /MXGeniusSensorWidgetReticle/);
  assert.match(globeVr, /renderer\.xr\.getHand/);
  assert.match(globeVr, /index-finger-tip/);
  assert.match(globeVr, /mxgenius:xr-action/);
  assert.match(globeVr, /open-fleet-location/);
  assert.match(globeVr, /function openLocationDetails/);
  assert.match(globeVr, /FLEET LOCATION/);
  assert.match(globeVr, /MXApplicationClient\.aircraftBundle/);
  assert.match(client, /function aircraftImageUrl/);
  assert.match(globeVr, /JetNetImageGrid/);
  assert.match(globeVr, /MXApplicationClient\.aircraftImageBlobUrl/);
  assert.match(globeVr, /URL\.revokeObjectURL/);
  assert.match(globeVr, /Math\.ceil\(urls\.length \/ 6\)/);
  assert.match(globeVr, /slice\(imagePage \* 6, \(imagePage \+ 1\) \* 6\)/);
  assert.match(globeVr, /IMAGES \$\{imagePage \+ 1\} \/ \$\{imagePageCount\}/);
  assert.match(globeVr, /type: 'image-page'/);
  assert.match(fleetProxy, /evo-assets-3wl\.s3\.us-west-2\.amazonaws\.com/);
  assert.match(fleetProxy, /Cross-Origin-Resource-Policy/);
  assert.match(globeVr, /JETNET AIRCRAFT/);
  assert.doesNotMatch(globeVr, /panelMode = 'wrist'/);
  assert.doesNotMatch(globeVr, /FOLLOW WRIST/);
  assert.doesNotMatch(globeVr, /leftHand\?\.joints\?\.wrist/);
  assert.match(globeVr, /renderer\.xr\.getControllerGrip/);
  assert.match(globeVr, /function captureGlobeGesture/);
  assert.match(globeVr, /mode: 'scale'/);
  assert.match(globeVr, /globeGroup\.scale\.setScalar/);
  assert.match(globeVr, /import \{ XRGlobeHUD \}/);
  assert.match(globeVr, /new XRGlobeHUD\(\{ fleet, onAction: handleFleetHudAction \}\)/);
  assert.match(globeVr, /fleetHud\.interactiveObjects\(\)/);
  assert.match(globeVr, /fleetHud\.actionAtWorldPoint/);
  assert.match(globeVr, /toggleGlobeRotation/);
  assert.doesNotMatch(globeVr, /globeGroup\.quaternion\.copy/);
  assert.match(globeVr, /updateDetailsPresentation/);
  assert.match(globeVr, /detailsPanel\.scale\.setScalar\(0\.001\)/);
  assert.match(globeVr, /new THREE\.CircleGeometry/);
  assert.match(globeVr, /setFromUnitVectors/);
  assert.doesNotMatch(globeVr, /markerGeometry = new THREE\.SphereGeometry/);
  assert.doesNotMatch(globeVr, /HDRI|RGBELoader|EXRLoader/);
  assert.match(xrGlobeHud, /FleetBrowserParityHUD/);
  assert.match(xrGlobeHud, /FLEET CONTEXT/);
  assert.match(xrGlobeHud, /SPATIAL COMMAND/);
  assert.match(xrGlobeHud, /AIRCRAFT/);
  assert.match(xrGlobeHud, /MAPPED/);
  assert.match(xrGlobeHud, /COUNTRIES/);
  assert.match(xrGlobeHud, /ACTIVE CASE/);
  assert.match(xrGlobeHud, /HIGH TIME/);
  assert.match(xrGlobeHud, /PAUSE ROTATION/);
  assert.match(xrGlobeHud, /RECENTER/);
  assert.match(xrGlobeHud, /type: 'texture'/);
  assert.match(xrGlobeHud, /type: 'select-location'/);
  assert.match(globeVr, /contextProvider: \(\) => sensorBridgeScene/);
  assert.match(globeVr, /surface: sceneSurface/);
  assert.match(globeVr, /xrVoice\.refreshContext\(\)/);
  assert.match(xrGlobeHud, /Math\.exp\(-10/);
});

test('company detail hydrates contacts and aircraft relationships with user-facing identifiers', () => {
  assert.match(application, /contactList\(\{ token: TOKEN, bearer: BEARER, filters: \{ companyid: companyId \} \}\)/);
  assert.match(application, /aircraftList\(\{ token: TOKEN, bearer: BEARER, filters: \{ aclist: relationshipIds \} \}\)/);
  assert.match(application, /<th>Tail Number<\/th>/);
  assert.match(application, /tailNumberByAircraftId/);
  assert.match(application, /r\.isoperator === 'Y' \? 'Yes' : 'No'/);
  assert.doesNotMatch(application, /r\.isoperator === 'Y' \? 'âœ“'/);
  assert.doesNotMatch(application, /<th>Aircraft ID<\/th>/);
});

test('maintenance case creation binds the explicit submit action to a short-lived confirmation grant', () => {
  assert.match(dashboard, /<form id="caseIntakeForm"[^>]*novalidate/);
  assert.match(dashboard, /id="caseIntakeStatus"[^>]*role="status"[^>]*aria-live="assertive"/);
  assert.match(caseWorkspace, /MXApplicationClient\.aircraft\.lookup/);
  assert.match(caseWorkspace, /toolName: 'mxg\.maintenance_case\.create'/);
  assert.match(caseWorkspace, /raw_discrepancy: discrepancy/);
  assert.match(caseWorkspace, /confirmationGrant: confirmation\.token/);
  assert.match(caseWorkspace, /if \(missingField\)[\s\S]*setIntakeStatus\(message, 'error'\)[\s\S]*missingField\.focus\(\)/);
  assert.match(caseWorkspace, /submitButton\.textContent = 'Creating maintenance case…'/);
  assert.match(caseWorkspace, /setSubmissionStatus\(`\$\{error\.code \|\| 'CASE_SLICE_FAILED'\}: \$\{error\.message\}`, 'error'\)/);
  assert.doesNotMatch(caseWorkspace, /localStorage\.setItem\([^\n]*confirmation/i);
});

test('maintenance cases use a stable human-readable display name', () => {
  assert.match(caseWorkspace, /return `MXG-CASE-\$\{dateToken\}-\$\{reference\}`/);
  assert.match(caseWorkspace, /caseDisplayName\(caseState\)/);
  assert.match(caseWorkspace, /<span>Case<\/span>\$\{escapeHtml\(displayName\)\}/);
});

test('onboarding is mounted before application boot with restart and empty-state support', () => {
  const guidedTooltipIndex = dashboard.search(/<script src="guided-tooltip\.js\?v=\d+"><\/script>/);
  const splashIndex = dashboard.indexOf('<script src="dashboard-splash.js?v=4"></script>');
  const onboardingIndex = dashboard.indexOf('<script src="onboarding.js?v=12"></script>');
  const applicationIndex = dashboard.search(/<script src="app\.js\?v=\d+"><\/script>/);
  assert.ok(guidedTooltipIndex >= 0 && guidedTooltipIndex < onboardingIndex);
  assert.ok(guidedTooltipIndex < splashIndex && splashIndex < onboardingIndex);
  assert.ok(onboardingIndex < applicationIndex);
  assert.match(dashboard, /guided-tooltip\.css\?v=7/);
  assert.match(dashboard, /onboarding\.css\?v=6/);
  assert.match(dashboard, /id="onboardingRoot"/);
  assert.match(onboarding, /checkFirstRun/);
  assert.match(onboarding, /MXDashboardSplash\?\.ready/);
  assert.match(onboarding, /fallbackBody\.hidden = true/);
  assert.match(onboarding, /if \(!mounted && fallbackBody\.isConnected\) fallbackBody\.hidden = false/);
  assert.match(onboarding, /restart/);
  assert.match(onboarding, /injectEmptyCta/);
  assert.match(onboarding, /mxg_onboarding_complete_v3/);
  assert.doesNotMatch(onboarding, /id: 'procurement'/);
  assert.doesNotMatch(onboarding, /title: 'Parts & Procurement'/);
  assert.match(onboarding, /target: '#signedInAs'/);
  assert.doesNotMatch(onboarding, /target: '#partsNav'/);
  assert.doesNotMatch(onboarding, /target: '#btnReceivePart'/);
  assert.doesNotMatch(onboarding, /target: '#partsInventoryGrid'/);
  assert.doesNotMatch(onboarding, /switchTabSafe\('parts'\)/);
  assert.doesNotMatch(onboarding, /data-tab="operations"/);
  assert.match(onboarding, /target: '#spatialWorkspaceBtn'/);
  assert.match(onboarding, /target: '\.nav-tab\[data-tab="3d-viewer"\]'/);
  assert.match(onboarding, /guideId: 'sensor-diagnostics'/);
  assert.match(onboarding, /familiar wrench tray/);
  assert.match(onboarding, /native Quest Browser/);
  assert.match(onboarding, /world-anchored tray without ending the session/);
  assert.match(onboarding, /MXGuidedTooltip\?\.mount/);
  assert.match(onboarding, /MXGuidedTooltip\?\.stop/);
  assert.doesNotMatch(onboarding, /placeHotspots|onboarding-hotspot/);
  assert.doesNotMatch(onboardingStyles, /\.onboarding-hotspot/);
  assert.match(onboardingStyles, /\.onboarding-welcome/);
  assert.match(onboardingStyles, /height: 100dvh/);
  assert.match(onboardingStyles, /env\(safe-area-inset-bottom/);
  assert.match(onboardingStyles, /max-height: 100%/);
  assert.match(onboardingStyles, /overflow-y: auto/);
  assert.match(onboardingStyles, /align-items: flex-start/);
  assert.match(onboardingStyles, /width: min\(480px, 92vw\)/);
  assert.match(guidedTooltip, /document\.createElement\('video'\)/);
  assert.match(guidedTooltip, /document\.createElement\('audio'\)/);
  assert.match(guidedTooltip, /track\.kind = 'captions'/);
  assert.match(guidedTooltip, /track\.default = false/);
  assert.match(guidedTooltip, /transcript\.className = 'guided-tooltip-guide__transcript'/);
  assert.match(guidedTooltip, /transcript\.textContent = item\.script/);
  assert.match(guidedTooltip, /video\.playsInline = true/);
  assert.match(guidedTooltip, /prefers-reduced-motion: reduce/);
  assert.match(guidedTooltip, /\['recording', 'ready'\]\.includes\(item\.status\)/);
  assert.match(guidedTooltip, /voiceover\.autoplay = false/);
  assert.match(guidedTooltip, /autoplay: options\.autoplay \?\? true/);
  assert.match(guidedTooltip, /trigger\.dataset\.guideAutoplay !== 'false'/);
  assert.match(guidedTooltip, /audioOnly: Boolean\(reducedMotion && video && voiceover\)/);
  assert.match(guidedTooltip, /Video \+ voiceover script ready/);
  assert.match(guidedTooltipStyles, /\.guided-tooltip-guide__video/);
  assert.match(guidedTooltipStyles, /\.guided-tooltip-guide__transcript/);
  assert.match(application, /MXOnboarding\.checkFirstRun\(\)/);
  assert.doesNotMatch(dashboard, /id="guidedTourButton"/);
  assert.doesNotMatch(dashboard, /guided-tour-launch/);
  assert.match(dashboard, /class="settings-actions"[\s\S]*>Restart Tour<\/button>[\s\S]*id="settingsSignOutBtn"[^>]*>Sign Out<\/button>/);
  assert.match(dashboard, /onclick="MXOnboarding\.restart\(\)"/);
  assert.doesNotMatch(dashboard, /Getting Started|Onboarding Walkthrough/);
  assert.doesNotMatch(guidedTooltipStyles, /\.guided-tour-launch/);
  assert.doesNotMatch(guidedTooltipStyles, /content:\s*['"]Guide['"]/);
  assert.doesNotMatch(guidedTooltip, /QUICK GUIDE|CONTEXT GUIDE|Play guide/);
  assert.match(applicationStyles, /\.header-nav #chatToggleNav[\s\S]*justify-content: flex-start/);
});

test('recalled maintenance cases reuse the existing aircraft image path inside the workspace', () => {
  assert.match(caseWorkspace, /id="caseWorkspaceImage"/);
  assert.match(caseWorkspace, /MXDemoVisualRegistry/);
  assert.match(caseWorkspace, /id="caseWorkspaceGallery"/);
  assert.match(caseWorkspace, /case-workspace__gallery-thumb is-active/);
  assert.match(caseWorkspace, /case-workspace__case-hero/);
  assert.match(caseWorkspace, /Demo visual/);
  assert.match(demoVisuals, /maintenance-hydraulic-bay\.jpg/);
  assert.match(demoVisuals, /maintenance-cabin-filter\.jpg/);
  assert.match(demoVisuals, /maintenance-wheel-brake\.jpg/);
  assert.match(application, /renderImageGallery\(sources, alternative\)/);
  assert.match(application, /const first = this\.renderImageGallery\(loadedMedia, alternative\)/);
  assert.match(application, /setThumbnail\(first\)/);
  assert.match(application, /count\.textContent = 'Loading media…'/);
  assert.doesNotMatch(application, /renderImageGallery\(\['media\/deck-mechanic\.jpg'\]/);
  assert.match(application, /Promise\.allSettled/);
  assert.match(application, /MXApplicationClient\.aircraftImageBlobUrl\(source\)/);
  assert.match(application, /MXApplicationClient\.cases\.getMedia/);
  assert.match(caseWorkspace, /MXApplicationClient\.cases\.listMedia/);
  assert.match(caseWorkspace, /getToken\(\{ forceRefresh \}\)/);
  assert.match(caseWorkspace, /session\(\{ forceRefresh: true \}\)/);
  assert.match(caseWorkspace, /Promise\.allSettled/);
  assert.match(caseWorkspace, /Some supporting details are temporarily unavailable/);
  assert.doesNotMatch(caseWorkspace, /localStorage\.setItem\([^\n]*(?:image|photo|media)/i);
});

test('maintenance case source labels suppress unknown currency noise', () => {
  assert.match(caseWorkspace, /function technicalSourceLabel/);
  assert.match(caseWorkspace, /unknown\|unverified\|not\[_ -\]\?supplied/);
  assert.match(caseWorkspace, /list\(context\.documents, technicalSourceLabel\)/);
});

test('maintenance case images use the existing confirmed case-media path from intake and recalled cases', () => {
  assert.match(dashboard, /name="caseImage"[\s\S]*accept="image\/jpeg,image\/png,image\/webp"/);
  assert.match(dashboard, /id="caseImagePreview"/);
  assert.match(caseWorkspace, /MXApplicationClient\.cases\.attachMedia/);
  assert.match(caseWorkspace, /Image attached during maintenance case intake/);
  assert.match(caseWorkspace, /id="caseActiveImage"/);
  assert.match(caseWorkspace, /await openExistingCase\(result\.caseId\)/);
  assert.match(caseWorkspace, /MAX_CASE_IMAGE_BYTES = 50 \* 1024 \* 1024/);
  assert.doesNotMatch(caseWorkspace, /fetch\(['"]\/api\/content\/uploads/);
  assert.match(globeVr, /MXApplicationClient\.cases\.listMedia\(caseId, requestSession\)/);
  assert.match(globeVr, /caseMedia: activeCaseState\?\.media \|\| \[\]/);
});

test('browser media access remains gesture-bound and does not request permissions on dashboard load', () => {
  assert.doesNotMatch(dashboardSplash, /getUserMedia|navigator\.permissions|requestPermission/);
  assert.doesNotMatch(guidedTooltip, /getUserMedia|navigator\.permissions|requestPermission/);
  assert.match(application, /micBtn\.addEventListener\('click', handleMicTap\)/);
  assert.match(application, /realtimeToggleBtn\.addEventListener\('change'/);
  assert.match(dashboardSplash, /function mayAutoplayWelcome\(\)/);
  assert.match(dashboardSplash, /touchDevice && coarsePointer/);
  assert.doesNotMatch(viewer, /alert\('JS Error|alert\('Promise Rejection/);
});

test('dashboard splash is a one-shot sequence triggered only by Open Dashboard', async () => {
  await access(new URL('../assets/xr-ui-fx/audio/system/Welcome.wav', import.meta.url));
  assert.match(dashboard, /id="dashboardSplash"/);
  assert.match(dashboard, /id="dashboardWelcomeAudio"[\s\S]*Welcome\.wav/);
  assert.match(dashboard, /dashboard-splash\.css\?v=1/);
  assert.match(dashboardSplash, /const TOTAL_MS = 4000/);
  assert.match(dashboardSplash, /const FADE_MS = 500/);
  assert.match(dashboardSplash, /audio\.play\(\)\.catch/);
  assert.match(dashboardSplash, /mxg:dashboard-splash-complete/);
  assert.match(dashboardSplash, /getCueUrl\('SND-027'\)/);
  assert.match(dashboardSplash, /auth-state-panel/);
  assert.match(landing, /dashboardSplashTrigger\.textContent\.trim\(\) !== 'Open Dashboard'/);
  assert.match(landing, /sessionStorage\.setItem\('mx_dashboard_splash_pending', '1'\)/);
  assert.match(dashboardSplash, /function consumeStartIntent\(\)/);
  assert.match(dashboardSplash, /sessionStorage\?\.removeItem\(INTENT_KEY\)/);
  assert.match(dashboardSplash, /if \(!consumeStartIntent\(\)\) \{[\s\S]*skip\(\)/);
  assert.doesNotMatch(dashboardSplash, /splash-preview/);
  assert.match(dashboardSplashStyles, /\.dashboard-splash\.is-visible/);
  assert.match(dashboardSplashStyles, /\.dashboard-splash\.is-exiting/);
  assert.match(dashboardSplashStyles, /prefers-reduced-motion: reduce/);
});

test('Settings exposes the organized UI sound schema as a previewable replacement card', () => {
  assert.match(dashboard, /id="settingsSoundsCard"/);
  assert.match(dashboard, /id="settingsSoundFamilies"[^>]*role="region"[^>]*tabindex="0"/);
  assert.match(dashboard, /id="settingsSoundFileInput"[^>]*accept="\.wav,\.mp3,\.m4a,audio\/wav,audio\/mpeg,audio\/mp4"/);
  assert.match(dashboard, /id="settingsSoundSave"[^>]*disabled>Save changes/);
  assert.match(dashboard, /sound-storage\.js\?v=2/);
  assert.match(soundStorage, /mxgenius:ui-sounds-updated/);
  assert.match(dashboard, /sound-settings\.js\?v=2/);
  assert.equal((soundCueSchema.match(/^SND-\d{3},/gm) || []).length, 27);
  assert.match(soundCueSchema, /SND-027,Welcome\.wav,audio\/system,Open Dashboard/);
  for (const family of ['audio/ui', 'audio/spatial', 'audio/system']) assert.match(soundCueSchema, new RegExp(family.replace('/', '\\/')));
  assert.match(soundSettings, /fetch\(SCHEMA_URL, \{ cache: 'no-store' \}\)/);
  assert.match(soundSettings, /FAMILY_ORDER = \['audio\/ui', 'audio\/spatial', 'audio\/system'\]/);
  assert.match(soundSettings, /new Audio\(source\)/);
  assert.match(soundSettings, /stageReplacement/);
  assert.match(soundSettings, /MXGeniusSoundStorage/);
  assert.match(soundSettings, /adapter\.saveIndex/);
  assert.match(soundSettings, /pendingResets/);
  assert.match(soundSettings, /current\.byCue/);
  assert.match(soundStorage, /uiSounds\.getContent/);
  assert.match(soundStorage, /expectedVersion: current\.version/);
  assert.match(soundStorage, /URL\.createObjectURL\(blob\)/);
  assert.match(soundStorage, /MXGENIUS_AUTH\?\.getToken/);
  assert.match(soundStorage, /forceRefresh: true/);
  assert.match(soundStorage, /function authenticatedRequest/);
  assert.match(client, /\/api\/ui-sounds/);
  assert.match(client, /uiSounds: Object\.freeze/);
  assert.match(xrUiAudio, /id: 'SND-001'/);
  assert.match(xrUiAudio, /MXGeniusSoundStorage/);
  const applicationClientIndex = dashboard.search(/<script src="application-client\.js\?v=\d+"><\/script>/);
  const soundStorageIndex = dashboard.indexOf('<script src="sound-storage.js?v=2"></script>');
  const splashIndex = dashboard.indexOf('<script src="dashboard-splash.js?v=4"></script>');
  assert.ok(applicationClientIndex < soundStorageIndex && soundStorageIndex < splashIndex);
  assert.match(applicationStyles, /\.settings-sound-family/);
  assert.match(applicationStyles, /\.settings-sound-cue/);
  assert.match(applicationStyles, /\.settings-sound-families\s*\{[\s\S]*max-height: min\(58vh, 560px\);[\s\S]*overflow-y: auto;/);
  assert.match(applicationStyles, /\.settings-sound-families:focus-visible/);
  assert.doesNotMatch(soundSettings, /localStorage|sessionStorage/);
});

test('Settings groups model controls under AI and appearance plus sounds under Customize', () => {
  assert.match(dashboard, /id="settingsOperationsCard"[\s\S]*class="settings-card-title"[\s\S]*AI[\s\S]*Data &amp; Cache[\s\S]*id="settingsTextModel"/);
  assert.match(dashboard, /id="settingsCustomizeCard"[\s\S]*class="settings-card-title"[\s\S]*Customize[\s\S]*id="settingsSoundsCard"[\s\S]*Interface Sounds/);
  assert.equal((dashboard.match(/id="settingsSignOutBtn"/g) || []).length, 1);
  assert.match(dashboard, /class="settings-actions"[\s\S]*Restart Tour[\s\S]*id="settingsSignOutBtn"/);
  assert.match(applicationStyles, /\.settings-actions\s*\{[\s\S]*flex-direction: row/);
});

test('Operations Center Settings owns the server-managed JetNet connection without browser credential storage', () => {
  assert.match(operationsCenter, /data-tab="settings"[\s\S]*id="panel-settings"/);
  assert.match(operationsCenter, /id="settingsJetNetCard"[\s\S]*JetNet Connection/);
  assert.match(operationsCenter, /id="settingsJetNetIdentity"[^>]*type="email"/);
  assert.match(operationsCenter, /id="settingsJetNetCredential"[^>]*type="password"/);
  assert.match(operationsCenter, /encrypted server-side, and never returned to this browser/);
  assert.doesNotMatch(dashboard, /id="settingsJetNetCard"/);
  assert.doesNotMatch(application, /MXApplicationClient\.jetnetConnection\.(?:get|put|delete)/);
  assert.match(operationsCenterScript, /MXApplicationClient\.jetnetConnection\.get/);
  assert.match(operationsCenterScript, /MXApplicationClient\.jetnetConnection\.put/);
  assert.match(operationsCenterScript, /MXApplicationClient\.jetnetConnection\.delete/);
  assert.match(operationsCenterScript, /authenticatedSession\(\{ forceRefresh: true \}\)/);
  assert.doesNotMatch(operationsCenterScript, /localStorage\.setItem\([^\n]*JetNet/i);
});

test('Customer Operations exposes the complete Equipment Drive publish and assign lifecycle', async () => {
  const equipmentWorkspace = await readFile(new URL('../equipment-pack-workspace.js', import.meta.url), 'utf8');
  for (const id of [
    'settingsPacksCard', 'settingsPackCreate', 'settingsPackName', 'settingsPackFamily',
    'settingsPackSelect', 'settingsPackFolder', 'settingsPackPublish', 'settingsPackPublishManuals', 'settingsPackVersion',
    'settingsPackManuals', 'settingsPackManualSelect', 'settingsPackManualDetail',
    'settingsPackDevice', 'settingsPackAssign', 'settingsPackStatus', 'settingsPackHistory'
  ]) assert.match(operationsCenter, new RegExp(`id="${id}"`));

  assert.match(operationsCenter, /equipment-pack-workspace\.js\?v=12/);
  assert.match(operationsCenter, /id="settingsPackFamily"[^>]*required/);
  assert.match(equipmentWorkspace, /manual-catalog\.json\?v=1/);
  assert.match(equipmentWorkspace, /document\.createElement\('optgroup'\)/);
  assert.match(operationsCenter, />Equipment Drives<\/h4>/);
  assert.match(operationsCenter, />Create a drive<\/summary>/);
  assert.match(operationsCenter, /<span>1 · Drive<\/span>/);
  assert.match(operationsCenter, /class="customer-module customer-module--drives equipment-pack-workspace"/);
  assert.match(operationsCenter, /id="settingsPackFolderChoose"/);
  assert.match(operationsCenter, /id="settingsPackFolderName"/);
  assert.match(customerOperations, /MXEquipmentPacks\?\.init/);
  assert.match(equipmentWorkspace, /webkitRelativePath/);
  assert.match(equipmentWorkspace, /crypto\.subtle\.digest\('SHA-256'/);
  assert.match(equipmentWorkspace, /client\.createVersion/);
  assert.match(equipmentWorkspace, /client\.uploadBlock/);
  assert.match(equipmentWorkspace, /client\.uploadStatus/);
  assert.match(equipmentWorkspace, /storedBlocks/);
  assert.match(equipmentWorkspace, /client\.publishVersion/);
  assert.match(equipmentWorkspace, /client\.publishManualLibrary/);
  assert.match(equipmentWorkspace, /manualsFromVersion/);
  assert.match(equipmentWorkspace, /client\.assignVersion/);
  assert.match(equipmentWorkspace, /edgeDevices\.deployments/);
  assert.match(equipmentWorkspace, /Loading Equipment Drives/);
  assert.doesNotMatch(equipmentWorkspace, /Loading Equipment Packs|Select a pack|Creating Equipment Pack|Equipment Pack publication failed/);
  assert.doesNotMatch(equipmentWorkspace, /localStorage|sessionStorage/);
});

test('Customer Operations approves Pi-originated short claims without exposing credentials', () => {
  for (const id of [
    'settingsDevicesCard',
    'settingsDeviceForm',
    'settingsDeviceName',
    'settingsDeviceClaimCode',
    'settingsDeviceRegister',
    'settingsDeviceRefresh',
    'settingsDeviceList',
    'settingsDeviceRevokedList',
    'settingsDeviceRevokedCount'
  ]) assert.match(operationsCenter, new RegExp(`id="${id}"`));

  assert.match(operationsCenter, />Devices<\/h4>/);
  assert.match(operationsCenter, /Approve device/);
  assert.match(operationsCenter, /seven-digit code shown on a Pi/);
  assert.match(client, /function listEdgeDevices/);
  assert.match(client, /function approveEdgeDeviceClaim/);
  assert.match(client, /edgeDevices: Object\.freeze/);
  assert.match(customerOperations, /client\.edgeDevices\.list/);
  assert.match(customerOperations, /client\.edgeDevices\.approveClaim/);
  assert.match(customerOperations, /client\.edgeDevices\.revoke/);
  assert.match(customerOperations, /Last connected:/);
  assert.doesNotMatch(customerOperations, /navigator\.clipboard\.writeText/);
  assert.doesNotMatch(customerOperations, /localStorage|sessionStorage/);
});

test('Settings profile and image persistence use the current shared auth session', () => {
  assert.match(application, /async function settingsSession\(\{ forceRefresh = false \} = \{\}\)/);
  assert.match(application, /MXGENIUS_AUTH\?\.getToken[\s\S]{0,100}getToken\(\{ forceRefresh \}\)/);
  assert.match(application, /async function withSettingsSession\(operation\)/);
  assert.match(application, /settingsSession\(\{ forceRefresh: true \}\)/);
  assert.match(application, /profile\.getImage\(requestSession\)/);
  assert.match(application, /profile\.putImage\(file, requestSession\)/);
  assert.match(application, /profile\.deleteImage\(requestSession\)/);
  assert.match(client, /getProfileImage[\s\S]*cache: 'no-store'/);
  assert.doesNotMatch(application, /if \(session\.accessToken\) \{[\s\S]{0,120}profile\.get/);
});

test('context help binds accessible anchored popovers across product surfaces', () => {
  assert.match(guidedTooltip, /function open\(anchor, id/);
  assert.match(guidedTooltip, /function close\(options/);
  assert.match(guidedTooltip, /function bind\(root = document\)/);
  assert.match(guidedTooltip, /\[data-guide-id\]/);
  assert.match(guidedTooltip, /setAttribute\('role', 'dialog'\)/);
  assert.match(guidedTooltip, /event\.key !== 'Escape'/);
  assert.match(guidedTooltip, /document\.addEventListener\('pointerdown'/);
  assert.match(guidedTooltipStyles, /\.guided-help-trigger/);
  assert.match(guidedTooltipStyles, /\.guided-tooltip-popover/);
  assert.match(guidedTooltipStyles, /max-width: 640px/);

  const surfaceMarkup = [dashboard, globeVr, viewer].join('\n');
  const declaredIds = matches(/data-guide-id=["']([a-z0-9-]+)["']/g, `${surfaceMarkup}\n${application}`);
  const onboardingIds = matches(/guideId:\s*'([a-z0-9-]+)'/g, onboarding);
  const reachableIds = new Set([...declaredIds, ...onboardingIds, 'sensor-bridge-flow']);
  const manifestIds = new Set(tooltipManifest.tooltips.map((item) => item.id));
  assert.ok(declaredIds.length >= 7, 'expected contextual help on browser, globe/sensor, and viewer surfaces');
  declaredIds.forEach((id) => assert.ok(manifestIds.has(id), `${id} needs a tooltip manifest entry`));
  tooltipManifest.tooltips
    .filter((item) => item.status !== 'retired' && !['planned', 'semantic'].includes(item.activation))
    .forEach((item) => assert.ok(reachableIds.has(item.id), `${item.id} needs a trigger or onboarding step`));
  assert.match(globeVr, /sensorOnlyScene \? 'sensor-bridge-flow' : 'fleet-globe-controls'/);
  assert.match(application, /guide\.hidden = false/);
});

test('guided tooltip manifest keeps every onboarding guide scripted or media-complete', async () => {
  assert.equal(tooltipManifest.manifest_kind, 'mxgenius_environment');
  assert.equal(tooltipManifest.schema_version, '1.0.0');
  assert.equal(tooltipManifest.version, 12);
  assert.ok(Array.isArray(tooltipManifest.surfaces));
  assert.equal(tooltipManifest.surfaces.length, 8);
  const surfaceIds = tooltipManifest.surfaces.map((surface) => surface.id);
  assert.equal(new Set(surfaceIds).size, surfaceIds.length, 'environment surface IDs must be unique');
  const surfaceById = new Map(tooltipManifest.surfaces.map((surface) => [surface.id, surface]));
  for (const surfaceId of tooltipManifest.navigation_order) {
    assert.equal(surfaceById.get(surfaceId)?.kind, 'tab', `${surfaceId} must be a canonical tab surface`);
  }
  assert.equal(surfaceById.get('operations-center')?.capabilities.some((item) => item.id === 'customer-operations'), true);
  assert.match(surfaceById.get('settings')?.purpose || '', /Equipment Drives/);
  assert.equal(tooltipManifest.terminology.some((item) => item.term === 'Equipment Drive'), true);
  assert.match(tooltipManifest.state_boundary.live_context, /Current tab/);
  assert.ok(Array.isArray(tooltipManifest.tooltips));
  assert.ok(tooltipManifest.tooltips.length >= 25);
  assert.deepEqual(
    tooltipManifest.tooltips.filter((item) => item.status === 'ready').map((item) => item.id),
    [
      'main-navigation',
      'ai-copilot',
      'maintenance-case',
      'fleet-globe-controls',
      'fleet-location-data',
      'aircraft-explorer',
      '3d-viewer-navigation',
      'model-library',
      'model-context'
    ]
  );
  assert.match(guidedTooltip, /services\/mcp\/config\/environment-manifest\.json\?v=12/);
  assert.match(guidedTooltip, /function loadEnvironmentManifest\(\)/);
  assert.match(viewerNavigationCaptions, /^WEBVTT\r?\n/);
  assert.match(viewerNavigationCaptions, /00:00:00\.400 --> 00:00:05\.850/);
  assert.match(viewerNavigationCaptions, /Desktop HUD Preview mirrors the spatial interface/);
  const ids = tooltipManifest.tooltips.map((item) => item.id);
  assert.equal(new Set(ids).size, ids.length, 'tooltip IDs must be unique');

  for (const item of tooltipManifest.tooltips) {
    assert.ok(surfaceById.has(item.surface), `${item.id} must reference a canonical environment surface`);
    const owners = tooltipManifest.surfaces.filter((surface) => surface.target_ids.includes(item.id));
    assert.equal(owners.length, 1, `${item.id} must have exactly one environment-surface owner`);
    assert.equal(owners[0].id, item.surface, `${item.id} owner must match its declared surface`);
  }
  for (const surface of tooltipManifest.surfaces) {
    surface.target_ids.forEach((targetId) => assert.ok(ids.includes(targetId), `${surface.id} references unknown target ${targetId}`));
  }

  for (const item of tooltipManifest.tooltips) {
    assert.match(item.id, /^[a-z0-9-]+$/);
    assert.ok(item.title && item.script, `${item.id} needs a title and narration script`);
    assert.ok(['scripted', 'recording', 'ready', 'retired'].includes(item.status), `${item.id} has an unsupported status`);
    if (item.activation) assert.ok(['planned', 'semantic'].includes(item.activation), `${item.id} has an unsupported activation`);
    if (item.status === 'recording') {
      await access(new URL(`../assets/xr-ui-fx/audio/tooltips/scripts/${item.voiceover}`, import.meta.url));
    }
    if (item.status !== 'ready') continue;
    const requiredMedia = [
      access(new URL(`../assets/xr-ui-fx/audio/tooltips/scripts/${item.video}`, import.meta.url)),
      access(new URL(`../assets/xr-ui-fx/audio/tooltips/scripts/${item.voiceover}`, import.meta.url))
    ];
    if (item.captions) {
      requiredMedia.push(access(new URL(`../assets/xr-ui-fx/audio/tooltips/scripts/${item.captions}`, import.meta.url)));
    }
    await Promise.all(requiredMedia);
  }

  const productionGuides = tooltipManifest.tooltips.filter((item) => item.status !== 'retired' && item.activation !== 'semantic');
  assert.equal(productionGuides.length, 19);
  productionGuides.forEach((item) => {
    assert.ok(item.surface, `${item.id} needs a surface`);
    assert.ok(Array.isArray(item.touchpoints) && item.touchpoints.length >= 3, `${item.id} needs mapped touchpoints`);
    assert.ok(Array.isArray(item.beats) && item.beats.length === 4, `${item.id} needs a four-beat recording outline`);
  });

  const masterParagraphs = tooltipVoiceoverMaster.trim().split(/\r?\n\s*\r?\n/);
  assert.deepEqual(masterParagraphs, productionGuides.map((item) => item.script));
});

test('compatibility-source cards escape text and avoid external identifiers in inline handlers', () => {
  assert.match(application, /function escapeMarkup\(/);
  assert.match(application, /data-aircraft-id/);
  assert.match(application, /data-company-id/);
  assert.doesNotMatch(application, /onclick="showCompanyDetail\(\$\{/);
  assert.doesNotMatch(application, /onclick="showAircraftDetail\(\$\{/);
});

test('bundled 3D catalog does not claim demo assets are validated operational twins', () => {
  assert.ok(modelCatalog.length > 0);
  for (const model of modelCatalog) {
    if (model.provider === 'sketchfab') {
      assert.equal(model.operationalStatus, 'external_reference', `${model.uid} must remain an external reference`);
      assert.ok(model.sourceUrl && model.attribution?.required, `${model.uid} must retain source attribution`);
    } else {
      assert.equal(model.operationalStatus, 'demo_asset', `${model.file} must be explicitly classified`);
    }
  }
});

test('retained JetNet, cache, globe, chat, 3D, and document boundaries remain mounted', () => {
  for (const method of ['bulkAircraft', 'aircraftList', 'flightData', 'aircraftBundle', 'staticJson']) {
    assert.match(client, new RegExp(`\\b${method}\\b`), `${method} client boundary must remain`);
  }
  assert.match(cache, /cachedFetch/);
  assert.match(application, /function loadGlobe\(/);
  assert.match(application, /function showAircraftDetail\(/);
  assert.match(application, /function setupChatPanel\(/);
  assert.match(application, /display_index\/catalog\.json/);
  assert.match(application, /let cachedFleetSignals = \[\]/);
  assert.match(application, /llamaContext\.completion/);
  assert.match(application, /Cloud and on-device assistance are unavailable/);
  assert.match(application, /MX3DViewer/);
  assert.match(dashboard, /src="cache\.js"[\s\S]*src="application-client\.js(?:\?v=\d+)?"[\s\S]*src="case-workspace\.js(?:\?v=\d+)?"[\s\S]*src="app\.js(?:\?v=\d+)?"/);
});

test('fleet access uses the server-side proxy marker without browser credentials', () => {
  assert.match(application, /TOKEN = 'LIVE_TOKEN'/);
  assert.match(application, /BEARER = ''/);
  assert.doesNotMatch(application, /MXGENIUS_CONFIG\.getCompatibilitySession/);
  assert.doesNotMatch(application, /EmailAddress\s*:/);
  assert.match(client, /Authenticated application session required/);
  assert.match(client, /X-MXG-Organization-ID/);
  assert.match(fleetProxy, /MXGENIUS_AUTHZ_URL/);
  assert.match(fleetProxy, /MXGENIUS_INTERNAL_BEARER_TOKEN/);
  assert.match(fleetProxy, /await authorize\(request\)/);
  assert.match(fleetProxy, /FLEET_RATE_LIMIT_PER_MINUTE/);
});

test('fleet globe uses zoom-aware screen-space aviation cluster markers', () => {
  assert.match(application, /function aggregateGlobeClusters\(/);
  assert.match(application, /\.htmlElementsData\(selectedLiveTrafficAircraft\(\) \? \[\.\.\.initialDisplayClusters, selectedLiveTrafficAircraft\(\)\] : initialDisplayClusters\)/);
  assert.match(application, /\.htmlElement\(createGlobeClusterMarker\)/);
  assert.match(application, /anchor\.className = 'fleet-map-anchor'/);
  assert.match(application, /\.htmlAltitude\(d => d\?\._kind === 'live-traffic' \? 0\.006 : 0\.0015\)/);
  assert.match(application, /\.onZoom\(handleGlobeZoom\)/);
  assert.match(application, /\.pointsData\(displayClusters\)/);
  assert.match(application, /\.pointsTransitionDuration\(0\)/);
  assert.match(application, /\.htmlTransitionDuration\(0\)/);
  assert.match(application, /\.globeCurvatureResolution\(1\)/);
  assert.match(application, /texture\.anisotropy = Math\.min\(16, maximum\)/);
  assert.match(dashboard, /data-texture="earth-dark-hd\.png"/);
  assert.match(dashboard, /data-texture="earth-water-hd\.png"/);
  assert.match(application, /cluster\.airportCount > 1/);
  assert.match(applicationStyles, /\.fleet-map-marker__beacon/);
  assert.match(applicationStyles, /\.fleet-map-anchor/);
  assert.match(applicationStyles, /\.fleet-map-marker__count/);
  assert.match(applicationStyles, /\.fleet-map-marker--stacked/);
  assert.match(applicationStyles, /#globeViz\s*\{[\s\S]*isolation: isolate/);
  assert.match(applicationStyles, /\.globe-sheet\s*\{[\s\S]*z-index: 30/);
});

test('fleet globe maps one selected live flight without altitude pegs or duplicate data controls', () => {
  assert.doesNotMatch(dashboard, /id="globeFlightRoutesButton"/);
  assert.equal((dashboard.match(/id="globeLiveTrafficButton"/g) || []).length, 1);
  assert.match(application, /function renderLiveTrafficList\(/);
  assert.match(application, /function selectLiveTrafficAircraft\(/);
  assert.match(application, /\.pointsData\(displayClusters\)/);
  assert.match(application, /\.htmlElementsData\(selectedFlight \? \[\.\.\.displayClusters, selectedFlight\] : displayClusters\)/);
  assert.match(application, /\.arcsData\(selectedFlight \? liveTrafficRibbons\(selectedFlight\) : \[\]\)/);
  assert.match(application, /function liveTrafficRibbons\(aircraft\)/);
  assert.match(application, /departureObserved \? 'observed takeoff' : 'first observed position'/);
  assert.match(application, /arrivalObserved \? 'observed landing' : 'live position'/);
  assert.match(application, /\.arcDashAnimateTime\(2400\)/);
  assert.doesNotMatch(application, /\.pointsData\(liveTrafficEnabled \? \[\.\.\.displayClusters, \.\.\.liveTrafficAircraft\]/);
  assert.match(applicationStyles, /\.live-flight-marker/);
  assert.match(applicationStyles, /\.live-flight-row\.is-selected/);
});

test('fleet globe starts deterministic OpenSky polling only from its live-traffic control', () => {
  assert.match(dashboard, /id="globeLiveTrafficButton"/);
  assert.match(dashboard, /id="globeLiveTrafficRibbon"/);
  assert.match(dashboard, /<span>Feed<\/span><span>Select<\/span><span>Track<\/span>/);
  assert.match(application, /const LIVE_TRAFFIC_POLL_MS = 30000/);
  assert.match(application, /MXApplicationClient\.liveTraffic/);
  assert.match(application, /MXApplicationClient\.liveTrafficTrack/);
  assert.match(application, /document\.visibilityState !== 'hidden'/);
  assert.match(application, /document\.getElementById\('tab-dashboard'\)\?\.classList\.contains\('active'\)/);
  assert.match(application, /scheduleLiveTrafficRefresh\(LIVE_TRAFFIC_POLL_MS - age\)/);
  assert.match(applicationStyles, /\.live-traffic-button\[data-state="live"\]/);
  assert.match(applicationStyles, /@keyframes live-traffic-flight/);
  assert.match(application, /setLiveTrafficRibbonState\('live', selectedSummary\)/);
  assert.match(application, /renderLiveTrafficList\(\)/);
  assert.match(application, /liveTrafficSelectedId = liveTrafficAircraft\.find/);
  assert.match(application, /selected\.icao24 !== previousSelectedId[\s\S]*globeInstance\?\.pointOfView/);
  assert.match(application, /liveTrafficButton\.addEventListener\('click', \(event\) => \{[\s\S]*event\.stopPropagation\(\);[\s\S]*toggleLiveTraffic\(\)/);
  assert.match(application, /row\.addEventListener\('click', \(event\) => \{[\s\S]*event\.stopPropagation\(\);[\s\S]*selectLiveTrafficAircraft/);
  assert.match(application, /addEventListener\('wheel',[\s\S]*event\.preventDefault\(\);[\s\S]*\{ passive: false \}\)/);
  assert.match(applicationStyles, /\.globe-container\s*\{[\s\S]*overscroll-behavior: contain/);
});

test('live traffic remains available when the optional fleet registry is degraded', () => {
  const loadGlobeIndex = application.indexOf('async function loadGlobe()');
  const controlsIndex = application.indexOf('setupGlobeSheet();', loadGlobeIndex);
  const fleetRequestIndex = application.indexOf('MXApplicationClient.aircraftList', loadGlobeIndex);
  assert.ok(loadGlobeIndex >= 0);
  assert.ok(controlsIndex > loadGlobeIndex && controlsIndex < fleetRequestIndex);
  assert.match(application, /Fleet registry unavailable; continuing with independent globe layers/);
  assert.match(application, /counts: \{ aog: 0, aftt12000: 0, aftt8000: 0, other: 0 \}/);
  assert.doesNotMatch(application, /Could not load aircraft registry data/);
});

test('public runtime configuration mounts the live core without embedding credentials', () => {
  assert.match(dashboard, /src="runtime-config\.js\?v=5"/);
  assert.match(runtimeConfig, /https:\/\/mxg-core\.[a-z0-9-]+\.centralus\.azurecontainerapps\.io/);
  assert.match(runtimeConfig, /https:\/\/mxg-fleet\.[a-z0-9-]+\.centralus\.azurecontainerapps\.io/);
  assert.match(runtimeConfig, /allowInsecurePilot: false/);
  assert.doesNotMatch(runtimeConfig, /sk-(?:proj-)?[A-Za-z0-9_-]{20,}/);
});

test('immutable SQLx migrations retain LF bytes in Windows deployment archives', () => {
  assert.match(gitAttributes, /^services\/mcp\/migrations\/\*\.sql text eol=lf$/m);
  assert.match(mcpGitAttributes, /^migrations\/\*\.sql text eol=lf$/m);
});

test('live field probe covers the deployed frontend, core, memory, MCP, and manual assets', () => {
  for (const marker of [
    'Dashboard release assets',
    'Core readiness',
    'MCP registry',
    'Fleet authentication boundary',
    'FAA candidate retrieval',
    'Structured chat',
    'Thread persistence',
    'Manual retrieval and images',
    'Realtime WebRTC'
  ]) {
    assert.match(liveProbe, new RegExp(marker));
  }
  assert.match(liveProbe, /dashboardScriptAsset\('application-client\.js'\)/);
  assert.match(liveProbe, /dashboardScriptAsset\('realtime-client\.js'\)/);
  assert.match(liveProbe, /deployedAppAsset = dashboardScriptAsset\('app\.js'\)/);
  assert.doesNotMatch(liveProbe, /application-client\.js\?v=\d+/);
  assert.doesNotMatch(liveProbe, /realtime-client\.js\?v=\d+/);
  assert.doesNotMatch(liveProbe, /app\.js\?v=\d+/);
});
