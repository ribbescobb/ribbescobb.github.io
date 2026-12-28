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
      caption.textContent = photoCaption.querySelector('h3')?.textContent || photoCaption.textContent;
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
