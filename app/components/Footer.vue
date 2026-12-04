<template>
  <footer class="bg-[#0A0A0A] text-[#9A9A9A] py-16 md:py-32 relative z-10 mt-16 md:mt-0">
      <div class="container mx-auto px-4 sm:px-6">
          <div class="grid grid-cols-1 lg:grid-cols-[1.4fr_2fr] gap-12 lg:gap-20">
              <!-- Left -->
              <div class="flex flex-col justify-between">
                  <div>
                      <NuxtLink to="/" class="flex items-center gap-4 group mb-6 md:mb-8">
                          <img src="data:image/png;base64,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" alt="Rigg Technologies" class="w-45 h-12 object-cover transition-transform duration-300 group-hover:scale-105">
                      </NuxtLink>
                      <h3 class="text-white text-xl font-semibold">Rigg Technologies</h3>
                      <p class="text-sm text-zinc-500 mb-4 md:mb-5">Engineering digital products</p>
                      <p class="max-w-md leading-7 md:leading-8 text-sm md:text-[15px] text-zinc-400">
                          We partner with startups and enterprises to design, build, and scale software products that create lasting value.
                      </p>
                  </div>
                  <!-- Social Icons -->
                  <div class="mt-8 md:mt-12">
                      <h5 class="text-xs uppercase tracking-[0.2em] text-white mb-4 md:mb-5">Follow us</h5>
                      <div class="flex items-center gap-3 sm:gap-4">
                          <a href="https://www.linkedin.com/company/rigg-technologies/" target="_blank" rel="noopener noreferrer" class="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#18181B] hover:bg-[#222] transition flex items-center justify-center">
                              <i class="fa-brands fa-linkedin-in text-white text-sm md:text-base"></i>
                          </a>
                          <a href="https://www.facebook.com/share/1HckeMWpwq/" target="_blank" rel="noopener noreferrer" class="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#18181B] hover:bg-[#222] transition flex items-center justify-center">
                              <i class="fa-brands fa-facebook-f text-white text-sm md:text-base"></i>
                          </a>
                          <a href="https://www.instagram.com/riggtechs" target="_blank" rel="noopener noreferrer" class="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#18181B] hover:bg-[#222] transition flex items-center justify-center">
                              <i class="fa-brands fa-instagram text-white text-sm md:text-base"></i>
                          </a>
                          <a href="https://x.com/riggtechs" target="_blank" rel="noopener noreferrer" class="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#18181B] hover:bg-[#222] transition flex items-center justify-center">
                              <i class="fa-brands fa-x-twitter text-white text-sm md:text-base"></i>
                          </a>
                      </div>
                  </div>
              </div>
              <!-- Right -->
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-8 md:gap-14">
                  <!-- Services -->
                  <div>
                      <h5 class="text-xs uppercase tracking-[0.2em] text-white mb-7">Services</h5>
                      <ul class="space-y-4">
                          <li><NuxtLink to="/service-details/custom-software-development" class="hover:text-white transition">Custom Software</NuxtLink></li>
                          <li><NuxtLink to="/service-details/saas-product-development" class="hover:text-white transition">SaaS Products</NuxtLink></li>
                          <li><NuxtLink to="/service-details/web-mobile-applications" class="hover:text-white transition">Web & Mobile Apps</NuxtLink></li>
                          <li><NuxtLink to="/service-details/ai-data-automation" class="hover:text-white transition">AI & Automation</NuxtLink></li>
                          <li><NuxtLink to="/service-details/erp-business-automation" class="hover:text-white transition">ERP & Business Automation</NuxtLink></li>
                          <li><NuxtLink to="/service-details/system-integration" class="hover:text-white transition">System Integration</NuxtLink></li>
                      </ul>
                  </div>
                  <!-- Company -->
                  <div>
                      <h5 class="text-xs uppercase tracking-[0.2em] text-white mb-7">Company</h5>
                      <ul class="space-y-4">
                          <li><NuxtLink to="/about" class="hover:text-white transition">About</NuxtLink></li>
                          <li><NuxtLink to="/case-studies" class="hover:text-white transition">Case Studies</NuxtLink></li>
                          <li><NuxtLink to="/contents" class="hover:text-white transition">Feed</NuxtLink></li>
                          <li><NuxtLink to="/career" class="hover:text-white transition">Careers</NuxtLink></li>
                          <li><NuxtLink to="/testimonials" class="hover:text-white transition">Testimonials</NuxtLink></li>
                          <li><NuxtLink to="/techstack" class="hover:text-white transition">Tech Stack</NuxtLink></li>
                      </ul>
                  </div>
                  <!-- Contact -->
                  <div>
                      <h5 class="text-xs uppercase tracking-[0.2em] text-white mb-7">Contact</h5>
                      <div class="space-y-5">
                          <p>hello@riggtechs.com</p>
                          <p>Dhaka & Rajshahi<br>Bangladesh</p>
                          <a href="https://wa.me/8801745863454" target="_blank" class="inline-flex items-center gap-2 text-white font-medium">Book a call <span>↗</span></a>
                      </div>
                  </div>
              </div>
          </div>
          <!-- Bottom -->
          <div class="mt-14 md:mt-24 pt-6 md:pt-8 border-t border-white/10">
              <div class="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6 text-center md:text-left">
                  <p class="text-xs md:text-sm text-zinc-500">© 2026 Rigg Technologies. All rights reserved.</p>
                  <div class="flex items-center gap-6 md:gap-8">
                      <NuxtLink to="/privacy" class="text-xs md:text-sm hover:text-white transition">Privacy Policy</NuxtLink>
                      <NuxtLink to="/terms" class="text-xs md:text-sm hover:text-white transition">Terms & Conditions</NuxtLink>
                  </div>
              </div>
          </div>
      </div>
  </footer>
</template>
