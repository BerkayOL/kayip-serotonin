import type { Release } from '@/types';
import {
  atestePistikLyrics,
  birbirimizeDenkGeldikLyrics,
  cennetSanaLyrics,
  yildizlariRomantiklestirmeyinLyrics,
} from './yan-etkiler-lyrics';

// Facts confirmed by the artists: title, track order, release date and cover.
// Durations come from the masters. Released as an EP (4 tracks).
const PREVIEW_SECONDS = 30;

export const yanEtkiler: Release = {
  slug: 'yan-etkiler',
  title: 'Yan Etkiler',
  type: 'ep',
  releaseDate: '2026-12-04',
  artwork: {
    src: '/artwork/yan-etkiler.jpg',
    thumbnailSrc: '/artwork/yan-etkiler-480.jpg',
    alt: 'Yan Etkiler kapağı: gün batımında beton bir yapının kenarında oturan bir figür ve uçan kuşlar; yapının üzerinden ıslak zemine kırmızı kadife bir perde dökülüyor. Üstte “Kayıp Serotonin — Yan Etkiler” yazısı.',
    width: 1600,
    height: 1600,
  },
  // Track titles are appended where needed (releaseSummary), not repeated here.
  description: "Kayıp Serotonin'in dört parçalık EP'si Yan Etkiler.",
  about: [
    'Yan Etkiler dört parçadan oluşuyor: aynı hikâyeye düşüp aynı sona varamayan iki insan, parlarken yanında olup ışıklar sönünce eksilenler, ateşte pişerken gölgede kalanlar ve kilit vurulmuş bir kalp.',
    "Ateşte Piştik'teki “Son diye çizdiğiniz o sınırları aştık.” dizesi, ilk single Sınırları Aştın'ın adını yeniden anıyor.",
  ],
  // Deliberately not a signature line, so the home page does not repeat a
  // line already shown in the tracklist.
  epigraph: {
    text: 'Sen beyazdın, ben siyah; yan yana griydik\nNe aydınlığa vardık, ne karanlıktan çıktık',
    trackSlug: 'birbirimize-denk-geldik',
  },
  // Verified on each platform on release day (2026-12-04).
  links: {
    spotify: 'https://open.spotify.com/album/4tgrgPPk6XnOfbjDGa4kpQ',
    appleMusic: 'https://music.apple.com/tr/album/yan-etkiler-ep/6839581865',
    youtubeMusic: 'https://music.youtube.com/playlist?list=OLAK5uy_lXaVPJ_56Q_s3tjdGmdQBSfZOrVbdwHzw',
    youtube: 'https://www.youtube.com/watch?v=r_7YA2Vmc9M&list=OLAK5uy_kmYIVQ7SnznEyMQ0DyAls9ezqvIq_-7e4',
  },
  // Crimson sampled from the curtain on the cover (#631a17), lifted for contrast.
  theme: {
    accent: '#b23a3f',
    accentText: '#c9666a',
  },
  tracks: [
    {
      slug: 'birbirimize-denk-geldik',
      number: 1,
      title: 'Birbirimize Denk Geldik',
      durationSeconds: 156,
      signatureLine: 'Belki doğru kişiydik de yanlış zamana denk geldik',
      preview: { src: '/audio/yan-etkiler/01-birbirimize-denk-geldik.m4a', playableSeconds: PREVIEW_SECONDS },
      lyrics: birbirimizeDenkGeldikLyrics,
      links: { spotify: 'https://open.spotify.com/track/3QriUWuLdCGGQwdIJkAUYJ' },
    },
    {
      slug: 'yildizlari-romantiklestirmeyin',
      number: 2,
      title: 'Yıldızları Romantikleştirmeyin',
      durationSeconds: 312,
      signatureLine: 'Onları yıldız yapan karanlığın ta kendisiydi...',
      preview: { src: '/audio/yan-etkiler/02-yildizlari-romantiklestirmeyin.m4a', playableSeconds: PREVIEW_SECONDS },
      lyrics: yildizlariRomantiklestirmeyinLyrics,
      links: { spotify: 'https://open.spotify.com/track/5EsXZYSpxlMPpvbpbw29Zh' },
    },
    {
      slug: 'ateste-pistik',
      number: 3,
      title: 'Ateşte Piştik',
      durationSeconds: 187,
      signatureLine: 'Biz ateşte piştik, siz gölgede kaldınız!',
      preview: { src: '/audio/yan-etkiler/03-ateste-pistik.m4a', playableSeconds: PREVIEW_SECONDS },
      lyrics: atestePistikLyrics,
      links: { spotify: 'https://open.spotify.com/track/1DJAxffIlraNBk6uS5pasc' },
      videoUrl: 'https://www.youtube.com/watch?v=5wTZpqy7E8U',
    },
    {
      slug: 'cennet-sana',
      number: 4,
      title: 'Cennet Sana',
      durationSeconds: 150,
      signatureLine: 'Ben kilit vurdum, sen kır ama kırabilirsen, cennet sana',
      preview: { src: '/audio/yan-etkiler/04-cennet-sana.m4a', playableSeconds: PREVIEW_SECONDS },
      lyrics: cennetSanaLyrics,
      links: { spotify: 'https://open.spotify.com/track/0BtXPEPnvzjTk6H8vF5Gw3' },
      videoUrl: 'https://www.youtube.com/watch?v=yqJ31mTeOv0',
    },
  ],
};
