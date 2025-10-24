<template>
  <div class="overflow-x-hidden min-h-screen bg-white text-slate-900 dark:bg-black dark:text-white">
    <Navbar />

    <!-- Contenedor pinneado para el efecto cinematográfico -->
    <main id="sections-wrapper" class="relative h-screen overflow-hidden">
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ContactSection />
    </main>

    <Footer />
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import ContactSection from './components/ContactSection.vue'
import Footer from './components/Footer.vue'

import { onMounted } from 'vue'
import { initScrollAnimations } from './scrollAnimations.js'

onMounted(() => {
  initScrollAnimations()
})
</script>
