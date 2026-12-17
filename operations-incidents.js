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

  async function display(bytes) {
    const { mountReader } = await import('./xdrive-guide-reader.js?v=2');
    const pdf = await verifiedPdf(bytes, asset);
    const url = URL.createObjectURL(pdf);
    pick.dataset.guideUrl = link.href = url;
    link.hidden = false;
    pick.disabled = false;
    status.hidden = true;
    mountReader(reader);
  }

  // Keep the small report in the same private, versioned document as its summary.
  if (record.pdfBase64) {
    await display(Uint8Array.from(atob(record.pdfBase64), c => c.charCodeAt(0)));
    return;
  }
  try {
    const pdf = await withSession(session => api.getAsset(key, asset.id, session));
    await display(await pdf.arrayBuffer());
  } catch (error) {
    if (error.status !== 502) throw error;
    // Restore a failed asset read only from a byte-for-byte match of the saved PDF.
    const restore = panel.querySelector('[data-restore]');
    status.textContent = 'The original PDF is unavailable. Select the matching PDF to restore the preview.';
    restore.hidden = false;
    restore.onchange = async () => {
      const file = restore.files[0];
      if (!file) return;
      restore.disabled = true;
      try {
        if (file.size !== asset.byte_size || file.size > 350000) throw new Error('Select the matching small report PDF.');
        const bytes = new Uint8Array(await file.arrayBuffer());
        await verifiedPdf(bytes, asset);
        const pdfBase64 = btoa(Array.from(bytes, b => String.fromCharCode(b)).join(''));
        const incidents = workspace.document.incidents.map(item => item === record ? { ...item, pdfBase64 } : item);
        const saved = await withSession(session => api.save(key, {
          title: workspace.title, status: workspace.status, expectedVersion: workspace.version,
          document: { ...workspace.document, incidents }
        }, session));
        if (saved.workspace?.document?.incidents?.[0]?.pdfBase64 !== pdfBase64) throw new Error('Refresh the report to verify the saved PDF.');
        restore.hidden = true;
        await display(bytes);
      } catch (error) {
        status.textContent = error.message;
        restore.value = '';
        restore.disabled = false;
      }
    };
  }
}
