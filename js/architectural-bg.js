/**
 * Minimal Cinematic Background Controller
 * Injects the pure vertical purple-to-black gradient and subtle halftone layer
 * (no geometric lines, polygons, or particles).
 */

document.addEventListener('DOMContentLoaded', () => {
    if (!document.querySelector('.cinematic-bg')) {
        const bg = document.createElement('div');
        bg.className = 'cinematic-bg';
        bg.setAttribute('aria-hidden', 'true');
        bg.innerHTML = '<div class="cinematic-bg__glow"></div><div class="cinematic-bg__halftone"></div>';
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
