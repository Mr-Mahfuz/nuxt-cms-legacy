<template>
        <!-- Contact Section -->
        <section class="max-w-7xl mx-auto px-6 relative z-20">

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">

                <!-- Left Content -->
                <div class="lg:col-span-4 space-y-8">

                    <div>
                        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-500 mb-4">
                            Contact
                        </p>

                        <h2 class="text-4xl font-bold text-slate-900 leading-tight mb-6">
                            We'd love to hear from you.
                        </h2>

                        <p class="text-slate-500 leading-8">
                            Share your idea, challenge, or vision.
                            We usually respond within 24 hours.
                        </p>
                    </div>

                    <div class="space-y-5">
                        <!-- Email -->
                        <div
                            class="bg-white rounded-2xl border border-gray-100/80 p-6 shadow-sm flex items-start gap-4">
                            <div
                                class="p-3 bg-purple-50 text-purple-600 rounded-xl shrink-0 flex items-center justify-center">
                                <span class="material-symbols-outlined text-xl">mail</span>
                            </div>
                            <div>
                                <p class="text-xs text-gray-400 mb-1">Email</p>
                                <p class="font-semibold text-slate-900 text-sm">hello@riggtechs.com</p>
                            </div>
                        </div>

                        <!-- Phone -->
                        <div
                            class="bg-white rounded-2xl border border-gray-100/80 p-6 shadow-sm flex items-start gap-4">
                            <div
                                class="p-3 bg-emerald-50 text-emerald-600 rounded-xl shrink-0 flex items-center justify-center">
                                <span class="material-symbols-outlined text-xl">call</span>
                            </div>
                            <div>
                                <p class="text-xs text-gray-400 mb-1">Phone</p>
                                <p class="font-semibold text-slate-900 text-sm">+880 1745-863454</p>
                            </div>
                        </div>

                        <!-- Office Hours -->
                        <div
                            class="bg-white rounded-2xl border border-gray-100/80 p-6 shadow-sm flex items-start gap-4">
                            <div
                                class="p-3 bg-amber-50 text-amber-600 rounded-xl shrink-0 flex items-center justify-center">
                                <span class="material-symbols-outlined text-xl">schedule</span>
                            </div>
                            <div>
                                <p class="text-xs text-gray-400 mb-1">Office Hours</p>
                                <p class="font-semibold text-slate-900 text-sm">
                                    Saturday — Thursday<br>
                                    10:00 AM — 8:00 PM
                                </p>
                            </div>
                        </div>

                        <!-- Privacy / Security -->
                        <div
                            class="bg-white rounded-2xl border border-gray-100/80 p-6 shadow-sm flex items-start gap-4">
                            <div
                                class="p-3 bg-blue-50 text-blue-600 rounded-xl shrink-0 flex items-center justify-center">
                                <span class="material-symbols-outlined text-xl">verified_user</span>
                            </div>
                            <div>
                                <p class="text-xs text-gray-400 mb-1">Your ideas are safe</p>
                                <p class="font-semibold text-slate-900 text-sm">
                                    We respect your privacy.<br>
                                    No spam, ever.
                                </p>
                            </div>
                        </div>
                    </div>

                </div>

                <!-- Form -->
                <div class="lg:col-span-8">

                    <div
                        class="bg-white border border-gray-100 rounded-[28px] p-8 md:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.03)]">

                        <form id="contactForm" class="space-y-8">

                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

                                <div>
                                    <label class="block text-xs font-semibold text-slate-700 mb-3">
                                        First Name
                                    </label>
                                    <input type="text" placeholder="John" id="firstName"
                                        class="w-full rounded-xl border border-gray-100 bg-slate-50/50 px-5 py-4 text-sm focus:bg-white focus:ring-2 focus:ring-black/10 focus:border-black transition">
                                </div>

                                <div>
                                    <label class="block text-xs font-semibold text-slate-700 mb-3">
                                        Last Name
                                    </label>
                                    <input type="text" placeholder="Doe" id="lastName"
                                        class="w-full rounded-xl border border-gray-100 bg-slate-50/50 px-5 py-4 text-sm focus:bg-white focus:ring-2 focus:ring-black/10 focus:border-black transition">
                                </div>

                            </div>

                            <div>
                                <label class="block text-xs font-semibold text-slate-700 mb-3">
                                    Email Address
                                </label>
                                <input type="email" placeholder="john@company.com" id="email"
                                    class="w-full rounded-xl border border-gray-100 bg-slate-50/50 px-5 py-4 text-sm focus:bg-white focus:ring-2 focus:ring-black/10 focus:border-black transition">
                            </div>

                            <div>
                                <label class="block text-xs font-semibold text-slate-700 mb-3">
                                    Company
                                </label>
                                <input type="text" placeholder="Your company" id="company"
                                    class="w-full rounded-xl border border-gray-100 bg-slate-50/50 px-5 py-4 text-sm focus:bg-white focus:ring-2 focus:ring-black/10 focus:border-black transition">
                            </div>

                            <div>
                                <label class="block text-xs font-semibold text-slate-700 mb-3">
                                    Tell us about your project
                                </label>
                                <textarea rows="6" placeholder="Describe your idea..." id="message"
                                    class="w-full rounded-xl border border-gray-100 bg-slate-50/50 px-5 py-4 text-sm resize-none focus:bg-white focus:ring-2 focus:ring-black/10 focus:border-black transition"></textarea>
                            </div>

                            <!-- Button & Privacy Note Wrapper -->
                            <div class="flex flex-col sm:flex-row items-start sm:items-center gap-5">

                                <button type="submit"
                                    class="w-full sm:w-auto px-10 py-4 bg-black text-white rounded-full font-semibold text-sm hover:scale-[1.02] transition shrink-0 shadow-md">
                                    Send inquiry
                                </button>

                                <p class="flex items-center gap-1.5 text-xs text-indigo-900/60 font-medium">
                                    <span class="material-symbols-outlined text-base text-indigo-500">lock</span>
                                    <span>We'll never share your information.</span>
                                </p>

                            </div>

                        </form>

                    </div>

                </div>

            </div>

        </section>
</template>
