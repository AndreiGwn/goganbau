import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/inter';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';

import { initNav, initReveal, initCompare, initHeroVideo } from './ui.js';
import { initInquiryForms } from './inquiry.js';
import { initQuote } from './quote.js';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reducedMotion) document.documentElement.classList.add('js-motion');

initNav();
initReveal();
initCompare();
initHeroVideo();
initInquiryForms();
initQuote();

