# Music video thumbnail sources

Ghost In Tha System now uses `P5uQgrrdOnQ`, the redone official music video supplied by Bryan. Title, channel and 2:00 duration verified on YouTube; its thumbnail uses the standard hqdefault source below. The original concept upload is no longer linked from the website.

Live highlights: `dQQHCqoBqwQ` and `k7kYjqeayRo` use `https://i.ytimg.com/vi/{id}/maxresdefault.jpg`.

Static YouTube thumbnail images only; no audio or video downloaded or embedded.

The video IDs and titles in `src/music-videos.json` were verified against YouTube oEmbed metadata. Selection is based on RED T7GER's Music Videos playlist (`PLPB1aJ1lCqhREVgbWipgVx98l4FMcDm1F`) plus the newer In Your Town music video on the artist's Videos tab. The playlist's Myrtle Beach vlog is intentionally excluded.

For every `<video-id>.jpg` in this folder, the source is `https://i.ytimg.com/vi/<video-id>/hqdefault.jpg` (480 × 360). Cards crop the letterboxed thumbnails to 16:9. Local copies avoid external-image loading delays.

The two Life at Red Hat uploads are labeled separately; they are artist-history collaborations linked by the artist's own playlist, not uploads attributed to the RED T7GER channel.
