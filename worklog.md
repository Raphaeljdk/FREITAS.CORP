---
Task ID: 1
Agent: Main
Task: Senior-level CSS overhaul for Freitas.corp website

Work Log:
- Analyzed existing CSS and identified all areas for improvement
- Completely rewrote globals.css with architecture-grade design system
- Completely rewrote page.tsx to leverage new CSS capabilities
- Ran ESLint — zero errors
- Verified in browser via agent-browser across desktop (1440px) and mobile (390px)
- Tested all interactions: scroll, nav links, mobile menu, calculator, error validation

Stage Summary:
- **CSS Design System**: Implemented comprehensive design tokens (easing curves, duration scale, layered shadow system, section spacing rhythm)
- **Motion System**: 11 keyframe animations (revealUp, gradientOrbit, fabPulse, rippleExpand, errorShake, ringRotate, etc.) with per-element CSS custom property `--reveal-delay` for staggered reveals
- **Performance**: `will-change` hints with auto-cleanup after animation, `contain: layout style paint` on heavy sections, `requestAnimationFrame`-based scroll spy, IntersectionObserver with `unobserve` after reveal
- **Accessibility**: `prefers-reduced-motion` media query disabling all animations, `focus-visible` vs `focus` differentiation, print styles, semantic HTML
- **Visual Polish**: SVG noise texture overlay, animated gradient mesh hero with dot grid, gradient border glow on service cards (mask-composite technique), ripple effect on buttons, floating shield with rotating dashed ring, error shake animation
- **Button System**: 4 variants (primary/outline/white/whatsapp) with top-light reflection pseudo-elements, press scale state, and JS-driven ripple expand effect
- **Header**: Multi-layer backdrop-filter glass (blur 24px + saturate 180%), animated nav underlines, scroll spy with rAF throttling
- **Mobile**: Fullscreen overlay with backdrop-blur, staggered link entrance animations, body scroll lock
- **Calculator**: Labeled input fields with focus color transition, uppercase label styling, green gradient result card with top shimmer, metric cards with hover lift
- **Guarantee**: Rich red gradient background with radial light bloom and diagonal line texture
- **Browser Verification**: All sections render correctly, calculator produces correct values (65.0h / R$ 3.247,50 for 3h×5d×R$50), error validation works, mobile menu opens/closes properly, header glass effect activates on scroll, zero console errors
