export function initMobileMenu() {
  const menuBtn = document.getElementById('menu-btn');
  const links = document.getElementById('nav-links');

  function setOpen(open) {
    links.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  function close() {
    setOpen(false);
  }

  menuBtn.addEventListener('click', function () {
    setOpen(!links.classList.contains('open'));
  });

  links.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') close();
  });

  return { close };
}
