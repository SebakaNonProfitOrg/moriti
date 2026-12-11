const HOME_TITLE = 'Moriti: A shade for every South African voice';
const CONSENT_TITLE = 'Before you record · Moriti';

// View routing: #consent shows the privacy step, anything else shows home
export function initRouter({ closeMenu } = {}) {
  const viewHome = document.getElementById('view-home');
  const viewConsent = document.getElementById('view-consent');

  function route() {
    const onConsent = location.hash === '#consent';
    viewHome.hidden = onConsent;
    viewConsent.hidden = !onConsent;
    document.title = onConsent ? CONSENT_TITLE : HOME_TITLE;

    if (closeMenu) closeMenu();

    if (onConsent || !location.hash || location.hash === '#home') {
      window.scrollTo(0, 0);
    } else {
      const target = document.querySelector(location.hash);
      if (target) target.scrollIntoView();
    }
  }

  window.addEventListener('hashchange', route);
  route();

  return { route };
}
