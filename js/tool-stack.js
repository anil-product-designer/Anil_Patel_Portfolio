
// ─── Tool data ──────────────────────────────────────────────────
const tools = {
  design: [
    {
      name: 'Figma',
      tag: 'Design',
      color: '#1ABCFE',
      icon: `<img src="https://cdn.simpleicons.org/figma" width="32" height="32" loading="lazy" alt="Figma">`
    },
    {
      name: 'FigJam',
      tag: 'Whiteboard',
      color: '#F24E1E',
      icon: `<img src="https://cdn.simpleicons.org/figma/F24E1E" width="32" height="32" loading="lazy" alt="FigJam">`
    },
    {
      name: 'Canva',
      tag: 'Graphics',
      color: '#00C4CC',
      icon: `<img src="https://www.google.com/s2/favicons?domain=canva.com&sz=128" width="32" height="32" loading="lazy" alt="Canva" onerror="this.src='https://cdn.jsdelivr.net/gh/simple-icons/simple-icons@11.15.0/icons/canva.svg';this.classList.add('is-mono');">`
    },
    {
      name: 'Framer',
      tag: 'Prototyping',
      color: '#0055FF',
      icon: `<img class="is-mono" src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/framer.svg" width="32" height="32" loading="lazy" alt="Framer">`
    },
    {
      name: 'Whimsical',
      tag: 'Diagrams',
      color: '#7C5CFC',
      icon: `<img src="https://www.google.com/s2/favicons?domain=whimsical.com&sz=128" width="32" height="32" loading="lazy" alt="Whimsical">`
    },
    {
      name: 'Napkin',
      tag: 'Visuals',
      color: '#F59E0B',
      icon: `<img src="https://www.google.com/s2/favicons?domain=napkin.ai&sz=128" width="32" height="32" loading="lazy" alt="Napkin">`
    },
    {
      name: 'Figma Make',
      tag: 'AI Design',
      color: '#A259FF',
      icon: `<img src="https://cdn.simpleicons.org/figma/A259FF" width="32" height="32" loading="lazy" alt="Figma Make">`
    },
  ],
  build: [
    {
      name: 'Cursor',
      tag: 'AI Editor',
      color: '#6EE7B7',
      icon: `<img class="is-mono" src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/cursor.svg" width="32" height="32" loading="lazy" alt="Cursor" onerror="this.classList.remove('is-mono');this.src='https://www.google.com/s2/favicons?domain=cursor.com&sz=128';">`
    },
    {
      name: 'GitHub',
      tag: 'Version Control',
      color: '#ffffff',
      icon: `<img class="is-mono" src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/github.svg" width="32" height="32" loading="lazy" alt="GitHub">`
    },
    {
      name: 'Vercel',
      tag: 'Deployment',
      color: '#ffffff',
      icon: `<img class="is-mono" src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/vercel.svg" width="32" height="32" loading="lazy" alt="Vercel">`
    },
    {
      name: 'Netlify',
      tag: 'Deployment',
      color: '#00C7B7',
      icon: `<img src="https://cdn.simpleicons.org/netlify/00C7B7" width="32" height="32" loading="lazy" alt="Netlify">`
    },
    {
      name: 'Supabase',
      tag: 'Database',
      color: '#3ECF8E',
      icon: `<img src="https://cdn.simpleicons.org/supabase/3ECF8E" width="32" height="32" loading="lazy" alt="Supabase">`
    },
    {
      name: 'Replit',
      tag: 'Cloud IDE',
      color: '#F26207',
      icon: `<img src="https://cdn.simpleicons.org/replit/F26207" width="32" height="32" loading="lazy" alt="Replit">`
    },
  ],
  ai: [
    {
      name: 'Antigravity',
      tag: 'AI Tools',
      color: '#818CF8',
      icon: `<img src="https://www.google.com/s2/favicons?domain=antigravity.google&sz=128" width="32" height="32" loading="lazy" alt="Antigravity" onerror="this.src='https://cdn.simpleicons.org/googlegemini/818CF8';">`
    },
    {
      name: 'Emergent',
      tag: 'AI Build',
      color: '#F472B6',
      icon: `<img src="https://www.google.com/s2/favicons?domain=emergent.sh&sz=128" width="32" height="32" loading="lazy" alt="Emergent">`
    },
    {
      name: 'AI Studio',
      tag: 'Google AI',
      color: '#4285F4',
      icon: `<img src="https://cdn.simpleicons.org/googlegemini/4285F4" width="32" height="32" loading="lazy" alt="AI Studio">`
    },
    {
      name: 'Lovable',
      tag: 'AI Builder',
      color: '#FF6B6B',
      icon: `<img src="https://www.google.com/s2/favicons?domain=lovable.dev&sz=128" width="32" height="32" loading="lazy" alt="Lovable">`
    },
  ]
};

// ─── Marquee fill ────────────────────────────────────────────────
const allNames = [
  ...tools.design.map(t => t.name),
  ...tools.build.map(t => t.name),
  ...tools.ai.map(t => t.name)
];
const doubled = [...allNames, ...allNames];
const marquee = document.getElementById('marquee');
if (marquee) {
  doubled.forEach(name => {
    const item = document.createElement('div');
    item.className = 'marquee-item';
    item.innerHTML = `<span class="dot"></span>${name}`;
    marquee.appendChild(item);
  });
}

// ─── Card builder ────────────────────────────────────────────────
function buildCards(containerId, list) {
  const grid = document.getElementById(containerId);
  list.forEach(tool => {
    const card = document.createElement('div');
    card.className = 'tool-card';
    card.innerHTML = `
      <div class="cat-dot" style="background:${tool.color}22;border:1.5px solid ${tool.color}55"></div>
      <div class="tool-icon" style="border:1px solid ${tool.color}33">
        ${tool.icon}
      </div>
      <div>
        <div class="tool-name">${tool.name}</div>
        <div class="tool-tag">${tool.tag}</div>
      </div>
    `;
    // override card glow per-tool
    card.style.setProperty('--card-glow', `${tool.color}08`);
    grid.appendChild(card);
  });
}

buildCards('grid-design', tools.design);
buildCards('grid-build', [...tools.build, ...tools.ai]);

// ─── Scroll-triggered reveal ─────────────────────────────────────
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.tool-card').forEach(card => observer.observe(card));

// ─── Cursor sparkle ──────────────────────────────────────────────
document.addEventListener('mousemove', e => {
  if (Math.random() > 0.92) {
    const spark = document.createElement('div');
    Object.assign(spark.style, {
      position: 'fixed',
      left: e.clientX + 'px',
      top: e.clientY + 'px',
      width: '4px',
      height: '4px',
      borderRadius: '50%',
      background: Math.random() > .5 ? '#a855f7' : '#7c3aed',
      pointerEvents: 'none',
      zIndex: 9999,
      transform: 'translate(-50%,-50%)',
      transition: 'opacity .8s, transform .8s',
      opacity: '1'
    });
    document.body.appendChild(spark);
    requestAnimationFrame(() => {
      spark.style.opacity = '0';
      spark.style.transform = `translate(${(Math.random() - .5) * 40}px, ${-30 - Math.random() * 20}px)`;
    });
    setTimeout(() => spark.remove(), 900);
  }
});
