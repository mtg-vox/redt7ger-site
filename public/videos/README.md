# Music video thumbnail sources

Live highlights: `dQQHCqoBqwQ` and `k7kYjqeayRo` use `https://i.ytimg.com/vi/{id}/maxresdefault.jpg`.

Static YouTube thumbnail images only; no audio or video downloaded or embedded.

The video IDs and titles in `src/music-videos.json` were verified against YouTube oEmbed metadata. Selection is based on RED T7GER's Music Videos playlist (`PLPB1aJ1lCqhREVgbWipgVx98l4FMcDm1F`) plus the newer In Your Town music video on the artist's Videos tab. The playlist's Myrtle Beach vlog is intentionally excluded.

For every `<video-id>.jpg` in this folder, the source is `https://i.ytimg.com/vi/<video-id>/hqdefault.jpg` (480 × 360). Cards crop the letterboxed thumbnails to 16:9. Local copies avoid external-image loading delays.

The two Life at Red Hat uploads are labeled separately; they are artist-history collaborations linked by the artist's own playlist, not uploads attributed to the RED T7GER channel.
