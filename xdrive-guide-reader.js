const assets = new URL('./assets/vendor/pdfjs-6.5.438/', import.meta.url);
let libraryPromise;

function loadLibrary() {
  libraryPromise ??= import(new URL('pdf.min.js', assets).href).then((pdfjs) => {
    pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdf.worker.min.js', assets).href;
    return pdfjs;
  });
  return libraryPromise;
}

export function mountReader(reader) {
  const guideButtons = [...reader.querySelectorAll('button[data-guide-url]')];
  const status = reader.querySelector('[data-guide-now]');
  const controls = reader.querySelector('[data-guide-controls]');
  const previous = reader.querySelector('[data-guide-previous]');
  const next = reader.querySelector('[data-guide-next]');
  const pagePicker = reader.querySelector('[data-guide-pages]');
  const zoomButton = reader.querySelector('[data-guide-zoom]');
  const viewport = reader.querySelector('[data-guide-scroll]');
  const pageElement = reader.querySelector('[data-guide-page]');
  const message = reader.querySelector('[data-guide-message]');
  if (!guideButtons.length || !status || !controls || !previous || !next ||
      !pagePicker || !zoomButton || !viewport || !pageElement || !message) return;

  let activeGuide = guideButtons.find((button) => button.getAttribute('aria-pressed') === 'true') || guideButtons[0];
  let documentTask;
  let pdf;
  let pdfjs;
  let selection = 0;
  let renderRequest = 0;
  let renderTask;
  let textLayer;
  let pageNumber = 1;
  let viewportWidth = 0;
  let zoomed = false;
  let failed = false;

  const guideName = () => activeGuide.dataset.guideName || activeGuide.textContent.trim();

  function setMessage(text) {
    message.textContent = text;
    message.hidden = !text;
  }

  function cancelRender() {
    renderRequest += 1;
    renderTask?.cancel();
    textLayer?.cancel();
    renderTask = null;
    textLayer = null;
    return renderRequest;
  }

  function updateControls() {
    previous.disabled = pageNumber <= 1;
    next.disabled = pageNumber >= pdf.numPages;
    pagePicker.value = String(pageNumber);
    zoomButton.setAttribute('aria-pressed', String(zoomed));
  }

  function showError(text) {
    failed = true;
    viewport.hidden = true;
    status.textContent = text;
    setMessage(text);
    reader.setAttribute('aria-busy', 'false');
  }

  async function renderPage({ resetScroll = false } = {}) {
    const source = pdf;
    const width = viewport.clientWidth;
    if (!source || !width) return;

    viewportWidth = width;
    const requestedPage = pageNumber;
    const request = cancelRender();
    reader.setAttribute('aria-busy', 'true');

    try {
      const page = await source.getPage(requestedPage);
      if (request !== renderRequest) return;

      const fitWidth = Math.min(width, 880);
      const pageWidth = zoomed ? Math.max(Math.round(fitWidth * 1.5), 760) : fitWidth;
      const scale = pageWidth / page.getViewport({ scale: 1 }).width;
      const display = page.getViewport({ scale });
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const canvas = document.createElement('canvas');
      canvas.width = Math.ceil(display.width * ratio);
      canvas.height = Math.ceil(display.height * ratio);
      canvas.setAttribute('aria-hidden', 'true');

      const layer = document.createElement('div');
      layer.className = 'textLayer';
      layer.style.setProperty('--total-scale-factor', display.scale);
      layer.style.setProperty('--scale-round-x', '1px');
      layer.style.setProperty('--scale-round-y', '1px');
      textLayer = new pdfjs.TextLayer({
        textContentSource: page.streamTextContent(),
        container: layer,
        viewport: display
      });
      renderTask = page.render({
        canvas,
        viewport: display,
        transform: [ratio, 0, 0, ratio, 0, 0]
      });
      await Promise.all([renderTask.promise, textLayer.render()]);
      if (request !== renderRequest) return;

      renderTask = null;
      textLayer = null;
      failed = false;
      pageElement.style.width = `${display.width}px`;
      pageElement.style.height = `${display.height}px`;
      pageElement.replaceChildren(canvas, layer);
      if (resetScroll) {
        viewport.scrollTop = 0;
        viewport.scrollLeft = 0;
      }
      status.textContent = `${guideName()} · Page ${requestedPage} of ${source.numPages}`;
      setMessage('');
      reader.setAttribute('aria-busy', 'false');
    } catch (error) {
      if (request !== renderRequest) return;
      cancelRender();
      console.error('XDrive guide page failed to render.', error);
      showError('This page could not be displayed. Try another page or open the PDF directly.');
    }
  }

  async function chooseGuide(button) {
    if (button === activeGuide && documentTask && !failed) return;

    const selected = ++selection;
    cancelRender();
    const priorTask = documentTask;
    documentTask = null;
    void priorTask?.destroy().catch(() => {});
    pdf = null;
    activeGuide = button;
    pageNumber = 1;
    zoomed = false;
    failed = false;
    viewport.hidden = true;
    controls.hidden = true;
    pageElement.replaceChildren();
    status.textContent = '';
    guideButtons.forEach((candidate) => candidate.setAttribute('aria-pressed', String(candidate === button)));
    setMessage(`Opening ${guideName()}…`);
    reader.setAttribute('aria-busy', 'true');

    try {
      pdfjs = await loadLibrary();
      if (selected !== selection) return;

      const task = pdfjs.getDocument({
        url: new URL(button.dataset.guideUrl, document.baseURI).href,
        standardFontDataUrl: new URL('standard_fonts/', assets).href,
        useWasm: false,
        enableXfa: false
      });
      documentTask = task;
      const source = await task.promise;
      if (selected !== selection) return;

      pdf = source;
      const options = Array.from({ length: pdf.numPages }, (_, index) => {
        const number = index + 1;
        return new Option(`Page ${number} of ${pdf.numPages}`, String(number));
      });
      pagePicker.replaceChildren(...options);
      controls.hidden = false;
      viewport.hidden = false;
      updateControls();
      await renderPage({ resetScroll: true });
    } catch (error) {
      if (selected !== selection) return;
      console.error('XDrive guide failed to open.', error);
      showError('The inline reader could not open this guide. Open the PDF directly.');
    }
  }

  function goToPage(number) {
    if (!pdf || number < 1 || number > pdf.numPages) return;
    pageNumber = number;
    viewport.hidden = false;
    updateControls();
    void renderPage({ resetScroll: true });
  }

  guideButtons.forEach((button) => button.addEventListener('click', () => void chooseGuide(button)));
  previous.addEventListener('click', () => goToPage(pageNumber - 1));
  next.addEventListener('click', () => goToPage(pageNumber + 1));
  pagePicker.addEventListener('change', () => goToPage(Number(pagePicker.value)));
  zoomButton.addEventListener('click', () => {
    zoomed = !zoomed;
    goToPage(pageNumber);
  });

  const resize = () => {
    if (viewport.clientWidth !== viewportWidth) void renderPage();
  };
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(resize);
    observer.observe(viewport);
  } else {
    window.addEventListener('resize', resize);
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      void chooseGuide(activeGuide);
    }, { rootMargin: '120px' });
    observer.observe(reader);
  } else {
    void chooseGuide(activeGuide);
  }
}

document.querySelectorAll('[data-xdrive-guide-reader]').forEach(mountReader);
