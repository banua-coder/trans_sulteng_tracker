/** Per-city search copy. Shared by the router (client-side head updates) and the
 *  build-time prerender in vite.config.ts, so both always agree. */
export const ORIGIN = 'https://cektrans.banuacoder.com'

export const CITY_SEO: Record<string, { name: string; title: string; description: string }> = {
  palu: {
    name: 'Trans Palu',
    title: 'Trans Palu: posisi bus, rute, dan halte langsung | cektrans',
    description:
      'Lihat posisi bus Trans Palu langsung dari peta. Rute koridor, halte, dan perkiraan bus tiba, diperbarui setiap detik.',
  },
  donggala: {
    name: 'Trans Donggala',
    title: 'Trans Donggala: posisi bus, rute, dan halte langsung | cektrans',
    description:
      'Lihat posisi bus Trans Donggala langsung dari peta. Rute koridor, halte, dan perkiraan bus tiba, diperbarui setiap detik.',
  },
}
