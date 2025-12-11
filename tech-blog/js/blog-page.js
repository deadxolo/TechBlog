// ===== COPY CODE FUNCTIONALITY =====
const copyButtons = document.querySelectorAll('.copy-btn');

copyButtons.forEach(button => {
    button.addEventListener('click', async () => {
        const codeBlock = button.closest('.code-example').querySelector('code');
        const code = codeBlock.textContent;

        try {
            await navigator.clipboard.writeText(code);

            // Change button text and style
            const originalHTML = button.innerHTML;
            button.innerHTML = '<i class="fas fa-check"></i> Copied!';
            button.classList.add('copied');

            // Reset after 2 seconds
            setTimeout(() => {
                button.innerHTML = originalHTML;
                button.classList.remove('copied');
            }, 2000);
        } catch (err) {
            console.error('Failed to copy code:', err);
            button.innerHTML = '<i class="fas fa-times"></i> Error';

            setTimeout(() => {
                button.innerHTML = '<i class="far fa-copy"></i> Copy';
            }, 2000);
        }
    });
});

// ===== ACTIVE SIDEBAR LINK =====
const contentSections = document.querySelectorAll('.content-section');
const sidebarLinks = document.querySelectorAll('.sidebar-menu a');

function updateActiveSidebarLink() {
    const scrollPosition = window.scrollY + 150;

    contentSections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            sidebarLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveSidebarLink);
updateActiveSidebarLink(); // Call on page load

// ===== CODE SYNTAX HIGHLIGHTING ENHANCEMENT =====
// Add line numbers to code blocks
document.querySelectorAll('pre code').forEach((block) => {
    // Add syntax highlighting class
    if (!block.classList.contains('language-javascript') &&
        !block.classList.contains('language-html') &&
        !block.classList.contains('language-css')) {
        block.classList.add('language-javascript');
    }
});

// ===== SMOOTH SECTION TRANSITIONS =====
const contentCards = document.querySelectorAll('.content-card');

const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

contentCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    cardObserver.observe(card);
});

// ===== OPERATOR CARDS INTERACTIVE EFFECTS =====
const operatorCards = document.querySelectorAll('.operator-card');

operatorCards.forEach(card => {
    card.addEventListener('click', () => {
        // Create a ripple effect
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(99, 102, 241, 0.5);
            width: 100px;
            height: 100px;
            pointer-events: none;
            animation: ripple 0.6s ease-out;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
        `;

        card.style.position = 'relative';
        card.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: translate(-50%, -50%) scale(3);
            opacity: 0;
        }
    }

    .sidebar-menu a.active {
        background: rgba(99, 102, 241, 0.3);
        color: var(--primary-color);
        border-left: 3px solid var(--primary-color);
    }

    .info-box {
        animation: slideInLeft 0.6s ease;
    }

    @keyframes slideInLeft {
        from {
            opacity: 0;
            transform: translateX(-30px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
`;
document.head.appendChild(style);

// ===== TABLE RESPONSIVE BEHAVIOR =====
const tables = document.querySelectorAll('.comparison-table');

tables.forEach(table => {
    // Add wrapper for horizontal scroll on mobile
    const wrapper = document.createElement('div');
    wrapper.style.cssText = 'overflow-x: auto; -webkit-overflow-scrolling: touch;';
    table.parentNode.insertBefore(wrapper, table);
    wrapper.appendChild(table);
});

// ===== FEATURE LIST ANIMATION =====
const featureLists = document.querySelectorAll('.feature-list');

featureLists.forEach(list => {
    const items = list.querySelectorAll('li');

    const itemObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.5 });

    items.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        itemObserver.observe(item);
    });
});

// ===== PAGE PROGRESS INDICATOR =====
const progressBar = document.createElement('div');
progressBar.style.cssText = `
    position: fixed;
    top: 70px;
    left: 0;
    width: 0%;
    height: 3px;
    background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
    z-index: 9999;
    transition: width 0.1s ease;
`;
document.body.appendChild(progressBar);

function updateProgressBar() {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight - windowHeight;
    const scrolled = window.scrollY;
    const progress = (scrolled / documentHeight) * 100;
    progressBar.style.width = progress + '%';
}

window.addEventListener('scroll', updateProgressBar);
updateProgressBar();

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', (e) => {
    // Navigate sections with arrow keys
    if (e.key === 'ArrowDown' && e.ctrlKey) {
        e.preventDefault();
        const currentSection = getCurrentSection();
        const nextSection = getNextSection(currentSection);
        if (nextSection) {
            nextSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    } else if (e.key === 'ArrowUp' && e.ctrlKey) {
        e.preventDefault();
        const currentSection = getCurrentSection();
        const prevSection = getPrevSection(currentSection);
        if (prevSection) {
            prevSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
});

function getCurrentSection() {
    let current = null;
    const scrollPosition = window.scrollY + 200;

    contentSections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollPosition >= sectionTop) {
            current = section;
        }
    });

    return current;
}

