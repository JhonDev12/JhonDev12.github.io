<template>
  <!-- Sección Projects: tarjetas simples con gradiente y datos -->
  <section
    id="projects"
    class="min-h-screen flex flex-col items-center justify-center px-8 bg-white text-slate-900 dark:bg-black dark:text-white px-8"
  >
    <h2 class="text-4xl md:text-5xl font-extrabold mb-8">Proyectos</h2>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
      <div class="p-5 rounded-2xl bg-white/80 dark:bg-zinc-900/60 border border-black/10 dark:border-zinc-800 hover:border-black/20 dark:hover:border-zinc-600 transition-colors">
        <h3 class="text-xl font-semibold mb-2">Landing + Animaciones GSAP</h3>
        <p class="text-slate-700 dark:text-gray-300 mb-4">Hero cinemático con ScrollTrigger y transiciones suaves.</p>
        <div class="text-xs text-slate-500 dark:text-gray-400">Vue • GSAP • Tailwind</div>
      </div>
      <div class="p-5 rounded-2xl bg-white/80 dark:bg-zinc-900/60 border border-black/10 dark:border-zinc-800 hover:border-black/20 dark:hover:border-zinc-600 transition-colors">
        <h3 class="text-xl font-semibold mb-2">Panel Admin</h3>
        <p class="text-slate-700 dark:text-gray-300 mb-4">CRUD modular con API y roles.</p>
        <div class="text-xs text-slate-500 dark:text-gray-400">Vue • Laravel • MySQL</div>
      </div>
      <div class="p-5 rounded-2xl bg-white/80 dark:bg-zinc-900/60 border border-black/10 dark:border-zinc-800 hover:border-black/20 dark:hover:border-zinc-600 transition-colors">
        <h3 class="text-xl font-semibold mb-2">Tests E2E</h3>
        <p class="text-slate-700 dark:text-gray-300 mb-4">Automatización con Selenium WebDriver.</p>
        <div class="text-xs text-slate-500 dark:text-gray-400">Selenium • CI</div>
      </div>
    </div>
  </section>
</template>

<script setup>
// Se deja preparado para mapear proyectos reales desde un array si lo deseas
</script>



