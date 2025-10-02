"use client"

import { useCallback } from "react"

interface ScrollOptions {
  duration?: number
  easing?: string
  offset?: number
}

export function useSmoothScroll() {
  const scrollToElement = useCallback((
    elementId: string,
    options: ScrollOptions = {}
  ) => {
    const {
      duration = 800,
      easing = 'easeInOut',
      offset = 0
    } = options

    const element = document.getElementById(elementId)
    if (!element) return

    const elementPosition = element.getBoundingClientRect().top
    const offsetPosition = elementPosition + window.pageYOffset - offset

    let start: number | null = null
    let animationFrame: number

    const easeInOut = (t: number): number => {
      return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1
    }

    const animateScroll = (currentTime: number) => {
      if (start === null) start = currentTime
      const timeElapsed = currentTime - start
      const progress = Math.min(timeElapsed / duration, 1)

      const easeProgress = easeInOut(progress)
      window.scrollTo(0, window.pageYOffset + (offsetPosition - window.pageYOffset) * easeProgress)

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animateScroll)
      }
    }

    animationFrame = requestAnimationFrame(animateScroll)
  }, [])

  return { scrollToElement }
}