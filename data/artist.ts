import type { ArtistInfo } from '@/types';

export const artist: ArtistInfo = {
  name: 'Kayıp Serotonin',
  // Confirmed biography — docs/CONTENT.md §7.
  description:
    'Kayıp Serotonin, Berkay Ay ve Halim Parlak tarafından kurulan bağımsız bir müzik projesidir. Teknoloji ve duygu arasındaki çizgide müzik üretiyoruz — insanların aşk acılarını eserlere dökmeye çalışan iki bireyiz. Duygusal bir iş ortaya koymak için çalışıyoruz.',
  members: ['Berkay Ay', 'Halim Parlak'],
  email: 'kayipserotonin@gmail.com',
  logo: '/images/logo.png',
  logoSmall: '/images/logo-96.png',
  logoAlt: 'Kayıp Serotonin — Serotonin molekülü ve dairesel ark logosu',
  social: {
    // Artist profiles, not single releases — these also feed MusicGroup.sameAs.
    spotify: 'https://open.spotify.com/artist/6BAS19v4kbe5rU5kKn3IDM',
    appleMusic: 'https://music.apple.com/tr/artist/kay%C4%B1p-serotonin/6803368742',
    instagram: 'https://www.instagram.com/kayipserotonin.music/',
    tiktok: 'https://www.tiktok.com/@kayipserotonin.music',
    youtube: 'https://www.youtube.com/@Kay%C4%B1pSerotonin',
    x: undefined, // [CONFIRM: X/Twitter handle]
  },
};
