/**
 * The house icon set. One 24-unit grid, one 1.25 stroke, and one idea: the oval mirror and the sepal
 * from the monogram. Used by Icon.astro and by the Preact components.
 */
export const icons = {
  search: '<ellipse cx="10.2" cy="9.4" rx="5" ry="6.4" transform="rotate(-38 10.2 9.4)"/><path d="m14.500 14.500 5.700 5.900"/>',
  bag: '<path d="M5.300 9.200h13.400l1 11.300H4.300z"/><path d="M8.700 11.600V8.400C8.700 5 10 3.200 12 3.200s3.300 1.800 3.300 5.200v3.200"/>',
  wish: '<path d="M12 20.300C6.200 16.600 3 12.300 3.900 8.100c.7-3.200 4.300-4 6.300-1.500 1.300 1.600 1.900 3.900 1.800 6.600"/><path d="M12 20.300c5.800-3.700 9-8 8.100-12.200-.7-3.200-4.300-4-6.300-1.500-1.300 1.600-1.900 3.900-1.800 6.600z"/>',
  account: '<ellipse cx="12" cy="7.800" rx="3.300" ry="4.300"/><path d="M4.600 20.600c.6-3.900 3.300-6 7.400-6s6.800 2.100 7.400 6"/>',
  menu: '<path d="M3.500 8.500h17M3.500 15.500h11"/>',
  close: '<path d="m5.500 5.500 13 13M18.500 5.500l-13 13"/>',
  filter: '<path d="M3.500 7.500h9.200M17.300 7.500h3.200M3.500 16.500h3.200M11.300 16.500h9.200"/><ellipse cx="15" cy="7.500" rx="1.700" ry="2.300"/><ellipse cx="9" cy="16.500" rx="1.700" ry="2.300"/>',
  tape: '<path d="M3.500 14.500c0-5 3.800-8.500 8.500-8.500s8.500 3.500 8.500 8.500-3 5-5 5H3.500z"/><path d="M7 19.500v-2.700M10.200 19.500v-1.800M13.400 19.500v-2.700"/><ellipse cx="12" cy="12.300" rx="2" ry="2.500"/>',
  needle: '<path d="M20 4 7.500 16.500"/><path d="M20 4c-1.300-.3-2.700.2-3.400 1.200-.4.700-.2 1.500.4 2.100.6.500 1.500.6 2.100.1C20 6.700 20.400 5.200 20 4z"/><path d="M7.500 16.500c-2.700 1.500-3.900 2.700-3 3.500 1.300 1 4.300-3 6.600-1.900 1.900.9.400 2.700 3.900 2.700"/>',
  loupe: '<ellipse cx="10.200" cy="9.400" rx="5" ry="6.400" transform="rotate(-38 10.200 9.400)"/><path d="m14.500 14.500 5.700 5.900M10.200 7v4.800M7.800 9.400h4.800"/>',
  parcel: '<path d="M4 8.200 12 4l8 4.200v7.600L12 20l-8-4.200z"/><path d="M4 8.200 12 12.400l8-4.200M12 12.400V20"/>',
  mail: '<path d="M3.500 6h17v12h-17z"/><path d="M3.500 6.500c2.700 4.600 5.500 7 8.500 7s5.800-2.400 8.500-7"/>',
  phone: '<path d="M7 3.500 9.500 8 7.700 9.900c1 2.600 3.800 5.400 6.400 6.400L16 14.500l4.500 2.500c-.3 2.300-1.700 3.700-4 3.500C10 20 4 14 3.500 7.500c-.2-2.300 1.200-3.700 3.500-4z"/>',
  back: '<path d="M20.500 12H4M9.500 6.500 4 12l5.500 5.500"/>',
  next: '<path d="M3.500 12H20M14.500 6.500 20 12l-5.500 5.500"/>',
  down: '<path d="m6 9.500 6 6 6-6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  check: '<path d="m4.500 12.500 5 5 10-11"/>',
  wide: '<path d="M4 4.500h7v15H4zM13 4.500h7v15h-7z"/>',
  dense: '<path d="M4 4.500h4v6.700H4zM10 4.500h4v6.700h-4zM16 4.500h4v6.700h-4zM4 12.800h4v6.700H4zM10 12.800h4v6.700h-4zM16 12.800h4v6.700h-4z"/>',
} as const;
export type IconName = keyof typeof icons;
export const iconSvg = (name: IconName, size = 24) =>
  `<svg class="icon icon-${name}" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.250" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
