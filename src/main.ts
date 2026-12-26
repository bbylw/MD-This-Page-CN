import './styles.css';

type MdKind = 'h1' | 'h2' | 'quote' | 'text' | 'bullet' | 'fence' | 'math' | 'blank';

interface MdLine {
  kind: MdKind;
  prefix: string;
  body: string;
}

/** The demo article, as the preview tab would render it. */
const markdownLines: MdLine[] = [
  { kind: 'h1', prefix: '# ', body: '麦克斯韦方程组的两种写法' },
  { kind: 'blank', prefix: '', body: '' },
  { kind: 'quote', prefix: '> ', body: '来源：example.com/notes/maxwell' },
  { kind: 'quote', prefix: '> ', body: 'Abel · 2026 年 3 月 12 日' },
  { kind: 'blank', prefix: '', body: '' },
  {
    kind: 'text',
    prefix: '',
    body: '把四个方程并排放好，电磁学就变成一张可以对照的表：左边是通量，右边是散度。',
  },
  { kind: 'blank', prefix: '', body: '' },
  { kind: 'h2', prefix: '## ', body: '积分形式' },
  { kind: 'blank', prefix: '', body: '' },
  {
    kind: 'text',
    prefix: '',
    body: '积分形式把场放在一个闭合面上，读起来更像「穿过这个面的总量」。',
  },
  { kind: 'blank', prefix: '', body: '' },
  { kind: 'bullet', prefix: '- ', body: '高斯定律：电通量对应电荷' },
  { kind: 'bullet', prefix: '- ', body: '法拉第定律：磁通量的变化对应电动势' },
  { kind: 'blank', prefix: '', body: '' },
  { kind: 'fence', prefix: '', body: '$$' },
  {
    kind: 'math',
    prefix: '',
    body: '\\oint \\mathbf{E}\\cdot d\\mathbf{A} = \\frac{Q}{\\varepsilon_0}',
  },
  { kind: 'fence', prefix: '', body: '$$' },
];

const markdownText = markdownLines.map((line) => line.prefix + line.body).join('\n');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function renderMarkdown(list: HTMLElement): HTMLElement[] {
  const fragment = document.createDocumentFragment();

  markdownLines.forEach((line, index) => {
    const item = document.createElement('li');
    item.className = `k-${line.kind}`;

    const gutter = document.createElement('span');
    gutter.className = 'md__n';
    gutter.textContent = String(index + 1).padStart(2, '0');
    gutter.setAttribute('aria-hidden', 'true');

    const text = document.createElement('span');
    text.className = 'md__txt';
    if (line.prefix) {
      const prefix = document.createElement('span');
      prefix.className = 'md__pre';
      prefix.textContent = line.prefix;
      text.append(prefix);
    }
    text.append(document.createTextNode(line.body || '\u00a0'));

    item.append(gutter, text);
    fragment.append(item);
  });

  list.replaceChildren(fragment);
  return Array.from(list.children) as HTMLElement[];
}

function initTopbar(): void {
  const topbar = document.querySelector<HTMLElement>('[data-topbar]');
  if (!topbar) return;

  const sync = () => {
    topbar.classList.toggle('is-stuck', window.scrollY > 6);
  };

  sync();
  window.addEventListener('scroll', sync, { passive: true });
}

