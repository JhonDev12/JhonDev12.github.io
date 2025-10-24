<template>
  <!-- Sección Contact: panel centrado con acción clara -->
  <section
    id="contact"
    class="min-h-screen flex flex-col items-center justify-center bg-white text-slate-900 dark:bg-black dark:text-white px-8"
  >
    <div class="w-full max-w-2xl p-8 rounded-2xl bg-white/80 dark:bg-zinc-900/60 border border-black/10 dark:border-zinc-800">
      <h2 class="text-4xl md:text-5xl font-extrabold mb-4 text-center">Contáctame</h2>
      <p class="text-slate-700 dark:text-gray-300 text-center mb-8">
        ¿Tienes una idea o quieres colaborar? Hablemos.
      </p>

      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <a
          href="mailto:jhondev12@gmail.com"
          class="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-pink-600 hover:bg-pink-700 transition-colors font-semibold"
        >
          Enviar correo
        </a>
        <a
          href="https://github.com/JhonDev12"
          target="_blank"
          class="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-black/5 hover:bg-black/10 border border-black/10 dark:bg-zinc-800 dark:hover:bg-zinc-700 dark:border-zinc-700 transition-colors"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/jhon-smith-meneses-meneses-2a0594318"
          target="_blank"
          class="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-black/5 hover:bg-black/10 border border-black/10 dark:bg-zinc-800 dark:hover:bg-zinc-700 dark:border-zinc-700 transition-colors"
        >
          LinkedIn
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
// Sin lógica adicional por ahora
</script>



