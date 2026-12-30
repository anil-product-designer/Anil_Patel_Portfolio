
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

    // Header Active Section Scroll-Spy (index.html)
    const sectionNavLinks = Array.from(document.querySelectorAll('.nav__links .nav__link[href^="#"]'));
    const observedSections = sectionNavLinks
        .map(link => {
            const targetId = link.getAttribute('href').slice(1);
            const section = targetId ? document.getElementById(targetId) : null;
            return section ? { link, section } : null;
        })
        .filter(Boolean);

    if (observedSections.length > 0) {
        const setActiveNavLink = (activeLink) => {
            sectionNavLinks.forEach(l => l.classList.remove('nav__link--active'));
            if (activeLink) activeLink.classList.add('nav__link--active');
        };

        const updateActiveNavOnScroll = () => {
            const scrollMarker = window.scrollY + Math.min(window.innerHeight * 0.35, 240);
            let current = observedSections[0];
            for (const item of observedSections) {
                if (item.section.offsetTop <= scrollMarker) {
                    current = item;
                }
            }
            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
                current = observedSections[observedSections.length - 1];
            }
            setActiveNavLink(current.link);
        };

        sectionNavLinks.forEach(link => {
            link.addEventListener('click', () => setActiveNavLink(link));
        });

        let navSpyTicking = false;
        window.addEventListener('scroll', () => {
            if (!navSpyTicking) {
                requestAnimationFrame(() => {
                    updateActiveNavOnScroll();
                    navSpyTicking = false;
                });
                navSpyTicking = true;
            }
        }, { passive: true });
        updateActiveNavOnScroll();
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

    // Editorial Testimonials Carousel (No Autoplay)
    const TESTIMONIAL_DATA = [
        {
            id: 1,
            name: "Sangeet Gupta",
            role: "Co-Founder & Product Manager",
            headline: "Turning ambiguity into clear product experiences.",
            avatar: "https://ui-avatars.com/api/?name=Sangeet+Gupta&background=312e81&color=c4b5fd&size=200&bold=true",
            description: "Working with Anil as our sole Product Designer, we took four products from initial goals to launch. He absorbs business context quickly, translates ambiguous requirements into clean flows, and consistently ships thoughtful experiences."
        },
        {
            id: 2,
            name: "Jaydeep",
            role: "Frontend Developer",
            headline: "Design decisions developers could build on.",
            avatar: "https://ui-avatars.com/api/?name=Jaydeep&background=1e1b4b&color=a78bfa&size=200&bold=true",
            description: "Anil's design system and developer handoff made frontend execution effortless. Every component, token, and edge case was clearly documented, helping us ship four products faster without guesswork."
        },
        {
            id: 3,
            name: "Dhruvin",
            role: "Backend Developer",
            headline: "Connecting product thinking with technical execution.",
            avatar: "https://ui-avatars.com/api/?name=Dhruvin&background=1e1b4b&color=a78bfa&size=200&bold=true",
            description: "Collaborating with Anil bridged the gap between product requirements and technical architecture. He translated stakeholder goals into structured workflows and stayed closely involved through testing and launch."
        },
        {
            id: 4,
            name: "Hardik Soni",
            role: "Founder & Architect",
            headline: "Structured product thinking across SaaS and web.",
            avatar: "https://ui-avatars.com/api/?name=Hardik+Soni&background=4c1d95&color=ddd6fe&size=200&bold=true",
            description: "Anil brings rare clarity to complex design problems. Beyond his strong UI/UX craft and user research, his structured product thinking elevated both our SaaS tools and multiple architecture websites we shipped across India."
        }
    ];

    const carousel = document.getElementById('testimonialCarousel');
    const track = document.getElementById('testimonialTrack');
    const prevBtn = document.getElementById('testimonialPrev');
    const nextBtn = document.getElementById('testimonialNext');
    const dotsContainer = document.getElementById('testimonialDots');

    if (carousel && track && TESTIMONIAL_DATA.length > 0) {
        const buildCard = (t, index, isClone = false) => {
            const card = document.createElement('article');
            card.className = 'testimonial-card';
            card.setAttribute('data-index', String(index));
            if (isClone) card.setAttribute('aria-hidden', 'true');
            card.innerHTML = `
                <span class="testimonial__quote-mark" aria-hidden="true">
                    <svg width="38" height="28" viewBox="0 0 24 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M9.6 0H1.6C0.72 0 0 0.72 0 1.6V9.6C0 10.48 0.72 11.2 1.6 11.2H6.4L3.2 17.6H7.2L10.4 11.2V1.6C10.4 0.72 9.68 0 9.6 0ZM22.4 0H14.4C13.52 0 12.8 0.72 12.8 1.6V9.6C12.8 10.48 13.52 11.2 14.4 11.2H19.2L16 17.6H20L23.2 11.2V1.6C23.2 0.72 22.48 0 22.4 0Z"/></svg>
                </span>
                <span class="testimonial__accent-line" aria-hidden="true"></span>
                <h3 class="testimonial__headline">${t.headline}</h3>
                <p class="testimonial__desc">"${t.description}"</p>
                <div class="testimonial__author">
                    <img src="${t.avatar}" alt="${isClone ? '' : t.name}" class="testimonial__avatar" loading="lazy" draggable="false">
                    <div class="testimonial__author-meta">
                        <span class="testimonial__name">${t.name}</span>
                        <span class="testimonial__role">${t.role}</span>
                    </div>
                </div>
            `;
            return card;
        };

        TESTIMONIAL_DATA.forEach((t, index) => {
            track.appendChild(buildCard(t, index, false));

            if (dotsContainer) {
                const dot = document.createElement('button');
                dot.type = 'button';
                dot.className = index === 0 ? 'testimonials__dot is-active' : 'testimonials__dot';
                dot.setAttribute('aria-label', `Go to testimonial ${index + 1} (${t.name})`);
                dot.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
                dot.addEventListener('click', () => scrollToCard(index));
                dotsContainer.appendChild(dot);
            }
        });

        if (!prefersReducedMotion) {
            TESTIMONIAL_DATA.forEach((t, index) => {
                track.appendChild(buildCard(t, index, true));
            });
        }

        const syncCarouselWidth = () => {
            if (carousel.clientWidth > 0) {
                carousel.style.setProperty('--carousel-w', `${carousel.clientWidth}px`);
            }
        };

        const getStepWidth = () => {
            const firstCard = track.querySelector('.testimonial-card');
            if (!firstCard) return 400;
            const style = window.getComputedStyle(track);
            const gap = parseFloat(style.columnGap || style.gap || '24') || 24;
            return firstCard.getBoundingClientRect().width + gap;
        };

        const getLoopWidth = () => getStepWidth() * TESTIMONIAL_DATA.length;

        let isPaused = false;
        let pauseTimer = null;
        let scrollAccum = 0;

        const pauseTemporarily = (ms = 2600) => {
            isPaused = true;
            if (pauseTimer) clearTimeout(pauseTimer);
            pauseTimer = setTimeout(() => {
                isPaused = false;
            }, ms);
        };

        const updatePagination = () => {
            const step = getStepWidth();
            const rawIdx = Math.round(carousel.scrollLeft / step);
            const activeIdx = ((rawIdx % TESTIMONIAL_DATA.length) + TESTIMONIAL_DATA.length) % TESTIMONIAL_DATA.length;
            if (dotsContainer) {
                dotsContainer.querySelectorAll('.testimonials__dot').forEach((d, i) => {
                    const active = i === activeIdx;
                    d.classList.toggle('is-active', active);
                    d.setAttribute('aria-selected', active ? 'true' : 'false');
                });
            }
            if (prefersReducedMotion) {
                if (prevBtn) prevBtn.disabled = carousel.scrollLeft <= 4;
                if (nextBtn) nextBtn.disabled = carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - 4;
            }
        };

        const scrollToCard = (index) => {
            pauseTemporarily();
            const step = getStepWidth();
            carousel.scrollTo({
                left: index * step,
                behavior: prefersReducedMotion ? 'auto' : 'smooth'
            });
        };

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                pauseTemporarily();
                const step = getStepWidth();
                if (!prefersReducedMotion && carousel.scrollLeft <= 4) {
                    carousel.scrollLeft = getLoopWidth();
                }
                carousel.scrollBy({
                    left: -step,
                    behavior: prefersReducedMotion ? 'auto' : 'smooth'
                });
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                pauseTemporarily();
                const step = getStepWidth();
                const loopW = getLoopWidth();
                if (!prefersReducedMotion && carousel.scrollLeft >= loopW - 4) {
                    carousel.scrollLeft = carousel.scrollLeft - loopW;
                }
                carousel.scrollBy({
                    left: step,
                    behavior: prefersReducedMotion ? 'auto' : 'smooth'
                });
            });
        }

        carousel.addEventListener('mouseenter', () => { isPaused = true; });
        carousel.addEventListener('mouseleave', () => { isPaused = false; });
        carousel.addEventListener('focusin', () => { isPaused = true; });
        carousel.addEventListener('focusout', () => { isPaused = false; });
        carousel.addEventListener('touchstart', () => pauseTemporarily(3500), { passive: true });

        carousel.addEventListener('scroll', updatePagination, { passive: true });
        window.addEventListener('resize', () => {
            syncCarouselWidth();
            updatePagination();
        }, { passive: true });

        syncCarouselWidth();
        updatePagination();

        if (!prefersReducedMotion) {
            const stepMarquee = () => {
                if (!isPaused) {
                    scrollAccum += 0.45;
                    if (scrollAccum >= 1) {
                        const px = Math.floor(scrollAccum);
                        scrollAccum -= px;
                        const loopW = getLoopWidth();
                        if (loopW > 0 && carousel.scrollLeft + px >= loopW) {
                            carousel.scrollLeft = (carousel.scrollLeft + px) - loopW;
                        } else {
                            carousel.scrollLeft += px;
                        }
                    }
                }
                requestAnimationFrame(stepMarquee);
            };
            requestAnimationFrame(stepMarquee);
        }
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

        const resultScreen = document.getElementById('formResultScreen');
        const resultIcon = document.getElementById('formResultIcon');
        const resultEyebrow = document.getElementById('formResultEyebrow');
        const resultTitle = document.getElementById('formResultTitle');
        const resultCopy = document.getElementById('formResultCopy');
        const resultMeta = document.getElementById('formResultMeta');
        const resultWaBtn = document.getElementById('resultWhatsappBtn');
        const resultMailtoLink = document.getElementById('resultMailtoLink');
        const resultCloseBtn = document.getElementById('resultCloseBtn');

        const closeResultScreen = () => {
            if (!resultScreen) return;
            resultScreen.classList.remove('is-open');
            setTimeout(() => { resultScreen.hidden = true; }, prefersReducedMotion ? 0 : 200);
        };

        if (resultCloseBtn) {
            resultCloseBtn.addEventListener('click', closeResultScreen);
        }
        if (resultScreen) {
            resultScreen.addEventListener('click', (e) => {
                if (e.target === resultScreen) closeResultScreen();
            });
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && !resultScreen.hidden) closeResultScreen();
            });
        }

        const openResultScreen = ({ success, name, email, company, message, mailtoUrl, waUrl }) => {
            if (!resultScreen) return;
            resultScreen.classList.toggle('is-error', !success);
            resultScreen.classList.toggle('is-success', success);

            if (resultIcon) {
                resultIcon.innerHTML = success
                    ? '<svg class="icon-lg" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>'
                    : '<svg class="icon-lg" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>';
            }
            if (resultEyebrow) {
                resultEyebrow.textContent = success ? 'Message received' : 'Delivery interrupted';
            }
            if (resultTitle) {
                resultTitle.textContent = success ? 'Thanks for reaching out.' : 'Couldn\'t send via the form.';
            }
            if (resultCopy) {
                resultCopy.textContent = success
                    ? 'I\'ve received your note and will get back to you shortly. Need a faster reply? Start a direct chat below.'
                    : 'Your browser or network blocked the form service, but your message is ready to send directly. Chat on WhatsApp or open your email app and I\'ll reply shortly.';
            }
            if (resultMeta) {
                resultMeta.hidden = false;
                resultMeta.textContent = `From: ${name} (${email}) | ${company}`;
            }
            if (resultWaBtn) {
                resultWaBtn.href = waUrl;
            }
            if (resultMailtoLink) {
                resultMailtoLink.hidden = success;
                resultMailtoLink.href = mailtoUrl;
            }
            if (resultCloseBtn) {
                resultCloseBtn.textContent = success ? 'Close' : 'Edit message';
            }

            resultScreen.hidden = false;
            requestAnimationFrame(() => {
                resultScreen.classList.add('is-open');
                if (resultTitle) resultTitle.focus();
            });
        };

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

                if (response.ok && (result.success === 'true' || result.success === true)) {
                    if (statusEl) statusEl.hidden = true;
                    openResultScreen({ success: true, name, email, company, message, mailtoUrl, waUrl });
                    contactForm.reset();
                } else {
                    openResultScreen({ success: false, name, email, company, message, mailtoUrl, waUrl });
                }
            } catch (err) {
                openResultScreen({ success: false, name, email, company, message, mailtoUrl, waUrl });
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
