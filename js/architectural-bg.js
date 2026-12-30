/**
 * Cinematic Background Controller
 * Injects the lightweight CSS-layered .cinematic-bg system across every page
 * and drives subtle, GPU-friendly pointer parallax and scroll depth variables.
 */

document.addEventListener('DOMContentLoaded', () => {
    if (!document.querySelector('.cinematic-bg')) {
        const bg = document.createElement('div');
        bg.className = 'cinematic-bg';
        bg.setAttribute('aria-hidden', 'true');
        bg.innerHTML = [
            '<div class="cinematic-bg__glow"></div>',
            '<div class="cinematic-bg__grid"></div>',
            '<div class="cinematic-bg__planes">',
            '  <div class="cinematic-bg__plane cinematic-bg__plane--primary"></div>',
            '  <div class="cinematic-bg__plane cinematic-bg__plane--secondary"></div>',
            '  <div class="cinematic-bg__plane cinematic-bg__plane--lines"></div>',
            '</div>'
        ].join('');
        document.body.prepend(bg);
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const root = document.documentElement;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = null;

    const tick = () => {
        currentX += (targetX - currentX) * 0.08;
        currentY += (targetY - currentY) * 0.08;
        root.style.setProperty('--cbg-px', `${currentX.toFixed(2)}px`);
        root.style.setProperty('--cbg-py', `${currentY.toFixed(2)}px`);

        if (Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05) {
            rafId = requestAnimationFrame(tick);
        } else {
            rafId = null;
        }
    };

    if (isFinePointer) {
        window.addEventListener('pointermove', (e) => {
            targetX = (e.clientX / window.innerWidth - 0.5) * 28;
            targetY = (e.clientY / window.innerHeight - 0.5) * 22;
            if (!rafId) rafId = requestAnimationFrame(tick);
        }, { passive: true });
    }

    const onScroll = () => {
        const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
        const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
        root.style.setProperty('--cbg-scroll', `${(progress * 120).toFixed(1)}px`);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
});
