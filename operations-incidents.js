// Reports and their descriptions live in the signed-in organization's workspace.
const key = 'operations-incidents';
const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' });

async function digest(file) {
  const bytes = new Uint8Array(await crypto.subtle.digest('SHA-256', await file.arrayBuffer()));
  return 'sha256:' + Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
}

function entries(payload) {
  if (!payload.workspace) return [];
  const doc = payload.workspace.document;
  if (doc?.schema !== 1 || !Array.isArray(doc.incidents)) {
    throw new Error('This register requires a newer version of Operations Center.');
  }
  return doc.incidents;
}

export async function addIncident(api, session, details, file) {
  if (!details.title || !details.summary || !details.date) throw new Error('Enter a title, date and summary.');
  if (!file || file.size > 50 * 1024 * 1024 || !/\.pdf$/i.test(file.name)
      || await file.slice(0, 5).text() !== '%PDF-') {
    throw new Error('Choose a PDF report up to 50 MB.');
  }

  const hash = await digest(file);
  const save = (expectedVersion, document) => api.save(key, {
    title: 'Incident register', status: 'collecting', expectedVersion, document
  }, session);
  let payload = await api.get(key, session);
  if (!payload.workspace) payload = await save(0, { schema: 1, incidents: [] });
  const records = entries(payload);
  // If an upload succeeded before a version conflict, retry without uploading it again.
  let asset = payload.assets.find(item => item.section_key === 'reports' && item.content_hash === hash);
  if (asset && records.some(item => item.assetId === asset.id)) {
    throw new Error('This PDF is already in the register.');
  }
  if (!asset) {
    ({ asset } = await api.uploadAsset(key, file, { section: 'reports', session }));
  }
  if (asset.content_hash !== hash) throw new Error('The stored PDF did not match the selected file.');
  const entry = { ...details, assetId: asset.id, number: records.length + 1 };
  return save(payload.workspace.version, { ...payload.workspace.document, incidents: [entry, ...records] });
}

function reportReader(dialog) {
  const pageLabel = dialog.querySelector('[data-page]');
  const previous = dialog.querySelector('[data-prev]');
  const next = dialog.querySelector('[data-next]');
  const zoom = dialog.querySelector('[data-zoom]');
  const viewport = dialog.querySelector('.incident-paper');
  const paper = viewport.firstElementChild;
  const library = new URL('./assets/vendor/pdfjs-6.5.438/', import.meta.url);
  let task, pdf, pdfjs, generation = 0, page = 1, enlarged = false;

  async function render() {
    if (!pdf) return;
    const current = ++generation;
    previous.disabled = page <= 1;
    next.disabled = page >= pdf.numPages;
    zoom.setAttribute('aria-pressed', String(enlarged));
    pageLabel.textContent = `Page ${page} of ${pdf.numPages}`;
    paper.replaceChildren();
    try {
      const source = await pdf.getPage(page);
      if (current !== generation) return;
      const width = enlarged ? Math.max(900, viewport.clientWidth * 1.5) : Math.min(880, viewport.clientWidth);
      const base = source.getViewport({ scale: 1 });
      const view = source.getViewport({ scale: Math.min(width / base.width, 2200 / base.height) });
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const canvas = document.createElement('canvas');
      canvas.width = Math.ceil(view.width * ratio);
      canvas.height = Math.ceil(view.height * ratio);
      canvas.setAttribute('aria-hidden', 'true');
      const layer = document.createElement('div');
      layer.className = 'textLayer';
      layer.style.setProperty('--total-scale-factor', view.scale);
      const text = new pdfjs.TextLayer({ textContentSource: source.streamTextContent(), container: layer, viewport: view });
      await Promise.all([source.render({ canvas, viewport: view, transform: [ratio, 0, 0, ratio, 0, 0] }).promise, text.render()]);
      if (current !== generation) return;
      paper.style.width = `${view.width}px`;
      paper.style.height = `${view.height}px`;
      paper.replaceChildren(canvas, layer);
      viewport.scrollTo(0, 0);
    } catch {
      if (current === generation) pageLabel.textContent = 'Preview unavailable. Download the PDF to read it.';
    }
  }

  previous.onclick = () => { if (page > 1) { page--; void render(); } };
  next.onclick = () => { if (page < pdf?.numPages) { page++; void render(); } };
  zoom.onclick = () => { enlarged = !enlarged; void render(); };
  const observer = new ResizeObserver(() => { if (dialog.open) void render(); });
  dialog.onclose = () => {
    generation++;
    observer.disconnect();
    void task?.destroy();
    pdf = task = null;
    paper.replaceChildren();
  };
  return async (title, blob) => {
    const current = ++generation;
    dialog.querySelector('strong').textContent = title;
    pageLabel.textContent = 'Opening PDF…';
    previous.disabled = next.disabled = zoom.disabled = true;
    dialog.showModal();
    try {
      const [lib, data] = await Promise.all([import(new URL('pdf.min.js', library).href), blob.arrayBuffer()]);
      if (current !== generation) return;
      pdfjs = lib;
      pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdf.worker.min.js', library).href;
      task = pdfjs.getDocument({ data, useWasm: false, enableXfa: false, standardFontDataUrl: new URL('standard_fonts/', library).href });
      const documentRef = await task.promise;
      if (current !== generation) return;
      pdf = documentRef;
      page = 1;
      enlarged = zoom.disabled = false;
      observer.observe(viewport);
    } catch {
      if (current === generation) pageLabel.textContent = 'Preview unavailable. Download the PDF to read it.';
    }
  };
}

