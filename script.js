(function () {
            "use strict";

            // Older share links can arrive without their fragment.
            if (!window.location.hash) {
                const params = new URLSearchParams(window.location.search);
                const project = params.get("project") || params.get("utm_content");
                const campaign = params.get("utm_campaign");
                const agentCampaign = campaign === "ai_agents_portfolio" || campaign === "featured_projects";
                const knownProjects = ["maxim", "flavie", "copilot", "executive-copilot"];
                const targetId = knownProjects.includes(project) ? project
                    : agentCampaign ? "case-studies" : null;
                if (targetId) {
                    document.getElementById(targetId)?.scrollIntoView({
                        behavior: "instant",
                        block: "start"
                    });
                }
            }

            // Dynamic copyright year
            var yearEl = document.getElementById("current-year");
            if (yearEl) {
                yearEl.textContent = String(new Date().getFullYear());
            }

            // 1. Hardware-Accelerated RequestAnimationFrame Parallax Engine
            var parallaxLayers = document.querySelectorAll(".parallax-layer");
            var ticking = false;

            function updateParallax() {
                var scrollY = window.pageYOffset || 0;
                var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                for (var i = 0; i < parallaxLayers.length; i++) {
                    var layer = parallaxLayers[i];
                    var speed = parseFloat(layer.getAttribute('data-speed') || '0');
                    var parent = layer.closest('section, footer');
                    var origin = parent ? parent.offsetTop : 0;
                    var offset = Math.max(-65, Math.min(65, (scrollY - origin) * speed));
                    layer.style.transform = reduceMotion || window.innerWidth < 768 ? '' : 'translate3d(0, ' + offset.toFixed(2) + 'px, 0)';
                }
                ticking = false;
            }

            window.addEventListener("scroll", function () {
                if (!ticking) {
                    window.requestAnimationFrame(updateParallax);
                    ticking = true;
                }
            }, { passive: true });

            window.addEventListener("load", updateParallax);
            window.addEventListener("resize", updateParallax);

            // 2. Mobile Navigation Drawer Toggle
            var mobileBtn = document.getElementById("mobile-menu-btn");
            var mobileMenu = document.getElementById("mobile-menu");
            var mobileLinks = document.querySelectorAll(".mobile-link");

            if (mobileBtn && mobileMenu) {
                mobileBtn.addEventListener("click", function () {
                    mobileMenu.classList.toggle("hidden");
                    mobileBtn.setAttribute("aria-expanded", String(!mobileMenu.classList.contains("hidden")));
                });
            }

            for (var j = 0; j < mobileLinks.length; j++) {
                mobileLinks[j].addEventListener("click", function () {
                    if (mobileMenu) {
                        mobileMenu.classList.add("hidden");
                        mobileBtn.setAttribute("aria-expanded", "false");
                    }
                });
            }

        })();