function initReveals(): void {
  const items = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
  if (items.length === 0) return;

  if (reducedMotion.matches) {
    items.forEach((item) => item.classList.add('is-in'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.14, rootMargin: '0px 0px -6% 0px' },
  );

  items.forEach((item) => observer.observe(item));
}

function initBench(): void {
  const bench = document.querySelector<HTMLElement>('[data-bench]');
  const page = document.querySelector<HTMLElement>('[data-page]');
  const list = document.querySelector<HTMLElement>('[data-md-lines]');
  const status = document.querySelector<HTMLElement>('[data-status]');
  const grid = document.querySelector<HTMLElement>('[data-mode]');
  const replay = document.querySelector<HTMLButtonElement>('[data-replay]');
  if (!bench || !page || !list || !status || !grid || !replay) return;

  const mdStats = document.querySelector<HTMLElement>('[data-md-stats]');
  const intro = status.textContent?.trim() ?? '';
  const lines = renderMarkdown(list);
  if (mdStats) {
    mdStats.textContent = `${lines.length} 行 · ${Array.from(markdownText).length} 字符`;
  }
  const noise = Array.from(page.querySelectorAll<HTMLElement>('[data-noise]'));
  const views = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-view]'));
  const timers: number[] = [];
  let played = false;

  const setView = (view: 'page' | 'md') => {
    grid.dataset.mode = view;
    views.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.view === view));
    });
  };

  const later = (delay: number, run: () => void) => {
    timers.push(window.setTimeout(run, delay));
  };

  const collapse = (element: HTMLElement) => {
    element.style.maxHeight = `${element.scrollHeight}px`;
    requestAnimationFrame(() => {
      element.style.maxHeight = '0px';
      element.style.opacity = '0';
      element.style.marginBlock = '0px';
      element.style.paddingBlock = '0px';
      element.style.borderWidth = '0px';
      element.classList.add('is-gone');
    });
  };

  const hideNoise = () => {
    noise.forEach((element) => {
      element.style.maxHeight = '0px';
      element.style.opacity = '0';
      element.style.marginBlock = '0px';
      element.style.paddingBlock = '0px';
      element.style.borderWidth = '0px';
    });
  };

  const restore = () => {
    page.classList.remove('is-clean');
    noise.forEach((element) => {
      element.classList.remove('is-gone');
      element.removeAttribute('style');
    });
    lines.forEach((line) => line.classList.remove('is-in'));
    list.classList.remove('is-armed');
  };

  const finish = () => {
    page.classList.add('is-clean');
    status.textContent = `已移除 ${noise.length} 块噪声，得到 ${lines.length} 行 Markdown。`;
  };

  const play = () => {
    timers.forEach((timer) => window.clearTimeout(timer));
    timers.length = 0;

    restore();
    list.classList.add('is-armed');
    setView('page');
    status.textContent = intro;

    if (reducedMotion.matches) {
      hideNoise();
      page.classList.add('is-clean');
      lines.forEach((line) => line.classList.add('is-in'));
      setView('md');
      finish();
      return;
    }

    later(200, () => {
      noise.forEach((element, index) => later(index * 80, () => collapse(element)));
    });

    const markdownStart = 520;
    later(markdownStart, () => {
      setView('md');
      lines.forEach((line, index) => {
        later(markdownStart + index * 42, () => line.classList.add('is-in'));
      });
      later(markdownStart + lines.length * 42 + 200, finish);
    });
  };

  views.forEach((button) => {
    button.addEventListener('click', () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.length = 0;

      if (button.dataset.view === 'md') {
        hideNoise();
        page.classList.add('is-clean');
        list.classList.remove('is-armed');
        lines.forEach((line) => line.classList.add('is-in'));
        setView('md');
        finish();
        return;
      }

      restore();
      setView('page');
      status.textContent = intro;
    });
  });

  replay.addEventListener('click', play);

  if (reducedMotion.matches) {
    lines.forEach((line) => line.classList.add('is-in'));
    hideNoise();
    page.classList.add('is-clean');
    setView('md');
    finish();
    return;
  }

  list.classList.add('is-armed');

  const observer = new IntersectionObserver(
    (entries) => {
      if (played) return;
      if (!entries.some((entry) => entry.isIntersecting)) return;
      played = true;
      observer.disconnect();
      play();
    },
    { threshold: 0.32 },
  );
  observer.observe(bench);
}

function initReadout(): void {
  const page = document.querySelector<HTMLElement>('[data-page]');
  const htmlValue = document.querySelector<HTMLElement>('[data-num="html"]');
  const mdValue = document.querySelector<HTMLElement>('[data-num="md"]');
  const ratioValue = document.querySelector<HTMLElement>('[data-num="ratio"]');
  const htmlBar = document.querySelector<HTMLElement>('[data-bar="html"]');
  const mdBar = document.querySelector<HTMLElement>('[data-bar="md"]');
  const ratioBar = document.querySelector<HTMLElement>('[data-bar="ratio"]');
  if (!page || !htmlValue || !mdValue || !ratioValue) return;

  const clone = page.cloneNode(true) as HTMLElement;
  clone.querySelectorAll('[data-noise]').forEach((element) => {
    element.removeAttribute('data-noise');
    element.removeAttribute('data-tag');
  });
  // Inline styles are added by the demo animation, not part of the page source.
  clone.querySelectorAll('[style]').forEach((element) => element.removeAttribute('style'));
  const html = clone.innerHTML.replace(/\s+/g, ' ').trim();

  const htmlChars = Array.from(html).length;
  const mdChars = Array.from(markdownText).length;
  const ratio = Math.round((mdChars / htmlChars) * 100);

  const format = (value: number) => value.toLocaleString('en-US');
  htmlValue.textContent = format(htmlChars);
  mdValue.textContent = format(mdChars);
  ratioValue.textContent = `${ratio}%`;

  const readout = document.querySelector<HTMLElement>('.readout');
  if (!readout) return;

  const fill = () => {
    if (htmlBar) htmlBar.style.width = '100%';
    if (mdBar) mdBar.style.width = `${ratio}%`;
    if (ratioBar) ratioBar.style.width = `${ratio}%`;
  };

  if (reducedMotion.matches) {
    fill();
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      fill();
    },
    { threshold: 0.3 },
  );
  observer.observe(readout);
}

initTopbar();
initReveals();
initBench();
initReadout();
