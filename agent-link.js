(() => {
    'use strict';

    const link = document.querySelector('[data-agent-destination]');
    const destination = new URL(link.href);
    const incoming = new URLSearchParams(window.location.search);
    const project = destination.searchParams.get('project');

    // Take the project identity from the share page, even if a platform drops its query string.
    incoming.set('project', project);
    if (incoming.has('utm_campaign')) {
        incoming.set('utm_content', project);
    }

    destination.search = incoming.toString();
    link.href = destination.href;
    window.location.replace(destination.href);
})();
