(() => {
    'use strict';

    const french = window.portfolioFrench;
    const switcher = document.querySelector('[data-language-switch]');
    if (!switcher || !french) return;

    const preferenceKey = 'portfolio-language';
    const copy = [];
    let language = 'en';

    function translate(text) {
        const key = text.replace(/\s+/g, ' ').trim();
        if (language === 'en' || !Object.hasOwn(french, key)) return text;

        const leading = text.match(/^\s*/)[0];
        const trailing = text.match(/\s*$/)[0];
        return leading + french[key] + trailing;
    }

    function remember(original, apply) {
        if (Object.hasOwn(french, original.replace(/\s+/g, ' ').trim())) {
            copy.push({ original, apply });
        }
    }

    const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
        const node = walker.currentNode;
        if (!node.parentElement.closest('script, style')) {
            remember(node.data, (text) => { node.data = text; });
        }
    }

    for (const element of document.querySelectorAll('[aria-label], [title], [alt], meta[content]')) {
        for (const attribute of ['aria-label', 'title', 'alt', 'content']) {
            const original = element.getAttribute(attribute);
            if (original) {
                remember(original, (text) => element.setAttribute(attribute, text));
            }
        }
    }

    window.portfolioTranslate = translate;
    const buttons = [...switcher.querySelectorAll('button[data-language]')];

    function setLanguage(next) {
        language = next;
        document.documentElement.lang = next;
        for (const { original, apply } of copy) apply(translate(original));
        for (const button of buttons) {
            button.setAttribute('aria-pressed', String(button.dataset.language === next));
        }
    }

    let saved;
    try {
        saved = localStorage.getItem(preferenceKey);
    } catch {
        // Use the browser language when preferences cannot be stored.
    }
    const browserLanguage = navigator.languages?.[0] || navigator.language || 'en';
    const defaultLanguage = /^fr(?:-|$)/i.test(browserLanguage) ? 'fr' : 'en';
    setLanguage(saved === 'en' || saved === 'fr' ? saved : defaultLanguage);

    for (const button of buttons) {
        button.addEventListener('click', () => {
            const selected = button.dataset.language;
            setLanguage(selected);
            try {
                localStorage.setItem(preferenceKey, selected);
            } catch {
                // A manual selection still works on this page.
            }
        });
    }
    switcher.hidden = false;
})();
