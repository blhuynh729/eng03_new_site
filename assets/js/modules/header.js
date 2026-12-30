// Header shadow once the page scrolls, plus the reading-progress bar.
// Also lines the search box's left edge up with the page content.
export function initHeader() {
  const header = document.querySelector('[data-header]');
  const progress = document.querySelector('[data-read-progress]');
  if (!header) return;

  let queued = false;

  const update = () => {
    queued = false;
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 4);

    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.setProperty('--progress', max > 0 ? Math.min(1, y / max).toFixed(4) : 0);
    }
  };

  window.addEventListener('scroll', () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });

  update();
  alignSearch(header);
}

// The search box starts where the page's content starts (the title's left
// edge), which moves with the screen width and the sidebar's width or
// collapsed state. It never comes closer than 24px to the site name.
// Before this runs, the CSS lines it up with the content's usual padding.
function alignSearch(header) {
  const search = header.querySelector('.search-trigger');
  const brandText = header.querySelector('.brand__text');
  const target = document.querySelector('.home h1, .page-hero, .docs-main h1, main h1');
  const main = document.querySelector('.docs-main') || document.querySelector('main');
  if (!search || !target) return;

  const desktop = window.matchMedia('(min-width: 960px)');

  const align = () => {
    search.style.marginLeft = '';
    if (!desktop.matches) return;
    const brandRight = brandText ? brandText.getBoundingClientRect().right : 0;
    const want = Math.max(target.getBoundingClientRect().left, brandRight + 24);
    // Where the box would sit with no margin at all
    const natural = search.getBoundingClientRect().left - parseFloat(getComputedStyle(search).marginLeft);
    search.style.marginLeft = `${Math.max(0, want - natural)}px`;
  };

  let queued = false;
  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      align();
    });
  };

  if (main && 'ResizeObserver' in window) new ResizeObserver(schedule).observe(main);
  window.addEventListener('resize', schedule);
  desktop.addEventListener('change', schedule);
  align();
}
