import { initRouter } from './router.js';
import { initMobileMenu } from './nav.js';
import { initConsentForm } from './consent.js';
import { initRegionSelection } from './regions.js';
import { initRecorder } from './recorder.js';

const menu = initMobileMenu();

initConsentForm();
initRegionSelection();
initRecorder();
initRouter({ closeMenu: menu.close });
