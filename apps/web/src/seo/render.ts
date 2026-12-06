/** Build-time only (imported by vite.config.ts). Produces the per-city index.html
 *  that crawlers read without running JavaScript: its own head tags plus a text
 *  block inside #app. Vue replaces the block when it mounts.
 *  transit.json is a snapshot of the upstream corridor and halte lists; refresh it
 *  when routes change (see the beads issue for the refresh steps). */
import transit from './transit.json'
import { CITY_SEO, ORIGIN } from './cities'

interface Corridor { kor: string; origin: string; toward: string; halte: string[] }

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')

function body(slug: string): string {
  const { name } = CITY_SEO[slug]
  const corridors = (transit as Record<string, Corridor[]>)[slug]
  const list = corridors
    .map(
      (c) => `<section>
<h3>Koridor ${esc(c.kor)}: ${esc(c.origin)} – ${esc(c.toward)}</h3>
<p>Halte ${esc(name)} koridor ${esc(c.kor)}: ${c.halte.map(esc).join(', ')}.</p>
</section>`,
    )
    .join('\n')
  return `<main>
<h1>${esc(CITY_SEO[slug].title.split(' | ')[0])}</h1>
<p>cektrans menampilkan posisi bus ${esc(name)} secara langsung di peta, lengkap dengan rute koridor, halte, dan perkiraan bus tiba. Data diperbarui setiap detik, jadi kamu tahu kapan bus sampai sebelum berangkat ke halte.</p>
<h2>Rute dan koridor ${esc(name)}</h2>
<p>${esc(name)} melayani ${corridors.length} koridor.</p>
${list}
<h2>Jadwal dan jam operasional</h2>
<p>Menurut data operator, ${esc(name)} beroperasi pukul 06.00–18.00 WITA. Bus tidak berjalan dengan jadwal tetap per jam, jadi posisi bus langsung di peta lebih akurat untuk memperkirakan kedatangan.</p>
<h2>Cara cek bus ${esc(name)}</h2>
<p>Buka peta, pilih halte atau koridor, lalu lihat bus yang sedang menuju halte itu beserta perkiraan waktu tibanya.</p>
</main>`
}

/** Turn the built home index.html into the page for one city. */
export function renderCityHtml(html: string, slug: string): string {
  const seo = CITY_SEO[slug]
  const url = `${ORIGIN}/${slug}`
  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(seo.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*"/, `$1${esc(seo.description)}"`)
    .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${url}"`)
    .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`)
    .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${esc(seo.title)}"`)
    .replace(/(<meta name="twitter:title" content=")[^"]*"/, `$1${esc(seo.title)}"`)
    .replace('<div id="app"></div>', `<div id="app">${body(slug)}</div>`)
}
