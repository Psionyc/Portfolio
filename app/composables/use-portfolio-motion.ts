import { animate } from 'motion/mini'

/** Run once per page. Content stays visible before hydration and without JavaScript. */
export function usePortfolioMotion() {
  const active = new Set<ReturnType<typeof animate>>()
  let preference: MediaQueryList
  let observer: IntersectionObserver | undefined

  function finish() {
    observer?.disconnect()
    active.forEach(animation => animation.complete())
    active.clear()
  }

  function play(el: Element, transform: string, delay: number, duration = 0.64) {
    const animation = animate(el, {
      opacity: [0, 1],
      transform: [transform, 'none'],
    }, { delay, duration, ease: [0.2, 0.78, 0.21, 1] })
    active.add(animation)
    animation.then(() => {
      active.delete(animation)
      if (el instanceof HTMLElement) {
        el.style.removeProperty('transform')
        el.style.removeProperty('opacity')
      }
    })
  }

  onMounted(() => {
    const root = document.querySelector('main')
    preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!root || preference.matches || !Element.prototype.animate || !window.IntersectionObserver)
      return

    preference.addEventListener('change', finish)

    if (window.scrollY < 50 && !location.hash) {
      const intro = [
        ['.word-left', 'translateX(18%)', 0.09],
        ['.word-right', 'translateX(-18%)', 0.09],
        ['.portrait-print', 'scale(.90) translateY(12px)', 0],
        ['.cover-info', 'translateY(8px)', 0.03],
        ['.inner h1, .research-intro h1', 'translateY(16px)', 0.08],
        ['.cover-signature', 'translateY(14px)', 0.20],
        ['.cover-links', 'translateY(10px)', 0.26],
        ['.research-profiles', 'translateY(8px)', 0.13],
        ['.company-grid', 'translateY(14px)', 0.18],
      ] as const
      for (const [selector, transform, delay] of intro) {
        const el = root.querySelector(selector)
        if (el)
          play(el, transform, delay, 0.78)
      }
    }

    observer = new IntersectionObserver((entries) => {
      let delay = 0
      for (const entry of entries) {
        if (!entry.isIntersecting)
          continue
        observer?.unobserve(entry.target)
        if (entry.boundingClientRect.top < 80)
          continue
        play(entry.target, 'translateY(22px)', delay)
        delay = Math.min(delay + 0.055, 0.18)
      }
    }, { rootMargin: '0px 0px -4% 0px' })

    const items = root.querySelectorAll('.block > .heading, .platform, .project, .timeline li, .service, .issue-heading, .company, .statement p, .tool-row, .faq h2, .split > div, .about-image')
    for (const item of items) {
      if (item.getBoundingClientRect().top >= window.innerHeight * 0.93)
        observer.observe(item)
    }
  })

  onBeforeUnmount(() => {
    preference?.removeEventListener('change', finish)
    finish()
  })
}
