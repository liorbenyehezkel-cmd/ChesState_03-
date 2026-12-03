# סט סקילים ליוטיוב – ChesState

סקילים ל-Claude Code לבניית ערוץ יוטיוב: תסריטים, הוקים, כותרות, תיאורים, SEO ואסטרטגיה.
כל הסקילים נלקחו מגיטהב (רישיון MIT) ונמצאים בתיקייה הזו.

| תיקייה | מקור | מה זה עושה | דורש |
|---|---|---|---|
| `youtube/` | [agricidaniel/claude-youtube](https://github.com/agricidaniel/claude-youtube) @84c3fa6 | הסקיל המרכזי: 14 תתי-סקילים (רשימה למטה) | כלום. YouTube API / DataForSEO אופציונליים |
| `youtube-transcript/` | [michalparkola/tapestry-skills-for-claude-code](https://github.com/michalparkola/tapestry-skills-for-claude-code) @80e1dc5 | מוריד תמלול של כל סרטון (מחקר מתחרים, השראה) | `yt-dlp` (הסקיל מתקין לבד) |
| `uae-video/` | נבנה מהתהליך שלך | **הסקיל שלך**: מהצעת נושא ועד רינדור ב-Remotion, לפי כל חוקי הערוץ. הפעלה: `/uae-video` או "סרטון הבא" | Remotion, edge-tts, ffmpeg, faster-whisper (כמו היום) |
| `youtube-full/` | [zeropointrepo/youtube-skills](https://github.com/zeropointrepo/youtube-skills) @4f7994b | חיפוש ביוטיוב, דפדוף בערוצים ופלייליסטים, תמלולים | מפתח `TRANSCRIPT_API_KEY` (חינם: 100 קרדיטים ב-transcriptapi.com). **אופציונלי** |

## הפקודות של `youtube`

| פקודה | מה היא נותנת |
|---|---|
| `/youtube ideate` | רעיונות לסרטונים מבוססי נתונים |
| `/youtube script` | תסריט מלא שבנוי לשימור צופים |
| `/youtube hook` | 30 השניות הראשונות |
| `/youtube metadata` | כותרת, תיאור, תגיות וצ'קליסט לפני העלאה |
| `/youtube seo` | מחקר מילות מפתח ודירוג |
| `/youtube thumbnail` | בריף לתמונה הממוזערת |
| `/youtube shorts` | התאמה ל-Shorts |
| `/youtube repurpose` | הפיכת סרטון לתכנים לפלטפורמות אחרות |
| `/youtube strategy` · `/youtube calendar` | מיצוב הערוץ ולוח תוכן |
| `/youtube competitor` · `/youtube audit` · `/youtube analyze` · `/youtube monetize` | מתחרים, ביקורת ערוץ, ניתוח נתונים, מונטיזציה |

בפעם הראשונה הסקיל ישאל על נישת הערוץ, גודל הערוץ והמטרה.

## תהליך מומלץ לסרטון

1. `/youtube ideate` ← בחירת רעיון
2. `/youtube script` ← תסריט (אפשר להוסיף את ההנחיות מהפרויקט שלך ב-Claude)
3. `/youtube hook` ← חידוד הפתיחה
4. `/youtube metadata` + `/youtube thumbnail` ← אריזה לפני העלאה
5. `/youtube shorts` / `/youtube repurpose` ← הפצה

## התקנה

הסקילים זמינים אוטומטית כשמריצים `claude` מתוך תיקיית הריפו.
כדי שיהיו זמינים בכל פרויקט:

```bash
cp -r .claude/skills/youtube .claude/skills/youtube-transcript .claude/skills/youtube-full ~/.claude/skills/
```
