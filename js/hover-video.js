// Plays a product's preview video when hovering over its card, and pauses/resets on leave
function initHoverVideo() {
  const menuGrid = document.getElementById('menuGrid');
  if (!menuGrid) return;

  menuGrid.addEventListener('mouseenter', (e) => {
    const card = e.target.closest('.food-card');
    if (!card) return;
    const video = card.querySelector('.food-video');
    if (!video) return;

    card.classList.add('is-playing');
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Fallback silently if video URL fails or browser blocks autoplay
        card.classList.remove('is-playing');
      });
    }
  }, true);

  menuGrid.addEventListener('mouseleave', (e) => {
    const card = e.target.closest('.food-card');
    if (!card || card.contains(e.relatedTarget)) return;
    const video = card.querySelector('.food-video');
    if (!video) return;

    video.pause();
    video.currentTime = 0;
    card.classList.remove('is-playing');
  }, true);
}
