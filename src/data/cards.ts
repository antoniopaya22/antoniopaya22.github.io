/** Social card of a page: /proyectos/apollon/ → /og/proyectos/apollon.jpg (drawn by scripts/social-cards.mjs) */
export const cardPath = (pathname: string) => `/og${pathname.replace(/\/$/, '')}.jpg`;
