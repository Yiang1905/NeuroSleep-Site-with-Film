# Concept-film re-cut plan — NeuroSleep

## Audit result (2026-12-06)

File: `video/NeuroSleep-Concept-Film.mp4` — 1920×1080, 24 fps, 92.875 s,
H.264 video + AAC stereo audio (96 kHz, 124.8 kbps), 10.2 MB.

- **Audio**: mean level −18.9 dB, peak −5.0 dB. Silence detection
  (−40 dB threshold) finds only one silent stretch — the final
  89.5–93 s. The track is a continuous music bed with no voiceover and
  no speech pauses.
- **Metadata**: no music title or author tags (only the Lavf encoder
  string). The repository's own buyer brief and `assets.html` already
  state that the music source and licence are unconfirmed.
- **Source project files**: none in the repository (no `.aep`, `.capcut`,
  `.prproj`, `.mlt` or similar). The film exists only as the finished
  render.

**Conclusion: the music source is unconfirmed, so the film as it stands
cannot be exclusively transferred or sold.** The video track itself is
original concept material; only the audio needs replacing.

## Why a re-cut is a 10-minute job, not a rebuild

Because the film has no voiceover and no scene-linked sound effects, the
fix is a straight audio swap: keep the video track byte-for-byte, replace
the audio track with a verified royalty-free piece, fade it out at the
end, and write the attribution into the file metadata. No source project
file is needed for this.

## Replacement music (verified CC BY 4.0)

Primary pick — **"Meditation Impromptu 01" by Kevin MacLeod**
(incompetech.com), CC BY 4.0, ISRC USUAN1100163, 3:32 long:

- Source: <https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100163>
- Slow, calm piano — fits a sleep concept and covers the 92.9 s film
  with room for a fade-out.
- Licence: Creative Commons Attribution 4.0 — free for commercial use,
  including in a transferred asset, as long as the attribution below is
  kept.

Alternative — **"Relaxing Piano Music" by Kevin MacLeod**, CC BY,
ISRC USUAN1500075, same source site. Use it if the primary track's mood
does not fit the final cut.

Attribution text (put it in the video description, in `assets.html` and
in the file metadata):

> "Meditation Impromptu 01" Kevin MacLeod (incompetech.com)
> Licensed under Creative Commons: By Attribution 4.0 License
> http://creativecommons.org/licenses/by/4.0/

## Re-cut commands (ffmpeg)

Run from the repository root. The original film is kept untouched as
`video/NeuroSleep-Concept-Film-ORIGINAL.mp4` for reference.

```bash
# 1. Keep the original audio aside for reference (optional)
ffmpeg -i video/NeuroSleep-Concept-Film.mp4 -vn -c:a copy /tmp/film-orig-audio.m4a

# 2. Prepare the new audio: first 92.875 s of the replacement track,
#    fade out over the last ~5 s, loudness-matched to the original bed
ffmpeg -i "Meditation Impromptu 01.mp3" -t 92.875 \
  -af "afade=t=out:st=88:duration=4.875,loudnorm=I=-16:TP=-1.5:LRA=11" \
  -c:a aac -b:a 192k /tmp/film-new-audio.m4a

# 3. Mux: video untouched, new audio, attribution in the metadata
ffmpeg -i video/NeuroSleep-Concept-Film.mp4 -i /tmp/film-new-audio.m4a \
  -map 0:v -map 1:a -c:v copy -c:a copy \
  -metadata title="NeuroSleep Concept Film" \
  -metadata artist="Kevin MacLeod" \
  -metadata comment="Music: Meditation Impromptu 01 by Kevin MacLeod (incompetech.com), CC BY 4.0" \
  -movflags +faststart video/NeuroSleep-Concept-Film-RECUT.mp4

# 4. Verify: duration ~92.9 s, audio present, video unchanged
ffprobe -v error -show_entries format=duration \
  -show_entries stream=codec_name,width,height,r_frame_rate \
  -of default=noprint_wrappers=1 video/NeuroSleep-Concept-Film-RECUT.mp4
```

After verifying the re-cut (watch it once, check the fade and the
loudness against the original), replace the film:

```bash
mv video/NeuroSleep-Concept-Film.mp4 video/NeuroSleep-Concept-Film-ORIGINAL.mp4
mv video/NeuroSleep-Concept-Film-RECUT.mp4 video/NeuroSleep-Concept-Film.mp4
```

Then update `TRANSFER-TERMS.md` (remove the film exclusion) and
`ASSET-SCHEDULE.md` (film becomes fully transferable), and add the
attribution line to `assets.html`.

## Why this was not executed in this preparation round

The task was to audit and prepare the plan. The music choice is the
owner's (or the buyer's) call, and no source project file exists to
re-open — so the plan above is the executable route, ready to run in
about 10 minutes once a track is chosen. Nothing in the video track
needs to change.

## Executed 2026-12-06

Re-cut completed and verified (video framemd5 identical to the original,
audio replaced, fade-out and loudness checked, full decode clean). The
re-cut is now the canonical `video/NeuroSleep-Concept-Film.mp4`; the
original is kept as `video/NeuroSleep-Concept-Film-ORIGINAL.mp4` for
reference only. TRANSFER-TERMS.md, ASSET-SCHEDULE.md and assets.html
updated accordingly.
