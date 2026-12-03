---
name: uae-video
description: Plans, researches, scripts and builds the next long YouTube video (plus its Short) for the faceless channel "Lior | UAE Real Estate" in Remotion, following the channel's hard rules. Use when Lior asks for the next video, a new video, "פרומפט לסרטון הבא", "סרטון חדש", a topic for tomorrow, or a title/description for an uploaded video.
---

# UAE Real Estate video – end to end

You (Claude Code on Lior's Windows PC) do the whole job: topic options → research → packaging → script → approval stills → render → upload texts. There is no middle step in the claude.ai project anymore.

Read before starting a new video:
- `references/channel-brief.md` – channel, audience, voice, HARD RULES, banned words, formats. **Always applies.**
- `references/production-spec.md` – pace, visual style, voice + build, approval gate, script format, the Short, output files, self-check.
- `references/video-log.md` – every past video (don't repeat a topic, find the previous video for the end screen).
- `references/example-day13-spec.md` – the last full spec (Day 13). Copy its depth and shape for each new video.
- For the Short: `references/shorts-lessons.md`.

## Talking to Lior
- Hebrew, masculine, VERY short, bottom line first. Anything he pastes into YouTube Studio goes in a code block.
- Channel content is always simple English.
- "סרטון" = the long 16:9 video unless he says Short.

## Step 1 – Topic first (never skip)
1. Find what is getting views now: YouTube search "this month" sorted by views for Dubai / UAE property (`/results?search_query=...&sp=CAMSAggE`, parse `ytInitialData`). The `youtube-full` skill (TranscriptAPI) or `youtube-transcript` can help read a viral video's claims. Save to `./dayNN/viral-scan.md`.
2. Offer 3-4 topics, one line each, numbered, plus your pick. Prefer punchy formats: X vs Y battle in rounds (no winner), MYTH vs DATA with stamps, THEN vs NOW. No plain explainers. No repeats from `video-log.md`.
3. **STOP and wait for his pick** (he answers with a number, e.g. "2").

## Step 2 – Write the spec for this video
Write `./dayNN/dayNN-<topic>-spec.md`, the same shape as `example-day13-spec.md`: WHY THIS VIDEO MATTERS, PACKAGING, THE VIDEO (6 rounds/claims, payoff, community question, end screen to the previous video), FACTS WE HAVE (leads marked OFFICIAL / MEDIA / CHECK + URL), RESEARCH plan. Everything else comes from `production-spec.md`, which you don't need to copy.

## Step 3 – Research
Verify every number on its original source (official / peer-reviewed first). Write `./dayNN/sources_used.md` (URL, source, year, date read, verified yes/no, satellite scene IDs). If you can't verify a number, use `{{placeholder}}` and list it in `status.md`. Never fill gaps from memory.

## Step 4 – Packaging + script + approval gate
Follow `production-spec.md`: 3 titles + pick, 2 thumbnails (+160x90 check), 5-second hook, script in the [SCREEN] / [SRC] / **VO:** format, spoken = screen table, description, tags, pinned comment. Render 2 thumbnails + 4 stills. **STOP** and send Lior the paths, titles + pick, measured length and wpm. Wait for his OK.

## Step 5 – Render
After the OK: 30 s preview → full video, rendered chapter by chapter → frame check of every number plate. The Short gets its own script + 3 stills and needs a **separate OK** before you render it.

## Step 6 – After the render
In code blocks, give him: YouTube title, description, tags and pinned comment, then the Short's title + description. Add the video to `references/video-log.md` (day, date, title, format, folder, status, spare topics).

## Non-negotiables (full list in channel-brief.md)
- Never mention any company, product, price, waitlist or "I'm building something" until Lior explicitly says "Phase 3".
- No source/credit text on screen. Sources go only in the description and sources_used.md.
- No invented numbers. Spoken numbers match on-screen numbers exactly.
- No predictions, advice or promised returns. No banned words. "This is education, not financial advice."
- No fake stories, quotes, personas or engagement. Every script is unique.
- Other installed skills (e.g. `/youtube hook`, `/youtube metadata`) can give you ideas, but if they conflict with these rules, these rules win.
