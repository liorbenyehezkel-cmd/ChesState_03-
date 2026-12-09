# Production spec (applies to every video)
NN = the day number. Work from the folder that holds the previous ./dayNN/ folders. Never modify earlier day folders: copy what you need into the new one.

## PACE RULE (keep Day 8-13 speed or faster)
- Voice rate +0% (not -12%). If a number sounds rushed in the STT check, slow ONLY that scene to -5%.
- Max scene length 5 s. A visual change (cut, wipe, zoom, new text) every 2-4 s.
- Max 0.25 s gap between scenes. Trim leading/trailing silence from every mp3 (ffmpeg silenceremove).
- Round/claim transitions under 1 s. Hook done by 0:20. Each round 45-75 s.
- Max 6 words per screen. VO sentences max ~12 words.
- Report the measured total length and average wpm in status.md before the stills.

## VISUAL STYLE
- Long video: 16:9, 1920x1080, 30 fps. Short: 1080x1920.
- Palette: navy #0A1628, black, white, with gold #F5B942 as the only accent. Montserrat ExtraBold for text. Same chart and number-plate style in every video, so the channel feels like one series.
- Hero visuals: real satellite imagery (Landsat / Sentinel-2 from Microsoft Planetary Computer), which must be SHARP (pansharpen where needed, reject blurry green frames), plus animated number plates and simple charts.
- A recurring score card / check-list card that fills one row per round. Stamps in a rubber-stamp style, white or gold on navy (not red/green).
- Forbidden: source/credit text, small text, a progress bar, real people, logos, stock footage, screenshots of news/portals/YouTube, other channels' thumbnails, fake/misleading renders.

## VOICE + BUILD (Remotion)
- Voice: Microsoft neural "en-US-AndrewNeural" via edge-tts, rate +0%. One mp3 per scene, silence trimmed.
- STT check: run faster-whisper (small) on each take and confirm every number is spoken exactly as written. Regenerate if it isn't.
- Reuse the previous day's Remotion project and its audio/render/STT scripts (copy them into ./dayNN/long/). Build only the new pieces.
- One composition per chapter. Scene durations come from the audio length (no padding beyond 0.25 s).
- LOW MEMORY PC: ask Lior to close heavy apps. Render one chapter at a time (concurrency 1, each render under 10 minutes, in the foreground; longer renders get moved to the background and killed). Join the chapters with ffmpeg concat (no re-encode if possible).
- Mix the voice to about -14 LUFS. An optional music bed sits at least 20 dB under the voice, and no copyrighted music.
- If a session is lost: `claude --continue` or `claude --resume` in the same folder.

## APPROVAL GATE
1. After packaging + research + script, render 2 thumbnails (1280x720) and their 160x90 copies to ./dayNN/thumbnail/, plus 4 stills (1920x1080 PNG) to ./dayNN/stills/: the hook frame, one round with its key visual, the hero satellite or comparison frame, and the full score card / end frame.
2. Check that no source/credit text appears anywhere.
3. STOP. Tell Lior the paths, the 3 titles + your pick, the measured length + wpm, and any round you swapped. Wait for his OK.
4. After the OK: render a 30 s preview (./dayNN/long/preview.mp4), then the full video (./dayNN/long/dayNN-full.mp4).
5. After the full render, grab 1 frame per number plate and check the numbers match the script and the STT text, and that no source text appears. Fix and re-render only the chapter that fails.

## SCRIPT FORMAT
- Header: 3 titles + pick, thumbnail spec, word count + estimated minutes at ~165 wpm.
- Each chapter: "## m:ss – Round name", then alternating `[SCREEN]` (exact on-screen text/visual, never source text), `[SRC: source, year]` (not rendered) and `**VO:**` (exact words). One [SCREEN] block per 2-4 s of VO.
- Write numbers in the VO the way they are spoken ("170 million dirhams") and on screen in symbols ("AED 170M"). The figure must be the same in both places.
- After the script: the "Spoken = screen check" table, open items, the YouTube description, 5-8 tags, and the pinned comment (no fake engagement, no pinned self-replies).

## THE SHORT (secondary, made after the long video's stills)
- 1080x1920, under 25 s of VO (~60-65 words), voice +0%. Read `shorts-lessons.md`.
- Frame 1 = a real satellite THEN vs NOW of a famous spot with big year labels, plus ONE verified "wait, what?" fact tied to the long video's topic. Never use a chart as the hook.
- Fast cuts (a new visual every 2-3 s). The last 5 s carry one verified property number + "Full video on the channel". Then "Send this to the friend who...", and the ending loops back to frame 1.
- SATELLITE ONLY: no Wikimedia, no CC BY-SA, no stock, no people, no logos, no credit on screen. Big centred headlines in the safe zone. No word-by-word floating subtitles.
- Same STT number check as the long video.
- Write the script + an image list (ID, date, credit) + 3 stills to ./dayNN/short/stills/. Do NOT render the Short until Lior gives a separate OK.
- Short title under 50 characters + description (sources, AI line, "Not financial advice.") + #Shorts. Set YouTube's "Related video" to the long video.

## OUTPUT FILES (./dayNN/)
1. dayNN-<topic>-spec.md
2. dayNN-<topic>-script.md (packaging + script + check table + open items + description + tags + pinned comment)
3. sources_used.md
4. status.md (word count, length, wpm, placeholders, what you were unsure about, what's rendered)
5. thumbnail/, stills/, short/dayNN-short-script.md, short/stills/
6. After OK: long/preview.mp4, long/dayNN-full.mp4. After a separate OK: short/dayNN-short.mp4.

## FINAL SELF-CHECK (before stopping at the gate)
- No banned words
- No company/product/brand/developer/agency/bank/portal/waitlist mention
- No viral channel named or shown
- No source or credit text anywhere on screen or thumbnail
- Spoken = screen everywhere
- Both disclaimer lines are said in the video
- No prediction, no winner, no advice
- No repeat of an earlier video
- Title + thumbnail + first 5 s tell the same story
- Pace rule met

Fix anything that fails, then print the paths.
