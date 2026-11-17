import type { ArtistInfo } from '@/types';

export const artist: ArtistInfo = {
  name: 'Kayıp Serotonin',
  tagline: 'Yapay Zeka Müzik Projesi',
  // Confirmed biography — docs/CONTENT.md §7.
  description:
    'Kayıp Serotonin, Berkay Ay ve Halim Parlak tarafından kurulan bağımsız bir müzik projesidir. Teknoloji ve duygu arasındaki çizgide müzik üretiyoruz — insanların aşk acılarını eserlere dökmeye çalışan iki bireyiz. Duygusal bir iş ortaya koymak için çalışıyoruz.',
  philosophy:
    'Müzik, yapay zeka ile insan hislerinin kesiştiği yerde kaybolan duyguların peşine düşmektir.',
  members: ['Berkay Ay', 'Halim Parlak'],
  email: 'kayipserotonin@gmail.com',
  logo: '/images/logo.png',
  logoAlt: 'Kayıp Serotonin — Serotonin molekülü ve dairesel ark logosu',
  social: {
    spotify: 'https://open.spotify.com/intl-tr/track/6dbjnpu3QlEgg1WIWj059L?si=a3cc5c169ed84ef9',
    instagram: 'https://www.instagram.com/kayipserotonin.music/',
    tiktok: 'https://www.tiktok.com/@kayipserotonin.music',
    youtube: 'https://www.youtube.com/watch?v=9SgmFspXhbM',
    x: undefined, // [CONFIRM: X/Twitter handle]
  },
};
