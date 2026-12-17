/**
 * Where the particle cloud is in its story. Sections animate these numbers with
 * GSAP and Particles.tsx reads them on every frame.
 * p: 0 galaxy, 1 code, 2 screen, 3 database, 4 globe, 5 hello
 * x, y: offset from the centre, as a share of the visible width and height
 * lift: extra upward shift that follows the page at the very end
 */
export const scene = { p: 0, x: 0.16, y: 0.14, lift: 0, visible: true };

export const isWide = () => window.innerWidth >= 800;
