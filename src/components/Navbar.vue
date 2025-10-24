<template>
  <nav
    class="fixed top-0 left-0 w-full flex justify-between items-center px-6 md:px-8 py-4 bg-white/70 dark:bg-black/40 backdrop-blur-md text-slate-900 dark:text-white z-50"
  >
    <h1 class="text-lg md:text-xl font-bold tracking-wide">
      <span class="text-primary">Jhon</span>Dev12
    </h1>
    <div class="flex items-center gap-4">
      <ul class="hidden sm:flex gap-6 text-xs md:text-sm uppercase">
        <li><a href="#hero" class="hover:text-primary">Inicio</a></li>
        <li><a href="#about" class="hover:text-primary">Sobre mí</a></li>
        <li><a href="#projects" class="hover:text-primary">Proyectos</a></li>
        <li><a href="#contact" class="hover:text-primary">Contacto</a></li>
      </ul>
      <button @click="onToggleTheme" class="inline-flex items-center justify-center w-9 h-9 rounded-full border border-black/10 dark:border-white/15 bg-white/70 dark:bg-white/5 hover:bg-white/90 dark:hover:bg-white/10 transition-colors" aria-label="Cambiar tema">
        <svg v-if="!isDark" class="w-5 h-5 text-slate-700" viewBox="0 0 24 24" fill="currentColor"><path d="M12 4a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0V5a1 1 0 0 1 1-1Zm0 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8-3a1 1 0 0 1-1 1h-2a1 1 0 1 1 0-2h2a1 1 0 0 1 1 1ZM7 12a1 1 0 0 1-1 1H4a1 1 0 1 1 0-2h2a1 1 0 0 1 1 1Zm11.657 6.657a1 1 0 0 1-1.414 0l-1.414-1.414a1 1 0 1 1 1.414-1.414l1.414 1.414a1 1 0 0 1 0 1.414ZM7.757 7.757a1 1 0 0 1-1.414 0L4.93 6.343A1 1 0 1 1 6.343 4.93l1.414 1.414a1 1 0 0 1 0 1.414Zm8.486 0a1 1 0 0 1 0-1.414l1.414-1.414A1 1 0 1 1 19.07 6.343l-1.414 1.414a1 1 0 0 1-1.414 0ZM7.757 16.243a1 1 0 0 1 0 1.414L6.343 19.07A1 1 0 0 1 4.93 17.657l1.414-1.414a1 1 0 0 1 1.414 0Z"/></svg>
        <svg v-else class="w-5 h-5 text-slate-200" viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 1 0 9.79 9.79Z"/></svg>
      </button>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { toggleTheme } from '../theme.js'

const isDark = ref(false)
onMounted(() => {
  isDark.value = document.documentElement.classList.contains('dark')
})
const onToggleTheme = () => {
  toggleTheme()
  isDark.value = !isDark.value
}
</script>

