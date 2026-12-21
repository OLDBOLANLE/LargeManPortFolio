// Mobile navigation
const menu = document.querySelector('.menu');
const links = document.querySelector('.nav-links');
function closeMenu() {
  links.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}
menu.addEventListener('click', () => {
  const isOpen = links.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(isOpen));
});
links.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
// Display screenshots when their files are added to the images folder.
document.querySelectorAll('.project-media img').forEach(img => {
  function showImage() {
    if (img.naturalWidth > 0) {
      img.hidden = false;
      img.previousElementSibling.hidden = true;
    }
  }
  img.addEventListener('load', showImage);
  if (img.complete) showImage();
});
document.querySelector('#year').textContent = new Date().getFullYear();
