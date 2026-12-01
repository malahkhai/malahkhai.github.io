(() => {
    'use strict';

    if (location.hostname !== 'malahkhai.github.io') return;

    const containerId = 'GTM-M6N9B7HH';
    const measurementId = 'G-FJ0CQD1242';
    const preferenceKey = 'portfolio-analytics-v1';
    const preferenceDuration = 180 * 24 * 60 * 60 * 1000;
    const panel = document.getElementById('analytics-panel');
    const settings = document.getElementById('analytics-settings');
    const decline = document.getElementById('analytics-decline');
    const allow = document.getElementById('analytics-allow');

    function readPreference() {
        try {
            const saved = JSON.parse(localStorage.getItem(preferenceKey));
            if (saved && saved.expires > Date.now()) return saved.choice;
        } catch {
            // The site still works when storage is unavailable or the value is invalid.
        }
        return null;
    }

    let preference = readPreference();
    let containerLoaded = false;

    window.dataLayer = window.dataLayer || [];
    function googleTag() {
        window.dataLayer.push(arguments);
    }
    googleTag('consent', 'default', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
    });

    function loadAnalytics() {
        googleTag('consent', 'update', { analytics_storage: 'granted' });
        if (containerLoaded) return;
        containerLoaded = true;
        window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });

        const loader = document.createElement('script');
        loader.async = true;
        loader.src = 'https://www.googletagmanager.com/gtm.js?id=' + containerId;
        document.head.append(loader);
    }

    function showPreferences(show) {
        panel.hidden = !show;
        settings.setAttribute('aria-expanded', String(show));
    }

    function savePreference(choice) {
        const restoreFocus = panel.contains(document.activeElement);
        const wasAllowed = preference === 'allowed';
        preference = choice;
        try {
            localStorage.setItem(preferenceKey, JSON.stringify({
                choice,
                expires: Date.now() + preferenceDuration
            }));
        } catch {
            // Keep the new choice for this page when storage is unavailable.
        }
        showPreferences(false);
        if (restoreFocus) settings.focus({ preventScroll: true });

        if (choice === 'allowed') {
            loadAnalytics();
        } else if (wasAllowed) {
            window['ga-disable-' + measurementId] = true;
            googleTag('consent', 'update', { analytics_storage: 'denied' });
            for (const cookie of document.cookie.split(';')) {
                const name = cookie.split('=')[0].trim();
                if (name === '_ga' || name.startsWith('_ga_')) {
                    document.cookie = name + '=; Max-Age=0; Path=/';
                    document.cookie = name + '=; Max-Age=0; Path=/; Domain=' + location.hostname;
                }
            }
        }
    }

    settings.hidden = false;
    settings.addEventListener('click', () => {
        showPreferences(panel.hidden);
        if (!panel.hidden) decline.focus();
    });
    decline.addEventListener('click', () => savePreference('declined'));
    allow.addEventListener('click', () => {
        window['ga-disable-' + measurementId] = false;
        savePreference('allowed');
    });

    if (preference === 'allowed') loadAnalytics();
    if (preference === null) showPreferences(true);

    // Enhanced Measurement covers outbound links. Track the in-page jump separately.
    document.addEventListener('click', (event) => {
        const link = event.target.closest?.('a[data-case-studies-placement]');
        if (preference !== 'allowed' || !link) return;
        googleTag('event', 'case_studies_click', {
            send_to: measurementId,
            link_placement: link.dataset.caseStudiesPlacement
        });
    });
})();
