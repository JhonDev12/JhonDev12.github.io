<template>
  <section
    id="hero"
    ref="hero"
    class="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
  >
    <!-- Fondo: video con poster (fallback en Brave) -->
    <video
      autoplay
      loop
      muted
      playsinline
      preload="auto"
      poster="/src/assets/img/hero.jpg"
      class="absolute inset-0 w-full h-full object-cover opacity-70"
    >
      <source src="/src/assets/video/bg.mp4" type="video/mp4" />
    </video>

    <!-- Overlay oscuro -->
    <div class="absolute inset-0 bg-gradient-to-b from-black/60 to-black/80"></div>

    <!-- Texto principal -->
    <div class="relative z-10 text-center px-4">
      <h1 class="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] mb-3">
        Jhon Smith Meneses
      </h1>
      <p class="text-base md:text-xl text-white/80">
        Desarrollador web Full Stack
      </p>

      <!-- Social: GitHub, LinkedIn, Email -->
      <div class="mt-6 flex items-center justify-center gap-5">
        <!-- GitHub -->
        <a
          href="https://github.com/JhonDev12"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center justify-center p-3.5 rounded-full border border-white/20 bg-white/5 text-white hover:bg-white/10 transition-colors"
          aria-label="GitHub"
        >
          <svg viewBox="0 0 24 24" class="w-7 h-7" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" clip-rule="evenodd"
              d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.22.7-3.9-1.55-3.9-1.55-.53-1.35-1.3-1.7-1.3-1.7-1.06-.72.08-.7.08-.7 1.17.08 1.79 1.2 1.79 1.2 1.04 1.79 2.72 1.27 3.39.97.11-.76.41-1.27.75-1.56-2.57-.29-5.27-1.29-5.27-5.74 0-1.27.46-2.3 1.2-3.11-.12-.3-.52-1.54.12-3.22 0 0 .98-.31 3.22 1.19a11.2 11.2 0 0 1 5.86 0c2.24-1.5 3.22-1.19 3.22-1.19.64 1.68.24 2.92.12 3.22.75.81 1.2 1.84 1.2 3.11 0 4.46-2.71 5.44-5.3 5.73.42.36.8 1.08.8 2.19v3.24c0 .31.2.66.8.55A11.5 11.5 0 0 0 12 .5Z" />
          </svg>
        </a>

        <!-- LinkedIn -->
        <a
          href="https://www.linkedin.com/in/jhon-smith-meneses-meneses-2a0594318"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center justify-center p-3.5 rounded-full border border-white/20 bg-white/5 text-white hover:bg-white/10 transition-colors"
          aria-label="LinkedIn"
        >
          <svg viewBox="0 0 24 24" class="w-7 h-7" fill="currentColor" aria-hidden="true">
            <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM3 9h4v12H3zM14.5 9c-2.35 0-3.5 1.3-3.5 2.21V21h4v-6.3c0-.9.61-1.7 1.8-1.7 1.16 0 1.7.8 1.7 1.7V21h4v-6.95C22.5 10.5 20.7 9 18.4 9c-1.36 0-2.44.5-2.9 1.22V9h-1z"/>
          </svg>
        </a>

        <!-- Email -->
        <a
          href="mailto:jhondev12@gmail.com"
          class="inline-flex items-center justify-center p-3.5 rounded-full border border-white/20 bg-white/5 text-white hover:bg-white/10 transition-colors"
          aria-label="Correo electrónico"
        >
          <svg viewBox="0 0 24 24" class="w-7 h-7" fill="currentColor" aria-hidden="true">
            <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 3.2-8 5.3-8-5.3V6l8 5.3L20 6v1.2Z" />
          </svg>
        </a>
      </div>
    </div>
  </section>
  
</template>

<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'

const hero = ref(null)

// Animación de entrada sutil del bloque de texto
onMounted(() => {
  gsap.from(hero.value, {
    opacity: 0,
    y: 80,
    duration: 1.4,
    ease: 'power3.out',
  })
})
</script>

