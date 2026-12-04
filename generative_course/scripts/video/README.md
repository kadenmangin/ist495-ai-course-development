# Lecture video — AI-narrated, fully offline

Generates a narrated slide video for one week, straight from that week's
lecture markdown — no API key, no account, no network call, no system
package install (ffmpeg is a pip-installed binary via `imageio-ffmpeg`).

## Pipeline

1. Parse `course/lectures/week-NN.md`'s "## Slide outline with speaker
   notes" section — each `### N. Title` block becomes one slide; its bullet
   points become both the on-slide text and the narration script.
2. Render each slide as a 1280×720 PNG with Pillow, in the same dark
   palette as the site (`docs/assets/style.css`). Title and body font sizes
   auto-shrink to fit — a dense slide never truncates or overlaps the footer.
3. Synthesize narration per slide with `pyttsx3` (your OS's built-in TTS
   engine — NSSpeechSynthesizer on macOS, SAPI5 on Windows, espeak on Linux).
4. Assemble slide images + narration into an MP4 with `moviepy`, using the
   ffmpeg binary `imageio-ffmpeg` bundles (nothing installed at the OS level).

## Run it

```bash
cd course && source .venv/bin/activate && cd ..
pip install -r scripts/video/requirements.txt
python3 scripts/video/lecture_video.py 1          # any week number with a lecture file
```

Writes to `media/week-01/`:
- `slides/slide-NN.png` — the rendered slide images (committed — small, useful for review)
- `audio/slide-NN.aiff` — per-slide narration (not committed — regenerate any time; see `.gitignore`)
- `week-01-lecture.mp4` — the final video (committed)

Takes a few minutes per week (narration synthesis + video encoding).

## Why this pipeline, not a cloud TTS API

The rest of this course runs with no external accounts and no API keys
(labs are stdlib + pytest; the site needs no server; the inbox agent makes
no network call). A cloud TTS service (ElevenLabs, OpenAI, etc.) would give
more natural-sounding narration but breaks that pattern and adds a recurring
cost per minute of audio. `pyttsx3` is less natural-sounding — genuinely
robotic on some platforms — but it's free, offline, and consistent with
everything else in this repo. Swapping in a cloud provider later only
requires replacing the `narrate()` function in `lecture_video.py`.

## Extending to another week

Nothing is Week-1-specific. Run `python3 scripts/video/lecture_video.py N`
for any week that has a `course/lectures/week-NN.md` with a "Slide outline
with speaker notes" section (every week does).


## The 60-minute lecture videos (scripts, scenes, narration)

Every lecture except the midterm exam session has a production script in
`course/lectures/scripts/` (`week-NN-a-script.md`). `scripts/site/script_tools.py` checks it
(word budget, scene lengths, structure, narration hygiene) and generates, next to it:

| File | Use |
|---|---|
| `week-NN-a-scenes.json` | Every scene as data: start and end times, visual type, visual, motion, avatar, caption notes, narration, transition, and for pause scenes the question, countdown and reveal. An agent or workflow can iterate this list. |
| `week-NN-a-narration.txt` | Narration only, one scene per paragraph, blank line between scenes. Each scene is at most 1,200 characters so it can be pasted into an avatar or text-to-speech tool on its own. |
| `media/week-NN/week-NN-a.vtt` | **Placeholder-timing** captions generated from word counts. Regenerate from the final audio before publishing. |

### Using HeyGen (or another avatar tool)

1. Open `week-NN-a-scenes.json` (or the script page on the site). For each scene, paste `narration`
   into the tool, choose the layout named in `avatar` (full-screen presenter, picture-in-picture, or
   voice-only over visuals), and build the visual described in `visual` and `motion` from the diagrams
   and widgets named in the script's `ASSETS NEEDED` list (diagrams are in `course/lectures/diagrams/`;
   widgets can be screen-recorded from the site).
2. For `pause` scenes, show `question`, run a silent countdown of `pause_sec` seconds, then show `reveal`.
3. Export one MP4 per lecture and save it as `media/week-NN/week-NN-a-lecture.mp4`. The next
   `python3 scripts/site/build_pages.py` copies it to the site and replaces the "Video coming soon"
   panel with a player (using `media/week-NN/week-NN-a.vtt` as captions if present).

### Captions

The `.vtt` files are placeholders (their first line says `placeholder timing`). When the final audio
exists, generate real captions from it with any speech-to-text tool that outputs WebVTT and save them over
`media/week-NN/week-NN-a.vtt`. `script_tools.py` only rewrites a `.vtt` that still says `placeholder timing`,
so real captions are never overwritten; to regenerate a placeholder, delete the file first.

### Offline draft video

`python3 scripts/video/lecture_video.py 1a` builds a quick draft (slide cards plus system text-to-speech)
from the scenes JSON; add `--dry-run` to list scenes and runtime without making anything. It writes the same
`week-01-a-lecture.mp4` path the site looks for, so use it only for a draft. The original single-week
command (`python3 scripts/video/lecture_video.py 1`) still works against the archived slide outlines in
`course/legacy/lectures/`.
