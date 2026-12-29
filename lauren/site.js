const lightbox = document.querySelector('.lightbox');

if (typeof lightbox.showModal === 'function') {
  const enlargedPhoto = lightbox.querySelector('img');
  const caption = lightbox.querySelector('figcaption');
  let activePhotoLink;

  for (const link of document.querySelectorAll('.work-image')) {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();

      activePhotoLink = link;
      enlargedPhoto.src = link.href;
      enlargedPhoto.alt = link.querySelector('img').alt;
      const photoCaption = link.closest('figure').querySelector('figcaption');
      if (caption) caption.textContent = photoCaption?.querySelector('h3')?.textContent || photoCaption?.textContent || '';
      lightbox.showModal();
    });
  }

  lightbox.querySelector('button').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener('close', () => {
    enlargedPhoto.removeAttribute('src');
    activePhotoLink?.focus({ preventScroll: true });
  });
}

for (const preview of document.querySelectorAll('.video-preview')) {
  preview.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();

    const player = document.createElement('iframe');
    player.src = 'https://www.youtube-nocookie.com/embed/' + preview.dataset.video;
    player.title = preview.dataset.title;
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    player.allow = 'encrypted-media; picture-in-picture; fullscreen';
    player.allowFullscreen = true;
    preview.replaceWith(player);
    player.focus();
  });
}

const encorePreview = document.querySelector('.encore-preview');
const encoreDialog = document.querySelector('.encore-dialog');

if (encorePreview && typeof encoreDialog?.showModal === 'function') {
  const video = encoreDialog.querySelector('video');

  encorePreview.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    video.src = encorePreview.href;
    encoreDialog.showModal();
    video.play().catch(() => {});
  });

  encoreDialog.querySelector('button').addEventListener('click', () => encoreDialog.close());
  encoreDialog.addEventListener('click', (event) => {
    if (event.target === encoreDialog) encoreDialog.close();
  });
  encoreDialog.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
    encorePreview.focus({ preventScroll: true });
  });
}

const portraitStack = document.querySelector('.portrait-stack');

if (portraitStack) {
  const pile = portraitStack.querySelector('.stack-pile');
  const cards = [...pile.querySelectorAll('.stack-card')];
  const position = portraitStack.querySelector('.stack-position');
  let active = 0;
  let pointerStart;
  let swiped = false;

  function showPortrait(index) {
    const focusedCard = cards.includes(document.activeElement);
    active = (index + cards.length) % cards.length;
    cards.forEach((card, i) => {
      const slot = (i - active + cards.length) % cards.length;
      card.dataset.slot = slot;
      card.tabIndex = slot === 0 ? 0 : -1;
      card.setAttribute('aria-label', slot === 0
        ? 'Next portrait, currently ' + card.dataset.label.toLowerCase()
        : 'Show ' + card.dataset.label.toLowerCase());
    });
    position.textContent = (active + 1) + ' of ' + cards.length;
    if (focusedCard) cards[active].focus({ preventScroll: true });
  }

  portraitStack.querySelector('.stack-next').addEventListener('click', () => showPortrait(active + 1));
  portraitStack.querySelector('.stack-previous').addEventListener('click', () => showPortrait(active - 1));

  pile.addEventListener('click', (event) => {
    if (swiped && event.detail !== 0) return;
    const card = event.target.closest('.stack-card');
    if (!card) return;
    const index = cards.indexOf(card);
    showPortrait(index === active ? active + 1 : index);
  });

  pile.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      showPortrait(active + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });

  pile.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    pointerStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
    swiped = false;
  });

  pile.addEventListener('pointerup', (event) => {
    if (!pointerStart || event.pointerId !== pointerStart.id) return;
    const x = event.clientX - pointerStart.x;
    const y = event.clientY - pointerStart.y;
    pointerStart = undefined;
    if (Math.abs(x) < 45 || Math.abs(x) < Math.abs(y) * 1.25) return;
    swiped = true;
    showPortrait(active + (x < 0 ? 1 : -1));
  });

  pile.addEventListener('pointercancel', () => { pointerStart = undefined; });
}
