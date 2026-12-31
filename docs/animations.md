# Animations

Where each effect lives. Timings follow the approved design.

## Site wide

| Effect                                                     | Where                                                                      |
| ---------------------------------------------------------- | -------------------------------------------------------------------------- |
| Smooth scrolling                                           | `components/animations/smooth-scroll.tsx`                                  |
| Yellow progress bar                                        | `components/animations/scroll-progress.tsx`                                |
| Back to top button                                         | `components/animations/back-to-top.tsx`                                    |
| Green curtain between pages                                | `components/animations/page-veil.tsx`                                      |
| First visit loader                                         | `components/animations/page-loader.tsx`                                    |
| Header hide on scroll, mega menus, page dim, mobile drawer | `components/layout/site-header.tsx`, `mega-menus.tsx`, `mobile-drawer.tsx` |
| Toast and dialog                                           | `components/ui/toast.tsx`, `modal.tsx`                                     |
| Footer wordmark letters                                    | `components/layout/footer-wordmark.tsx`                                    |

## On scroll

| Effect                                                                                                              | Where                                                                    |
| ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Headings rising word by word                                                                                        | `components/animations/split-reveal.tsx`, `hooks/use-split-reveal.ts`    |
| Blocks fading up                                                                                                    | `components/animations/reveal.tsx`, `hooks/use-reveal.ts`                |
| Hero entrance, card rise, image wipe and parallax, growing panels, bars and chart columns, step lines, marquee lean | `components/animations/scroll-effects.tsx`                               |
| Counting numbers, score rings                                                                                       | `components/animations/count-up.tsx`, `components/blocks/score-ring.tsx` |
| Running strips                                                                                                      | `components/animations/marquee.tsx`                                      |

## Hover and pointer

| Effect                               | Where                                                   |
| ------------------------------------ | ------------------------------------------------------- |
| Card tilt                            | `components/animations/card-tilt.tsx`, `lib/is-card.ts` |
| Green rise on cards, chips and pills | `styles/effects.css`                                    |
| Home hero light and floating cards   | `components/animations/scroll-effects.tsx`              |

## Sections

| Effect                         | Where                                                          |
| ------------------------------ | -------------------------------------------------------------- |
| Pinned solutions slider        | `components/sections/home/solution-slider.tsx`                 |
| Team cards opening, shapes     | `components/sections/home/team-section.tsx`, `team-shapes.tsx` |
| Draggable testimonials         | `components/sections/home/testimonial-deck.tsx`                |
| Case study slider              | `components/sections/home/case-studies-section.tsx`            |
| Application stages lighting up | `components/blocks/misc-blocks.tsx`, `scroll-effects.tsx`      |
| Draggable task board           | `components/product/mock-widgets.tsx`                          |
| Monthly and yearly price       | `components/blocks/billing.tsx`                                |
| Log in and sign up panel       | `styles/auth.css`                                              |

## Turned off

With "reduce motion" switched on, smooth scrolling, entrances and parallax are off. On
touch screens there is no tilt.
