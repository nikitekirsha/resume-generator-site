// the media query of a visitor who asked their system for less motion
export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

// whether the visitor asked for less motion, as of now
export const isMotionReduced = () => window.matchMedia(REDUCED_MOTION).matches
