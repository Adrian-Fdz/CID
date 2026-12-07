import { useEffect, type RefObject } from 'react'

// Efecto de partículas al pasar el cursor sobre un título. El contenedor debe tener position:relative
// y un hijo .aroma-text-content con el h1 y, si aplica, un párrafo.
export function useParticleText(ref: RefObject<HTMLElement | null>, allowReplay = false) {
  useEffect(() => {
    const element = ref.current
    if (!element) return
    const pointer = allowReplay ? '' : '(any-hover: hover) and (any-pointer: fine) and '
    const preference = matchMedia(pointer + '(prefers-reduced-motion: no-preference) and (forced-colors: none)')
    let dispose: (() => void) | undefined
    let active = true
    const update = () => {
      dispose?.()
      dispose = undefined
      if (!preference.matches) return
      void import('./particleText').then(({ mountParticleText }) => {
        if (active && preference.matches && !dispose) dispose = mountParticleText(element, allowReplay)
      }).catch(() => {})
    }
    preference.addEventListener('change', update)
    update()
    return () => {
      active = false
      preference.removeEventListener('change', update)
      dispose?.()
    }
  }, [ref, allowReplay])
}
