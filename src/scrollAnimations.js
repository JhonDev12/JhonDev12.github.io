// scrollAnimations.js
// Transiciones cinematográficas entre secciones con GSAP + ScrollTrigger.
// - Pin del contenedor (#sections-wrapper)
// - Crossfade + zoom entre secciones
// - Scrub + snap para un scroll controlado

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Normaliza la velocidad/rueda del scroll para evitar saltos bruscos
// (suaviza el comportamiento en mouse/trackpad y distintos navegadores)
try { ScrollTrigger.normalizeScroll(true) } catch (e) { /* opcional */ }

export function initScrollAnimations() {
  const wrapper = document.querySelector('#sections-wrapper')
  if (!wrapper) return

  // Usa gsap.utils.toArray('section') y filtra las que están dentro del wrapper
  const sections = gsap.utils
    .toArray('section')
    .filter((el) => el.closest('#sections-wrapper'))
  if (!sections.length) return

  // Preparar el contenedor y apilar secciones a pantalla completa
  gsap.set(wrapper, { position: 'relative', overflow: 'hidden' })
  gsap.set(sections, {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    willChange: 'transform, opacity',
    autoAlpha: 0,
    scale: 0.95,
  })
  gsap.set(sections[0], { autoAlpha: 1, scale: 1 })

  // Timeline maestro con pin del wrapper (sin snap para evitar saltos)
  const tl = gsap.timeline({
    defaults: { ease: 'power3.inOut' },
    scrollTrigger: {
      trigger: wrapper,
      start: 'top top',
      // Ajuste: recorrido más corto pero aún gradual
      end: () => `+=${window.innerHeight * (sections.length - 1) * 2}`,
      // Suavizado equilibrado
      scrub: 1.0,
      pin: true,
      anticipatePin: 1,
      // sin snap para que no empuje a la siguiente sección automáticamente
      // snap: false,
    },
  })

  // Crossfade + zoom por cada paso
  for (let i = 1; i < sections.length; i++) {
    const current = sections[i - 1]
    const next = sections[i]
    tl.to(current, { autoAlpha: 0, scale: 0.94, duration: 1.0 })
      .fromTo(
        next,
        { autoAlpha: 0, scale: 0.95 },
        { autoAlpha: 1, scale: 1, duration: 1.0 },
        '<'
      )
  }

  // Mantener tamaños correctos
  const onResize = () => ScrollTrigger.refresh()
  window.addEventListener('resize', onResize)
  if (import.meta.hot) {
    import.meta.hot.dispose(() => {
      window.removeEventListener('resize', onResize)
      tl.kill()
      ScrollTrigger.getAll().forEach((st) => st.kill())
    })
  }
}
