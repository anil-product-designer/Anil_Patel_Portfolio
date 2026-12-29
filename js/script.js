
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav__links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('nav__links--active');

            // Optional: Animate hamburger to X
            menuToggle.classList.toggle('menu-toggle--active');
        });

        // Close menu when a link is clicked
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('nav__links--active');
                menuToggle.classList.remove('menu-toggle--active');
            });
        });
    }



    // Scroll Reveal Observer
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal--visible');
                // Once visible, no need to observe anymore
                observer.unobserve(entry.target);
            }
        });
    };

    const revealOptions = {
        threshold: 0.05,
        rootMargin: '0px 0px -20px 0px'
    };

    // Setup .reveal-text elements
    const revealTextElements = document.querySelectorAll('.reveal-text');
    revealTextElements.forEach(el => {
        function splitTextNodes(node) {
            if (node.nodeType === 3) { // Text node
                const words = node.nodeValue.split(/(\s+)/);
                const fragment = document.createDocumentFragment();
                let hasWord = false;
                words.forEach(word => {
                    if (word.trim().length > 0) {
                        hasWord = true;
                        const wordSpan = document.createElement('span');
                        wordSpan.className = 'reveal-text-word';
                        const innerSpan = document.createElement('span');
                        innerSpan.textContent = word;
                        wordSpan.appendChild(innerSpan);
                        fragment.appendChild(wordSpan);
                    } else {
                        fragment.appendChild(document.createTextNode(word));
                    }
                });
                if (hasWord) {
                    node.parentNode.replaceChild(fragment, node);
                }
            } else if (node.nodeType === 1 && node.nodeName !== 'BR' && !node.classList.contains('reveal-text-word')) {
                Array.from(node.childNodes).forEach(splitTextNodes);
            }
        }
        
        Array.from(el.childNodes).forEach(splitTextNodes);

        // Assign transition delays
        const innerSpans = el.querySelectorAll('.reveal-text-word span');
        innerSpans.forEach((span, i) => {
            span.style.transitionDelay = `${i * 0.08}s`;
        });
    });

    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);
    const revealElements = document.querySelectorAll('.reveal, .reveal-text');
    revealElements.forEach(el => revealObserver.observe(el));

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Counter Animation
    const counters = document.querySelectorAll('.counter');
    const animationDuration = 1000; // ~1s animation time in ms
    const frameDuration = 1000 / 60; // 60fps
    const totalFrames = Math.round(animationDuration / frameDuration);

    if (prefersReducedMotion) {
        counters.forEach(counter => {
            counter.innerText = counter.getAttribute('data-target') || counter.innerText;
        });
    } else {
        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = +counter.getAttribute('data-target');
                    let frame = 0;
                    counter.innerText = '0';

                    const countTo = () => {
                        frame++;
                        const progress = frame / totalFrames;
                        const currentCount = Math.round(target * (1 - Math.pow(1 - progress, 3)));

                        if (frame < totalFrames) {
                            counter.innerText = currentCount;
                            requestAnimationFrame(countTo);
                        } else {
                            counter.innerText = target;
                        }
                    };

                    countTo();
                    observer.unobserve(counter);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => counterObserver.observe(counter));
    }

    // Testimonial Carousel
    const TESTIMONIAL_DATA = [
        {
            id: 1,
            name: "Hardik Soni",
            role: "Founder & Architect",
            avatar: "https://ui-avatars.com/api/?name=Hardik+Soni&background=4c1d95&color=ddd6fe&size=200&bold=true",
            description: "Anil brings rare clarity to complex design problems. Beyond his strong UI/UX craft and user research, his structured product thinking elevated both our SaaS tools and multiple architecture websites we shipped across India."
        },
        {
            id: 2,
            name: "Sangeet Gupta",
            role: "Co-Founder & Product Manager",
            avatar: "https://ui-avatars.com/api/?name=Sangeet+Gupta&background=312e81&color=c4b5fd&size=200&bold=true",
            description: "Working with Anil as our sole Product Designer, we took four products from initial goals to launch. He absorbs business context quickly, translates ambiguous requirements into clean flows, and consistently ships thoughtful experiences."
        },
        {
            id: 3,
            name: "Jaydeep",
            role: "Frontend Developer",
            avatar: "https://ui-avatars.com/api/?name=Jaydeep&background=1e1b4b&color=a78bfa&size=200&bold=true",
            description: "Anil's design system and developer handoff made frontend execution effortless. Every component, token, and edge case was clearly documented, helping us ship four products faster without guesswork."
        },
        {
            id: 4,
            name: "Dhruvin",
            role: "Backend Developer",
            avatar: "https://ui-avatars.com/api/?name=Dhruvin&background=1e1b4b&color=a78bfa&size=200&bold=true",
            description: "Collaborating with Anil bridged the gap between product requirements and technical architecture. He translated stakeholder goals into structured workflows and stayed closely involved through testing and launch."
        }
    ];

    const track = document.getElementById('testimonialTrack');

    if (track && TESTIMONIAL_DATA.length > 0) {
        // Duplicate data to create a seamless infinite scrolling loop
        const duplicatedData = [...TESTIMONIAL_DATA, ...TESTIMONIAL_DATA];

        duplicatedData.forEach((t, index) => {
            const card = document.createElement('div');
            card.className = 'testimonial-card';
            card.innerHTML = `
                <img src="${t.avatar}" alt="${t.name}" class="testimonial__avatar" draggable="false">
                <h3 class="testimonial__name">${t.name}</h3>
                <p class="testimonial__role">${t.role}</p>
                <p class="testimonial__desc">"${t.description}"</p>
            `;
            track.appendChild(card);
        });

        // Pause animation on hover
        track.addEventListener('mouseenter', () => track.style.animationPlayState = 'paused');
        track.addEventListener('mouseleave', () => track.style.animationPlayState = 'running');
    }

    // Contact Form Submission (FormSubmit -> anil.patelit8266@gmail.com) + WhatsApp Pre-fill
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        const whatsappBtn = contactForm.querySelector('.whatsapp-btn');
        if (whatsappBtn) {
            whatsappBtn.addEventListener('click', () => {
                const name = (contactForm.querySelector('#name')?.value || '').trim();
                const email = (contactForm.querySelector('#email')?.value || '').trim();
                const company = (contactForm.querySelector('#company')?.value || '').trim();
                const message = (contactForm.querySelector('#message')?.value || '').trim();
                if (name || email || message) {
                    const parts = ['Hi Anil,'];
                    if (name) parts.push(`Name: ${name}`);
                    if (email) parts.push(`Email: ${email}`);
                    if (company) parts.push(`Company/Project: ${company}`);
                    if (message) parts.push(`Message: ${message}`);
                    whatsappBtn.href = `https://wa.me/918160333948?text=${encodeURIComponent(parts.join('\n'))}`;
                } else {
                    whatsappBtn.href = 'https://wa.me/918160333948';
                }
            });
        }

        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const statusEl = contactForm.querySelector('.form-status');
            const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';

            const name = (contactForm.querySelector('#name')?.value || '').trim();
            const email = (contactForm.querySelector('#email')?.value || '').trim();
            const company = (contactForm.querySelector('#company')?.value || '').trim() || 'Not specified';
            const message = (contactForm.querySelector('#message')?.value || '').trim();

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Sending...';
            }

            const payload = {
                name,
                email,
                company,
                message,
                _subject: `New Portfolio Inquiry from ${name || 'Visitor'}`,
                _template: 'table',
                _captcha: 'false'
            };

            const mailtoUrl = `mailto:anil.patelit8266@gmail.com?subject=${encodeURIComponent(`Portfolio Inquiry from ${name || 'Visitor'}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\nCompany/Project: ${company}\n\nMessage:\n${message}`)}`;
            const waUrl = `https://wa.me/918160333948?text=${encodeURIComponent(`Hi Anil,\nName: ${name}\nEmail: ${email}\nCompany/Project: ${company}\nMessage: ${message}`)}`;

            const showFallback = (reason) => {
                if (!statusEl) return;
                statusEl.hidden = false;
                statusEl.textContent = '';
                statusEl.className = 'form-status form-status--error';

                const heading = document.createElement('strong');
                heading.textContent = reason;
                const info = document.createElement('p');
                info.style.marginTop = '6px';
                info.textContent = `From: ${name} (${email}) — choose a direct option below to send immediately:`;

                const actions = document.createElement('div');
                actions.style.cssText = 'display:flex;flex-wrap:wrap;gap:10px;margin-top:12px;';

                const mailLink = document.createElement('a');
                mailLink.href = mailtoUrl;
                mailLink.className = 'btn';
                mailLink.textContent = 'Open in Email App';

                const waLink = document.createElement('a');
                waLink.href = waUrl;
                waLink.target = '_blank';
                waLink.rel = 'noopener noreferrer';
                waLink.className = 'btn btn--secondary';
                waLink.textContent = 'Send via WhatsApp';

                actions.appendChild(mailLink);
                actions.appendChild(waLink);
                statusEl.appendChild(heading);
                statusEl.appendChild(info);
                statusEl.appendChild(actions);
            };

            try {
                const response = await fetch('https://formsubmit.co/ajax/anil.patelit8266@gmail.com', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(payload)
                });
                const result = await response.json();

                if (statusEl) {
                    statusEl.hidden = false;
                    statusEl.textContent = '';
                    if (response.ok && (result.success === 'true' || result.success === true)) {
                        statusEl.className = 'form-status form-status--success';
                        const title = document.createElement('strong');
                        title.textContent = 'Message sent to Anil Patel!';
                        const summary = document.createElement('p');
                        summary.style.marginTop = '8px';
                        summary.textContent = `Submitted by: ${name} (${email}) | Company/Project: ${company}`;
                        const msgLine = document.createElement('p');
                        msgLine.style.marginTop = '4px';
                        msgLine.textContent = `Message: ${message}`;
                        statusEl.appendChild(title);
                        statusEl.appendChild(summary);
                        statusEl.appendChild(msgLine);
                        contactForm.reset();
                    } else {
                        showFallback(result.message || 'Form service needs activation or is unavailable.');
                    }
                }
            } catch (err) {
                showFallback('Direct form delivery was blocked by network/browser settings.');
                window.location.href = mailtoUrl;
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnHtml;
                }
            }
        });
    }

    // Copy Email to Clipboard
    const copyEmailBtn = document.querySelector('.copy-email-btn');
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', async () => {
            const email = copyEmailBtn.getAttribute('data-email') || 'anil.patelit8266@gmail.com';
            const labelEl = copyEmailBtn.querySelector('.copy-email-label');
            try {
                await navigator.clipboard.writeText(email);
                if (labelEl) {
                    labelEl.textContent = 'Copied!';
                    setTimeout(() => { labelEl.textContent = 'Copy'; }, 2000);
                }
            } catch {
                if (labelEl) {
                    labelEl.textContent = 'Failed';
                    setTimeout(() => { labelEl.textContent = 'Copy'; }, 2000);
                }
            }
        });
    }

    // Marquee Pause / Play Toggle
    document.querySelectorAll('.marquee-pause-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const selector = btn.getAttribute('data-marquee-target');
            const target = selector ? document.querySelector(selector) : null;
            if (!target) return;
            const isPaused = btn.getAttribute('aria-pressed') === 'true';
            const nextPaused = !isPaused;
            target.style.animationPlayState = nextPaused ? 'paused' : 'running';
            btn.setAttribute('aria-pressed', String(nextPaused));
            btn.textContent = nextPaused ? (btn.textContent.replace('Pause', 'Play')) : (btn.textContent.replace('Play', 'Pause'));
        });
    });
});


document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  if(navLinks.length > 0) {
    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= sectionTop - 200) {
          current = section.getAttribute('id');
        }
      });
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + current) {
          link.style.color = 'var(--text)';
        }
      });
    });
  }
});
