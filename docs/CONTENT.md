Kayıp Serotonin — Content Source of Truth

Purpose

This document defines factual information that may be used by the website.

AI agents must not invent facts.

If information is not confirmed here or supplied explicitly during development, treat it as unknown.

1. Artist

Name

Kayıp Serotonin

Project Type

Independent music project.

Current Positioning

The project explores contemporary music through an independent, digitally native approach.

The project may use AI-assisted production/vocals.

Do not make exaggerated claims about technology.

2. Releases

2a. Yan Etkiler — STATUS: CONFIRMED by the artists (2026-11-17)

Type: EP, 4 tracks (as listed by Apple Music and YouTube Music; confirmed by the artists on 2026-12-04).

Release date: 4 December 2026.

Track order and titles:
1. Birbirimize Denk Geldik (master file / metadata is named "Yanlış Zamana Denk Geldik"; the artists confirmed "Birbirimize Denk Geldik")
2. Yıldızları Romantikleştirmeyin
3. Ateşte Piştik
4. Cennet Sana

Durations (measured from the masters): 2:36, 5:12, 3:07, 2:30 — total 13:25. Re-check against distributor metadata before release.

Cover: one cover for all four tracks, a single image (source file "Kayip_Serotonin_Yan_Etkiler_3000x3000.jpg", replaced the earlier 2×2 "KAPAK BU.png" on 2026-12-04). There is no per-track artwork.

Lyrics: taken from the lyrics embedded in the masters' metadata, with production prompts in [brackets] removed (data/releases/yan-etkiler-lyrics.ts).

Platform URLs (supplied by the artists and verified on 2026-12-04):
Spotify: https://open.spotify.com/album/4tgrgPPk6XnOfbjDGa4kpQ
Apple Music: https://music.apple.com/tr/album/yan-etkiler-ep/6839581865
YouTube Music: https://music.youtube.com/playlist?list=OLAK5uy_lXaVPJ_56Q_s3tjdGmdQBSfZOrVbdwHzw
YouTube: https://www.youtube.com/watch?v=r_7YA2Vmc9M&list=OLAK5uy_kmYIVQ7SnznEyMQ0DyAls9ezqvIq_-7e4

TIDAL: not used. TIDAL is removing AI-assisted releases, so it is excluded from the site for all releases.

Credits: not confirmed — do not display.

Editorial copy (description, about, signature lines, epigraph) is written from the lyrics and must be approved by the artists before release.

2b. Sınırları Aştın

Type

Single (the project's first release).

Release Year



Exact Release Date

Use the confirmed distributor/platform metadata before publishing an exact date.

Do not infer or fabricate the date.

3. Streaming Platforms

The following URLs are confirmed and in production:

Spotify
https://open.spotify.com/intl-tr/track/6dbjnpu3QlEgg1WIWj059L?si=a3cc5c169ed84ef9

YouTube
https://www.youtube.com/watch?v=9SgmFspXhbM

YouTube Music
https://music.youtube.com/watch?v=9SgmFspXhbM&si=lFzbKMpwUdkVUak1

Apple Music
https://music.apple.com/tr/song/sınırları-aştın/6803368744

TIDAL: removed from the site on 2026-12-04 (the platform is removing AI-assisted releases).

Deezer: Not available — excluded from platform list.

4. Social Platforms

The following social links are confirmed and active:

Instagram: https://www.instagram.com/kayipserotonin.music/
TikTok: https://www.tiktok.com/@kayipserotonin.music
YouTube: https://www.youtube.com/watch?v=9SgmFspXhbM
X: [CONFIRM: X/Twitter handle]

5. Current Statistics

Statistics are time-sensitive.

Do not hardcode a number as a permanent fact unless it is timestamped.

Known development context includes YouTube Music performance milestones.

Before publishing a statistic, verify:

platform

exact metric

number

date/time

source

Example:

YouTube Music
Metric: plays
Value: [confirmed value]
Checked: [YYYY-MM-DD]
Source: [official analytics/platform]

6. Social Impact / Donation Commitment

STATUS: RETIRED (removed from the website on 2026-11-17)

The donation campaign and the /social-impact page were removed from the website.

Do not publish any donation percentage, campaign period, beneficiary or
revenue-sharing statement anywhere on the site.

/social-impact permanently redirects to the home page (public/_redirects, firebase.json).

7. Artist Story

STATUS: CONFIRMED

Members:
- Berkay Ay
- Halim Parlak

Biography (confirmed):
Kayıp Serotonin, Berkay Ay ve Halim Parlak tarafından kurulan bağımsız bir müzik projesidir.
Teknoloji ve duygu arasındaki çizgide müzik üretiyoruz — insanların aşk acılarını eserlere
dökmeye çalışan iki bireyiz. Duygusal bir iş ortaya koymak için çalışıyoruz.

Never fabricate:

origin stories

member biographies

childhood history

awards

press coverage

artistic influences

industry relationships

8. Credits

Credits should be displayed only when confirmed.

Potential fields:

vocals
production
composition
lyrics
mix
master
artwork

Do not infer credits from tools used during production.

9. Copywriting Rules

Kayıp Serotonin copy should be:

concise

emotionally intelligent

modern

confident

slightly mysterious where appropriate

never corporate

Avoid:

empty marketing language

exaggerated claims

fake urgency

generic startup language

fabricated social proof

Avoid phrases like:

revolutionary
world-class
industry-leading
game-changing
next-generation

unless they are genuinely justified.

10. Content Data Model

Release content should eventually be represented in typed data.

Example:

type Release = {
  slug: string;
  title: string;
  type: "single" | "ep" | "album";
  releaseDate: string;
  artwork: string;
  description?: string;
  links: {
    spotify?: string;
    appleMusic?: string;
    youtubeMusic?: string;
    deezer?: string;
  };
};

11. Verification Rule

Before publishing any factual claim, ask:

Is it confirmed?

Is it current?

Is there a source?

Could the wording imply something stronger than the evidence?

If uncertain, do not publish the claim.

12. Content Lifecycle

Content may move through:

Draft
↓
Confirmed
↓
Production
↓
Published
↓
Reviewed

Time-sensitive data should be reviewed periodically.

13. Placeholder Convention

Use obvious development placeholders.

Good:

[CONFIRM SPOTIFY URL]
[CONFIRM RELEASE DATE]
[CONFIRM BENEFICIARY]

Bad:

https://spotify.com/...

with a guessed value.

Never allow fake content to accidentally reach production.