function getNextSection(currentSection) {
    if (!currentSection) return contentSections[0];

    const sections = Array.from(contentSections);
    const currentIndex = sections.indexOf(currentSection);

    if (currentIndex < sections.length - 1) {
        return sections[currentIndex + 1];
    }

    return null;
}

function getPrevSection(currentSection) {
    if (!currentSection) return null;

    const sections = Array.from(contentSections);
    const currentIndex = sections.indexOf(currentSection);

    if (currentIndex > 0) {
        return sections[currentIndex - 1];
    }

    return null;
}

// ===== CODE BLOCK EXPAND/COLLAPSE =====
const codeExamples = document.querySelectorAll('.code-example pre');

codeExamples.forEach(pre => {
    const maxHeight = 400;

    if (pre.scrollHeight > maxHeight) {
        pre.style.maxHeight = maxHeight + 'px';
        pre.style.overflow = 'hidden';
        pre.style.position = 'relative';

        const expandBtn = document.createElement('button');
        expandBtn.textContent = 'Show More';
        expandBtn.style.cssText = `
            position: absolute;
            bottom: 10px;
            right: 10px;
            background: var(--primary-color);
            color: white;
            border: none;
            padding: 0.5rem 1rem;
            border-radius: 6px;
            cursor: pointer;
            font-size: 0.9rem;
            transition: all 0.3s ease;
            z-index: 10;
        `;

        expandBtn.addEventListener('click', () => {
            if (pre.style.maxHeight === maxHeight + 'px') {
                pre.style.maxHeight = pre.scrollHeight + 'px';
                expandBtn.textContent = 'Show Less';
            } else {
                pre.style.maxHeight = maxHeight + 'px';
                expandBtn.textContent = 'Show More';
                pre.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        });

        expandBtn.addEventListener('mouseenter', () => {
            expandBtn.style.transform = 'translateY(-2px)';
            expandBtn.style.boxShadow = '0 4px 15px rgba(99, 102, 241, 0.4)';
        });

        expandBtn.addEventListener('mouseleave', () => {
            expandBtn.style.transform = 'translateY(0)';
            expandBtn.style.boxShadow = 'none';
        });

        pre.appendChild(expandBtn);
    }
});

// ===== PRINT STYLES =====
window.addEventListener('beforeprint', () => {
    // Expand all code blocks before printing
    codeExamples.forEach(pre => {
        pre.style.maxHeight = 'none';
    });
});

// ===== QUICK TIP CARDS ANIMATION =====
const tipCards = document.querySelectorAll('.tip-card');

tipCards.forEach((card, index) => {
    card.style.animation = `fadeInUp 0.6s ease ${index * 0.1}s forwards`;
    card.style.opacity = '0';
});

const fadeInUpKeyframes = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;

if (!document.querySelector('#fadeInUpKeyframes')) {
    const styleEl = document.createElement('style');
    styleEl.id = 'fadeInUpKeyframes';
    styleEl.textContent = fadeInUpKeyframes;
    document.head.appendChild(styleEl);
}

// ===== SHARE FUNCTIONALITY =====
if (navigator.share) {
    const shareBtn = document.createElement('button');
    shareBtn.innerHTML = '<i class="fas fa-share-alt"></i>';
    shareBtn.className = 'share-btn';
    shareBtn.style.cssText = `
        position: fixed;
        bottom: 6rem;
        right: 2rem;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, var(--secondary-color), var(--accent-color));
        border: none;
        border-radius: 50%;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 4px 15px rgba(139, 92, 246, 0.4);
    `;

    document.body.appendChild(shareBtn);

    shareBtn.addEventListener('click', async () => {
        try {
            await navigator.share({
                title: document.title,
                text: 'Check out this awesome tutorial!',
                url: window.location.href
            });
        } catch (err) {
            console.log('Error sharing:', err);
        }
    });

    shareBtn.addEventListener('mouseenter', () => {
        shareBtn.style.transform = 'translateY(-5px) scale(1.1)';
        shareBtn.style.boxShadow = '0 6px 25px rgba(139, 92, 246, 0.6)';
    });

    shareBtn.addEventListener('mouseleave', () => {
        shareBtn.style.transform = 'translateY(0) scale(1)';
        shareBtn.style.boxShadow = '0 4px 15px rgba(139, 92, 246, 0.4)';
    });
}

console.log('%c📚 Blog Page Loaded Successfully!', 'color: #6366f1; font-size: 16px; font-weight: bold;');
console.log('%cTip: Use Ctrl + Arrow keys to navigate between sections', 'color: #8b5cf6; font-size: 12px;');
