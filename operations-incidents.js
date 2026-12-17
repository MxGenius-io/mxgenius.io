const key = 'operations-incidents';

export async function verifiedPdf(bytes, asset) {
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  const hex = Array.from(hash, byte => byte.toString(16).padStart(2, '0')).join('');
  if (asset.media_type !== 'application/pdf' || asset.content_hash !== 'sha256:' + hex) {
    throw new Error('This file does not match the original report.');
  }
  return new Blob([bytes], { type: 'application/pdf' });
}

export async function mountIncidents(panel, withSession) {
  const api = MXApplicationClient.projectWorkspaces;
  const status = panel.querySelector('#incidentStatus');
  const { workspace, assets } = await withSession(session => api.get(key, session));
  const record = workspace?.document?.incidents?.[0];
  if (!record) {
    status.textContent = 'No incident reports yet.';
    return;
  }
  const asset = assets.find(item => item.id === record.assetId);
  if (!asset) throw new Error('Report attachment unavailable.');
  const reader = panel.querySelector('.xdrive-guides');
  const pick = reader.querySelector('button[data-guide-url]');
  const link = reader.querySelector('a');
  const date = new Date(record.date).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' });
  reader.querySelector('.eyebrow').textContent = `INC-${String(record.number).padStart(3, '0')} · ${date}`;
  pick.textContent = record.title;
  reader.querySelector('[data-summary]').textContent = record.summary;
  reader.querySelector('[data-decision]').textContent = record.decision || '';
  reader.hidden = false;

  const { mountReader } = await import('./xdrive-guide-reader.js?v=2');
  const bytes = Uint8Array.from(atob(record.pdfBase64), char => char.charCodeAt(0));
  const pdf = await verifiedPdf(bytes, asset);
  pick.dataset.guideUrl = link.href = URL.createObjectURL(pdf);
  link.hidden = false;
  pick.disabled = false;
  status.hidden = true;
  mountReader(reader);
}
