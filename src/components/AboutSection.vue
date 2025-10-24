<template>
  <section
    id="about"
    class="min-h-screen flex flex-col items-center justify-center px-8 text-center"
  >
    <h2 class="text-4xl md:text-5xl font-extrabold mb-4 text-slate-900 dark:text-white">Sobre mí</h2>
    <p class="max-w-2xl text-slate-700 dark:text-slate-300 mb-10">
      Soy un desarrollador apasionado por crear experiencias visuales y fluidas.
      Me enfoco en arquitectura limpia, rendimiento y diseño moderno.
    </p>

    <!-- Grid de tecnologías (iconos grandes con colores de marca) -->
    <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 w-full max-w-4xl">
      <TechIcon color="text-emerald-500" label="Vue">
        <svg viewBox="0 0 24 24" class="w-8 h-8" fill="currentColor" aria-hidden="true">
          <path d="M12 3l-3.5 6H3L12 3z" opacity=".6" />
          <path d="M12 3l3.5 6H21L12 3z" />
        </svg>
      </TechIcon>
      <TechIcon color="text-red-600" label="Angular">
        <svg viewBox="0 0 24 24" class="w-8 h-8" fill="currentColor" aria-hidden="true">
          <path d="M12 2l9 4-3 12-6 4-6-4L3 6l9-4z" />
        </svg>
      </TechIcon>
      <TechIcon color="text-orange-500" label="Laravel">
        <svg viewBox="0 0 24 24" class="w-8 h-8" fill="currentColor" aria-hidden="true">
          <path d="M4 4h6v6H4zM14 4h6v6h-6zM9 14h6v6H9z" />
        </svg>
      </TechIcon>
      <TechIcon color="text-sky-400" label="Tailwind">
        <svg viewBox="0 0 24 24" class="w-8 h-8" fill="currentColor" aria-hidden="true">
          <path d="M3 12c2-4 4-6 8-6s6 2 8 6c-2 4-4 6-8 6s-6-2-8-6z" />
        </svg>
      </TechIcon>
      <TechIcon color="text-cyan-500" label="MySQL">
        <svg viewBox="0 0 24 24" class="w-8 h-8" fill="currentColor" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
        </svg>
      </TechIcon>
      <TechIcon color="text-orange-400" label="Postman">
        <svg viewBox="0 0 24 24" class="w-8 h-8" fill="currentColor" aria-hidden="true">
          <circle cx="12" cy="12" r="6" />
        </svg>
      </TechIcon>
      <TechIcon color="text-lime-500" label="Selenium">
        <svg viewBox="0 0 24 24" class="w-8 h-8" fill="currentColor" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="2" />
        </svg>
      </TechIcon>
      <TechIcon color="text-green-500" label="Node.js">
        <svg viewBox="0 0 24 24" class="w-8 h-8" fill="currentColor" aria-hidden="true">
          <polygon points="12,2 22,8 22,16 12,22 2,16 2,8" />
        </svg>
      </TechIcon>
    </div>
  </section>
</template>

<script setup>
// sin lógica reactiva por ahora
</script>

<script>
export default {
  components: {
    TechIcon: {
      props: { color: { type: String, default: 'text-slate-400' }, label: { type: String, required: true } },
      template: `
        <div class=\"group flex items-center gap-3 px-4 py-3 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/15\">
          <div :class=\"['shrink-0', color]\">
            <slot />
          </div>
          <span class=\"text-sm text-slate-700 dark:text-slate-200\">{{ label }}</span>
        </div>
      `,
    },
  },
}
</script>


