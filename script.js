(function () {
            "use strict";

            // Older share links can arrive without their fragment.
            if (!window.location.hash) {
                const params = new URLSearchParams(window.location.search);
                const project = params.get("project") || params.get("utm_content");
                const campaign = params.get("utm_campaign");
                const agentCampaign = campaign === "ai_agents_portfolio" || campaign === "featured_projects";
                const targetId = project === "maxim" || project === "flavie" ? project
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

            // 3. Strategic Initiatives Segmented Filtering
            var filterBtns = document.querySelectorAll(".filter-btn");
            var initiativeCards = document.querySelectorAll(".initiative-card");

            for (var k = 0; k < filterBtns.length; k++) {
                filterBtns[k].addEventListener("click", function () {
                    var selected = this.getAttribute("data-filter");

                    for (var m = 0; m < filterBtns.length; m++) {
                        filterBtns[m].classList.remove("bg-white", "text-[#0F172A]", "shadow-xs");
                        filterBtns[m].classList.add("text-slate-600");
                    }
                    this.classList.remove("text-slate-600");
                    this.classList.add("bg-white", "text-[#0F172A]", "shadow-xs");

                    for (var n = 0; n < initiativeCards.length; n++) {
                        var card = initiativeCards[n];
                        var category = card.getAttribute("data-category");
                        if (selected === "all" || category === selected) {
                            card.classList.remove("hidden");
                        } else {
                            card.classList.add("hidden");
                        }
                    }
                });
            }

            // 4. Executive Brief Modal Data & Controls
            var briefsData = {
                la28: {
                    category: "Enterprise ML Forecasting • Olympic Hospitality",
                    title: "LA28 Predictive Revenue Engine",
                    mandate: "Executive leadership required forward-looking multi-year revenue and inventory demand curves for the Los Angeles 2028 Olympic Games hospitality cycle, moving beyond backward-looking historical sales reporting.",
                    architecture: "Architected an integrated predictive forecasting framework combining Google Vertex AI, Snowflake Cortex AI, and Arima Plus time-series models fed by unified GA4 behavioral telemetry and Salesforce CRM pipeline velocity.",
                    impact: "Equipped senior commercial leadership with scenario-tested revenue projections to optimize pricing tiers, inventory allocation, and international market media pacing."
                },
                utmgovern: {
                    category: "MarTech Governance SaaS • Data Integrity",
                    title: "UTM Govern",
                    mandate: "Multi-agency global campaigns frequently suffer from fragmented UTM naming conventions, creating unattributed traffic buckets and eroding executive trust in BI attribution dashboards.",
                    architecture: "Designed a centralized taxonomy validation and automated campaign-link governance system enforcing strict schema rules across paid media, CRM, and partner acquisition channels.",
                    impact: "Eliminated attribution leakage across GA4 and Snowflake reporting pipelines, ensuring boardroom-ready channel ROI accuracy."
                },
                replypass: {
                    category: "AI Workflow Automation • B2B SaaS",
                    title: "ReplyPass",
                    mandate: "High-velocity commercial and operational teams face bottlenecks responding to repetitive stakeholder and customer inquiries without sacrificing accuracy or brand voice.",
                    architecture: "Engineered an LLM-orchestrated response engine with structured context retrieval, tone guardrails, and rapid human-in-the-loop approval workflows.",
                    impact: "Compressed response turnaround times while maintaining consistent communication quality across customer-facing operations."
                },
                moveatlas: {
                    category: "Global Mobility Intelligence • Decision Engine",
                    title: "MoveAtlas",
                    mandate: "International executives and skilled professionals relocating across jurisdictions must evaluate fragmented visa rules, tax implications, and cost-of-living trade-offs.",
                    architecture: "Built a structured multi-criteria comparison and pathway modeling platform synthesizing regulatory parameters and economic benchmarks into personalized relocation roadmaps.",
                    impact: "Transformed complex cross-border relocation research into clear, actionable step-by-step decision intelligence."
                },
                sayylo: {
                    category: "Consumer Mobile • Apple App Store",
                    title: "Sayylo",
                    mandate: "Deliver an intuitive, production-grade mobile communication product from initial concept through Apple App Store compliance and release.",
                    architecture: "Led end-to-end product architecture, mobile UX specification, event telemetry instrumentation, and App Store deployment pipeline.",
                    impact: "Successfully shipped to the Apple App Store with full funnel analytics tracking user onboarding and engagement cohorts."
                },
                renewedfaith: {
                    category: "Digital Content Platform • Cohort Retention",
                    title: "Renewed Faith",
                    mandate: "Create a calm, high-retention daily reflection platform tailored to individual user milestones without intrusive advertising friction.",
                    architecture: "Developed an AI-assisted personalized content delivery application instrumented with cohort retention tracking and responsive mobile-first architecture.",
                    impact: "Sustained high repeat daily engagement through structured personalization and streamlined user experience."
                }
            };

            var briefModal = document.getElementById("brief-modal");
            var closeModalBtn = document.getElementById("close-modal-btn");
            var closeModalFooterBtn = document.getElementById("close-modal-footer-btn");

            var previousFocus;
            window.openBrief = function (key) {
                var item = briefsData[key];
                if (!item || !briefModal) return;

                const translate = window.portfolioTranslate || (text => text);
                document.getElementById("modal-category").textContent = translate(item.category);
                document.getElementById("modal-title").textContent = translate(item.title);
                document.getElementById("modal-mandate").textContent = translate(item.mandate);
                document.getElementById("modal-architecture").textContent = translate(item.architecture);
                document.getElementById("modal-impact").textContent = translate(item.impact);

                previousFocus = document.activeElement;
                briefModal.classList.remove("hidden");
                briefModal.classList.add("flex");
                document.body.style.overflow = "hidden";
                closeModalBtn.focus();
            };

            function closeBrief() {
                if (!briefModal) return;
                briefModal.classList.add("hidden");
                briefModal.classList.remove("flex");
                document.body.style.overflow = "";
                if (previousFocus) previousFocus.focus();
            }

            if (closeModalBtn) {
                closeModalBtn.addEventListener("click", closeBrief);
            }
            if (closeModalFooterBtn) {
                closeModalFooterBtn.addEventListener("click", closeBrief);
            }
            if (briefModal) {
                briefModal.addEventListener("click", function (e) {
                    if (e.target === briefModal) {
                        closeBrief();
                    }
                });
            }

            document.addEventListener("keydown", function (e) {
                if (e.key === 'Tab' && !briefModal.classList.contains('hidden')) {
                    var focusable = briefModal.querySelectorAll('button, a[href]');
                    var first = focusable[0], last = focusable[focusable.length - 1];
                    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
                    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
                }
                if (e.key === "Escape") {
                    closeBrief();
                }
            });

        })();
