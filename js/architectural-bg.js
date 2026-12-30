/**
 * Minimal Cinematic Background Controller
 * Injects the vertical purple-to-black gradient, calm river-water wave layers,
 * and subtle halftone dot texture.
 */

document.addEventListener('DOMContentLoaded', () => {
    if (!document.querySelector('.cinematic-bg')) {
        const bg = document.createElement('div');
        bg.className = 'cinematic-bg';
        bg.setAttribute('aria-hidden', 'true');
        bg.innerHTML = [
            '<div class="cinematic-bg__glow"></div>',
            '<div class="cinematic-bg__waves">',
            '  <svg class="cinematic-bg__wave cinematic-bg__wave--1" viewBox="0 0 1200 320" preserveAspectRatio="none">',
            '    <defs>',
            '      <linearGradient id="cbgWaveGrad1" x1="0" y1="0" x2="0" y2="1">',
            '        <stop offset="0%" stop-color="#8128E8" stop-opacity="0.72"/>',
            '        <stop offset="55%" stop-color="#54139B" stop-opacity="0.38"/>',
            '        <stop offset="100%" stop-color="#210D35" stop-opacity="0"/>',
            '      </linearGradient>',
            '    </defs>',
            '    <path fill="url(#cbgWaveGrad1)" d="M0,0 L1200,0 L1200,190 C1050,245 900,135 600,190 C300,245 150,135 0,190 Z"/>',
            '  </svg>',
            '  <svg class="cinematic-bg__wave cinematic-bg__wave--2" viewBox="0 0 1200 320" preserveAspectRatio="none">',
            '    <defs>',
            '      <linearGradient id="cbgWaveGrad2" x1="0" y1="0" x2="0" y2="1">',
            '        <stop offset="0%" stop-color="#54139B" stop-opacity="0.52"/>',
            '        <stop offset="65%" stop-color="#210D35" stop-opacity="0.26"/>',
            '        <stop offset="100%" stop-color="#08070D" stop-opacity="0"/>',
            '      </linearGradient>',
            '    </defs>',
            '    <path fill="url(#cbgWaveGrad2)" d="M0,0 L1200,0 L1200,220 C1000,155 800,285 600,220 C400,155 200,285 0,220 Z"/>',
            '  </svg>',
            '  <svg class="cinematic-bg__wave cinematic-bg__wave--3" viewBox="0 0 1200 320" preserveAspectRatio="none">',
            '    <defs>',
            '      <linearGradient id="cbgWaveGrad3" x1="0" y1="0" x2="0" y2="1">',
            '        <stop offset="0%" stop-color="#8128E8" stop-opacity="0.34"/>',
            '        <stop offset="60%" stop-color="#210D35" stop-opacity="0.18"/>',
            '        <stop offset="100%" stop-color="#08070D" stop-opacity="0"/>',
            '      </linearGradient>',
            '    </defs>',
            '    <path fill="url(#cbgWaveGrad3)" d="M0,0 L1200,0 L1200,160 C980,225 780,105 600,160 C420,225 220,105 0,160 Z"/>',
            '  </svg>',
            '</div>',
            '<div class="cinematic-bg__halftone"></div>'
        ].join('');
        document.body.prepend(bg);
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const root = document.documentElement;
    const onScroll = () => {
        const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
        const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
        root.style.setProperty('--cbg-scroll', `${(progress * 80).toFixed(1)}px`);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
});
