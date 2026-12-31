import type { Release } from '@/types';

// Facts from the platforms (Apple Music catalog, YouTube "Kayıp Serotonin -
// Topic") checked on 2026-12-31: title, release date, track titles and order.
// Durations come from the masters and match the platforms. The masters carry
// no lyrics, so lyrics are not shown here; each track links to its original.
const PREVIEW_SECONDS = 30;
const YT_ALBUM = 'OLAK5uy_npvB6QbN_Z4OmiQsV7240hY4Oi_4PNA2M';
const APPLE_ALBUM = 'https://music.apple.com/tr/album/yan-etkiler-ba%C5%9Fka-bir-h%C3%A2l-ep/6847805530';

export const yanEtkilerBaskaBirHal: Release = {
  slug: 'yan-etkiler-baska-bir-hal',
  title: 'Yan Etkiler: Başka Bir Hâl',
  type: 'ep',
  releaseDate: '2026-12-16',
  artwork: {
    src: '/artwork/yan-etkiler-baska-bir-hal.jpg',
    thumbnailSrc: '/artwork/yan-etkiler-baska-bir-hal-480.jpg',
    alt: 'Yan Etkiler: Başka Bir Hâl kapağı: gün batımında beton bir yapının kenarında oturan bir figür ve uçan kuşlar; yapının üzerinden ıslak zemine lacivert kadife bir perde dökülüyor.',
    width: 1600,
    height: 1600,
  },
  description: "Yan Etkiler'in üç şarkısı, dört başka hâlde.",
  about: [
    'Başka Bir Hâl, Yan Etkiler’den üç şarkıyı yeniden ele alıyor: Birbirimize Denk Geldik’in gece hâli, Cennet Sana’nın “Son Bir Zafer”i ve Ateşte Piştik’in iki ayrı hâli, Nabız ve Kül.',
  ],
  links: {
    spotify: 'https://open.spotify.com/album/2VYVGjusFgyvhSEmQRJozT',
    appleMusic: APPLE_ALBUM,
    youtubeMusic: `https://music.youtube.com/playlist?list=${YT_ALBUM}`,
    youtube: `https://www.youtube.com/watch?v=V0jle5VtQaI&list=${YT_ALBUM}`,
  },
  // Navy sampled from the curtain on the cover (#24333d), lifted for contrast.
  theme: {
    accent: '#4a6a9c',
    accentText: '#6f8fc4',
  },
  tracks: [
    {
      slug: 'birbirimize-denk-geldik-gece',
      number: 1,
      title: 'Birbirimize Denk Geldik: Gece',
      durationSeconds: 187,
      preview: { src: '/audio/yan-etkiler-baska-bir-hal/01-birbirimize-denk-geldik-gece.m4a', playableSeconds: PREVIEW_SECONDS },
      links: {
        spotify: 'https://open.spotify.com/track/6nzjGDAuROA14uOt6EUppo',
        youtubeMusic: 'https://music.youtube.com/watch?v=V0jle5VtQaI',
        appleMusic: `${APPLE_ALBUM}?i=6847805531`,
        youtube: `https://www.youtube.com/watch?v=V0jle5VtQaI&list=${YT_ALBUM}`,
      },
      versionOf: { releaseSlug: 'yan-etkiler', trackSlug: 'birbirimize-denk-geldik' },
    },
    {
      slug: 'cennet-sana-son-bir-zafer',
      number: 2,
      title: 'Cennet Sana: Son Bir Zafer',
      durationSeconds: 225,
      preview: { src: '/audio/yan-etkiler-baska-bir-hal/02-cennet-sana-son-bir-zafer.m4a', playableSeconds: PREVIEW_SECONDS },
      links: {
        spotify: 'https://open.spotify.com/track/54TDQAOb1ViH64GnIZGsZe',
        youtubeMusic: 'https://music.youtube.com/watch?v=oYZp10BUms8',
        appleMusic: `${APPLE_ALBUM}?i=6847805532`,
        youtube: `https://www.youtube.com/watch?v=oYZp10BUms8&list=${YT_ALBUM}`,
      },
      versionOf: { releaseSlug: 'yan-etkiler', trackSlug: 'cennet-sana' },
    },
    {
      slug: 'ateste-pistik-nabiz',
      number: 3,
      title: 'Ateşte Piştik: Nabız',
      durationSeconds: 204,
      preview: { src: '/audio/yan-etkiler-baska-bir-hal/03-ateste-pistik-nabiz.m4a', playableSeconds: PREVIEW_SECONDS },
      links: {
        spotify: 'https://open.spotify.com/track/1liBxd0eKUNmxpw6N0cMXn',
        youtubeMusic: 'https://music.youtube.com/watch?v=uBDVNVC8eSg',
        appleMusic: `${APPLE_ALBUM}?i=6847805533`,
        youtube: `https://www.youtube.com/watch?v=uBDVNVC8eSg&list=${YT_ALBUM}`,
      },
      versionOf: { releaseSlug: 'yan-etkiler', trackSlug: 'ateste-pistik' },
    },
    {
      slug: 'ateste-pistik-kul',
      number: 4,
      title: 'Ateşte Piştik: Kül',
      durationSeconds: 269,
      preview: { src: '/audio/yan-etkiler-baska-bir-hal/04-ateste-pistik-kul.m4a', playableSeconds: PREVIEW_SECONDS },
      links: {
        spotify: 'https://open.spotify.com/track/3oF1YGmo2oyIFPdCNvOlWD',
        youtubeMusic: 'https://music.youtube.com/watch?v=gyXQhweZKj4',
        appleMusic: `${APPLE_ALBUM}?i=6847805534`,
        youtube: `https://www.youtube.com/watch?v=gyXQhweZKj4&list=${YT_ALBUM}`,
      },
      versionOf: { releaseSlug: 'yan-etkiler', trackSlug: 'ateste-pistik' },
    },
  ],
};
