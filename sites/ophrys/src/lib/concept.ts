/**
 * Two ways to build the same house.
 * On its own: a real shop, with its own server for orders, letters and payment.
 * As a concept (npm run build:concept): one of Zenith Dubai's concept websites. Messages reach Zenith, nothing can be bought, and every page says so.
 */
export const concept = import.meta.env.PUBLIC_CONCEPT === 'true';
export const maker = { name: 'Zenith Dubai', slug: 'ophrys', home: '/websites/', start: '/websites/#start', enquiry: '/api/showcase-enquiry/' };
