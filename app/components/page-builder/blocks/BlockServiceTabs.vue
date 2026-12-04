<template>
        <!-- What We Help You Build -->
        <section class="px-4 sm:px-6 md:px-8 lg:px-margin-desktop max-w-container-max mx-auto mb-24 sm:mb-32 lg:mb-40">

            <div class="grid lg:grid-cols-12 gap-8 lg:gap-gutter items-start">

                <!-- Service Tabs -->
                <div class="lg:col-span-4 flex flex-col gap-3 sm:gap-4 min-w-0">

                    <h2 class="font-headline-lg text-headline-lg text-primary mb-4 sm:mb-6">
                        What we help you build
                    </h2>


                    <!-- Business Applications -->
                    <button aria-selected="true"
                        class="p-4 sm:p-6 rounded-2xl text-left group transition-all service-tab bg-surface-container ring-1 ring-primary/10 w-full"
                        data-tab-index="0" type="button">

                        <div class="flex items-center gap-3 sm:gap-4">

                            <span class="material-symbols-outlined service-tab-icon text-primary shrink-0">
                                dashboard_customize
                            </span>

                            <div class="flex-1 min-w-0">

                                <h4 class="font-headline-md text-label-md service-tab-title text-primary">
                                    Business Applications
                                </h4>

                                <p class="text-secondary font-body-md text-label-sm mt-1">
                                    Operational systems shaped around your exact processes.
                                </p>

                            </div>

                            <span class="material-symbols-outlined text-primary service-tab-chevron shrink-0">
                                chevron_right
                            </span>

                        </div>

                    </button>


                    <!-- Customer & Partner Portals -->
                    <button aria-selected="false"
                        class="p-4 sm:p-6 rounded-2xl text-left group transition-all service-tab bg-surface-container-low hover:bg-surface-container w-full"
                        data-tab-index="1" type="button">

                        <div class="flex items-center gap-3 sm:gap-4">

                            <span
                                class="material-symbols-outlined service-tab-icon text-secondary group-hover:text-primary transition-colors shrink-0">
                                admin_panel_settings
                            </span>

                            <div class="flex-1 min-w-0">

                                <h4
                                    class="font-headline-md text-label-md service-tab-title text-secondary group-hover:text-primary">
                                    Customer &amp; Partner Portals
                                </h4>

                                <p class="text-secondary font-body-md text-label-sm mt-1">
                                    Secure self-service experiences for every stakeholder.
                                </p>

                            </div>

                            <span class="material-symbols-outlined text-primary opacity-0 service-tab-chevron shrink-0">
                                chevron_right
                            </span>

                        </div>

                    </button>


                    <!-- Workflow Platforms -->
                    <button aria-selected="false"
                        class="p-4 sm:p-6 rounded-2xl text-left group transition-all service-tab bg-surface-container-low hover:bg-surface-container w-full"
                        data-tab-index="2" type="button">

                        <div class="flex items-center gap-3 sm:gap-4">

                            <span
                                class="material-symbols-outlined service-tab-icon text-secondary group-hover:text-primary transition-colors shrink-0">
                                schema
                            </span>

                            <div class="flex-1 min-w-0">

                                <h4
                                    class="font-headline-md text-label-md service-tab-title text-secondary group-hover:text-primary">
                                    Workflow Platforms
                                </h4>

                                <p class="text-secondary font-body-md text-label-sm mt-1">
                                    Approvals, assignments and automation across teams.
                                </p>

                            </div>

                            <span class="material-symbols-outlined text-primary opacity-0 service-tab-chevron shrink-0">
                                chevron_right
                            </span>

                        </div>

                    </button>


                    <!-- Multi-tenant Products -->
                    <button aria-selected="false"
                        class="p-4 sm:p-6 rounded-2xl text-left group transition-all service-tab bg-surface-container-low hover:bg-surface-container w-full"
                        data-tab-index="3" type="button">

                        <div class="flex items-center gap-3 sm:gap-4">

                            <span
                                class="material-symbols-outlined service-tab-icon text-secondary group-hover:text-primary transition-colors shrink-0">
                                hub
                            </span>

                            <div class="flex-1 min-w-0">

                                <h4
                                    class="font-headline-md text-label-md service-tab-title text-secondary group-hover:text-primary">
                                    Multi-tenant Products
                                </h4>

                                <p class="text-secondary font-body-md text-label-sm mt-1">
                                    Scalable platforms serving multiple organizations or clients.
                                </p>

                            </div>

                            <span class="material-symbols-outlined text-primary opacity-0 service-tab-chevron shrink-0">
                                chevron_right
                            </span>

                        </div>

                    </button>

                </div>


                <!-- Service Panel -->
                <div aria-live="polite"
                    class="lg:col-span-8 glass-card p-6 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl min-w-0"
                    data-service-panels='[{"label": "Business Applications", "title": "Operational software built around your real processes", "description": "We turn spreadsheets, manual handoffs and fragmented tools into one dependable application designed around how your teams actually operate.", "bullets": ["Role-based workspaces and permissions", "Process-specific forms and validation", "Dashboards, reporting and audit history", "Integration with existing business systems"], "link": "Explore Business Applications Projects"}, {"label": "Customer &amp; Partner Portals", "title": "Secure self-service experiences for every stakeholder", "description": "Give customers, vendors and partners a clear place to submit requests, access information, track progress and collaborate with your team.", "bullets": ["Branded customer and partner accounts", "Requests, documents and status tracking", "Secure messaging and notifications", "Payments, support and service integrations"], "link": "Explore Customer &amp; Partner Portals Projects"}, {"label": "Workflow Platforms", "title": "Move work forward without chasing people manually", "description": "We design structured workflows that route tasks, approvals and exceptions to the right people while keeping every decision visible.", "bullets": ["Configurable approval chains", "Assignments, deadlines and escalations", "Rules-based notifications and automation", "Complete activity and decision trails"], "link": "Explore Workflow Platforms Projects"}, {"label": "Multi-tenant Products", "title": "One scalable platform for many organizations", "description": "Launch software that securely serves multiple companies, branches or client accounts while preserving separate data, settings and branding.", "bullets": ["Tenant-level access and data isolation", "Organization-specific configuration", "Subscription and usage controls", "Central administration and analytics"], "link": "Explore Multi-tenant Products Projects"}]'
                    id="service-tab-panel">

                    <div class="inline-block px-3 py-1 bg-secondary-container rounded-full text-secondary font-label-sm text-label-sm mb-5 sm:mb-6 uppercase tracking-wider"
                        data-panel-field="label">
                        Business Applications
                    </div>


                    <h3 class="font-headline-lg text-headline-lg text-primary mb-5 sm:mb-6" data-panel-field="title">
                        Software that fits the way your business actually works
                    </h3>


                    <p class="font-body-md text-body-md text-secondary mb-8 sm:mb-10" data-panel-field="description">
                        We translate complex operations into clear, maintainable software. From internal platforms to
                        customer-facing products, every system is designed for usability, security, integration and
                        long-term ownership.
                    </p>


                    <ul class="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mb-8 sm:mb-12">

                        <li class="flex items-start gap-3 min-w-0">

                            <span class="material-symbols-outlined text-primary shrink-0">
                                check_circle
                            </span>

                            <span class="font-body-md text-body-md text-on-surface" data-panel-bullet="0">
                                Role-based access and permissions
                            </span>

                        </li>


                        <li class="flex items-start gap-3 min-w-0">

                            <span class="material-symbols-outlined text-primary shrink-0">
                                check_circle
                            </span>

                            <span class="font-body-md text-body-md text-on-surface" data-panel-bullet="1">
                                Workflow and approval automation
                            </span>

                        </li>


                        <li class="flex items-start gap-3 min-w-0">

                            <span class="material-symbols-outlined text-primary shrink-0">
                                check_circle
                            </span>

                            <span class="font-body-md text-body-md text-on-surface" data-panel-bullet="2">
                                Third-party and legacy integrations
                            </span>

                        </li>


                        <li class="flex items-start gap-3 min-w-0">

                            <span class="material-symbols-outlined text-primary shrink-0">
                                check_circle
                            </span>

                            <span class="font-body-md text-body-md text-on-surface" data-panel-bullet="3">
                                Reporting, audit trails and analytics
                            </span>

                        </li>

                    </ul>


                    <a class="text-primary font-bold font-label-md text-label-md flex items-center gap-2 hover:translate-x-1 transition-transform break-words"
                        data-panel-field="link" href="#">

                        Explore Custom Software Development Projects

                        <span class="material-symbols-outlined shrink-0">
                            arrow_right_alt
                        </span>

                    </a>

                </div>

            </div>
        </section>


</template>