export function mountIncidents(panel, withSession) {
  const api = MXApplicationClient.projectWorkspaces;
  const get = selector => panel.querySelector(selector);
  const form = get('#incidentForm');
  const status = get('#incidentStatus');
  const list = get('#incidentList');
  const add = get('#incidentAdd');
  const refresh = get('#incidentRefresh');
  const progress = get('#incidentProgress');
  const read = reportReader(get('dialog'));

  function card(item, asset) {
    const row = get('#incidentCard').content.firstElementChild.cloneNode(true);
    const find = selector => row.querySelector(selector);
    find('[data-number]').textContent = 'INC-' + String(item.number).padStart(3, '0');
    find('time').dateTime = item.date;
    find('time').textContent = dateFormat.format(new Date(item.date));
    find('h3').textContent = item.title;
    find('[data-summary]').textContent = item.summary;
    if (item.decision) {
      find('.incident-decision').hidden = false;
      find('.incident-decision p').textContent = item.decision;
    }
    const buttons = row.querySelectorAll('button');
    const feedback = find('[role="status"]');
    if (!asset || asset.media_type !== 'application/pdf') {
      buttons.forEach(button => { button.disabled = true; });
      feedback.textContent = 'Report unavailable.';
      return row;
    }
    find('[data-size]').textContent = `PDF · ${Math.ceil(asset.byte_size / 1024)} KB`;
    async function open(download) {
      buttons.forEach(button => { button.disabled = true; });
      feedback.textContent = 'Loading report…';
      try {
        const blob = await withSession(session => api.getAsset(key, asset.id, session));
        if (await digest(blob) !== asset.content_hash) throw new Error('PDF mismatch');
        feedback.textContent = '';
        if (!row.isConnected || panel.hidden) return;
        if (!download) return await read(item.title, blob);
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = asset.original_filename;
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 30000);
      } catch {
        feedback.textContent = 'Could not open the verified PDF. Refresh and try again.';
      } finally {
        buttons.forEach(button => { button.disabled = false; });
      }
    }
    find('[data-read]').onclick = () => open(false);
    find('[data-download]').onclick = () => open(true);
    return row;
  }

  function render(payload) {
    const records = entries(payload);
    const assets = new Map(payload.assets.map(asset => [asset.id, asset]));
    list.replaceChildren(...records.map(item => card(item, assets.get(item.assetId))));
    status.textContent = records.length
      ? `${records.length} incident${records.length === 1 ? '' : 's'} · Shared with your organization`
      : 'No incidents yet. Reports are shared with your organization.';
    add.disabled = false;
  }
  async function load() {
    add.disabled = refresh.disabled = true;
    list.replaceChildren();
    status.textContent = 'Loading incident reports…';
    try {
      render(await withSession(session => api.get(key, session)));
    } catch {
      status.textContent = 'Could not load the incident register. Check your access and refresh.';
    } finally {
      refresh.disabled = false;
    }
  }
  function toggle(show) {
    form.hidden = !show;
    add.setAttribute('aria-expanded', String(show));
    refresh.disabled = show;
    if (show) {
      form.elements.namedItem('title').focus();
    } else {
      form.reset();
      progress.textContent = '';
      add.focus();
    }
  }
  refresh.onclick = load;
  add.onclick = () => toggle(form.hidden);
  get('#incidentCancel').onclick = () => toggle(false);
  form.onsubmit = async event => {
    event.preventDefault();
    if (add.disabled) return;
    const values = new FormData(form);
    const details = Object.fromEntries(['title', 'summary', 'decision', 'date'].map(k => [k, values.get(k).trim()]));
    const busy = value => {
      add.disabled = value;
      for (const field of form.elements) field.disabled = value;
    };
    busy(true);
    progress.textContent = 'Saving report…';
    try {
      const payload = await withSession(session => addIncident(api, session, details, values.get('report')));
      render(payload);
      toggle(false);
    } catch (error) {
      progress.textContent = error.status === 409 ? 'The register changed. Save again to include those changes.' : error.message;
    } finally {
      busy(false);
    }
  };
  return load();
}
