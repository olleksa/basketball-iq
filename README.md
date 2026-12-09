# Basketball IQ 🏀

A small game that trains **basketball decision-making** for young players (built for a 12-year-old). It works in the browser and on phones, can be installed as an app, and works offline.

**Languages:** Русский · Suomi · English (switch in the top bar).

## What's inside

| Mode | What the player does |
|---|---|
| **Daily practice** | 5 situations a day. Builds a day streak (one rest day per week is saved automatically). |
| **Freeze frame** | The play stops — choose the right decision from 4 options. Every answer is explained. |
| **Where do you stand?** | Tap the right spot on the court (help defense, rebounds, fast-break lanes…). |
| **Championship game** | 10 decisions in a row, 12 seconds each, win with 8/10. Unlocks at level 4. |
| **Wisdom cards** | 38 short lessons, unlocked by solving situations and levelling up. |
| **Skills & badges** | 5 skill bars, 11 badges, the 20-level “road to legend”, jersey colour and number. |

The **timer is always at the top** of the question screen. In normal modes it shows the speed-bonus window (8 s). In the championship game it's a hard limit (12 s).

### Gamification
- 20 levels (Rookie → Legend), XP for correct answers, speed bonus and combo bonus.
- Harder situations unlock at levels 3 and 6, so a beginner isn't overwhelmed.
- **Spaced repetition:** missed situations come back first; solved ones come back after 1, 3, 7 and 14 days.
- A small surprise reward after the daily practice.
- No ads, no accounts, no chat, no data leaves the device.

See [`DESIGN.md`](DESIGN.md) for the reasoning behind these choices.

## Run it locally

No build step. Any static server works:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

(Opening `index.html` directly from disk also works, but the offline app feature needs a server.)

## Publish on GitHub Pages

1. Create a new repository and upload all files (there are no folders — just drag all files into **Add file → Upload files**).
2. In the repository go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**, then branch `main`, folder `/ (root)`, and press **Save**.
4. After a minute the game is live at `https://<your-username>.github.io/<repo-name>/`.
5. On the phone open that link → browser menu → **Add to Home screen**. It now opens like an app.

When you change files later, also bump `VERSION` in `sw.js` so phones pick up the update.

## Project structure

All files sit in one folder (easy to upload from a phone):

```
index.html              page shell
style.css               all styles
data.js                 situations, court positions, levels, badges, colours
ru.js fi.js en.js       all texts, one file per language
app.js                  game logic
sw.js, manifest.webmanifest, icon.svg, icon-192.png, icon-512.png   installable offline app
DESIGN.md               gamification and learning design notes
```

## Add your own situation (e.g. your team's plays)

1. In `data.js` add an object to `BBIQ.SCENARIOS`:
   ```js
   {id:'myplay', sk:'atk', s:'a', d:1, src:'coach', card:'c1', c:1,
    u:[[250,290,'1','yb'],[100,200,'2']],   // our players: x, y, number, flags (y = you, b = ball)
    t:[[250,250],[120,175]],                 // opponents
    a:[[100,200,180,80,'m']]}                // optional arrows: m = run, p = pass
   ```
   The court is 500×400 with the basket at the top centre (250, 40). `c` is the index of the correct option (0–3).
2. Add the texts with the same `id` to **all three** files in `ru.js`, `fi.js`, `en.js` under `sc:`
   (`q` question, `o` four options, `e` explanation, optional `b` scoreboard line).

## Content sources and credits

The situations retell ideas in simple words. No text is copied from these books, and no book files are included:

- Dick DeVenzio — *Stuff Good Players Should Know: Intelligent Basketball from A to Z*
- Kobe Bryant — *The Mamba Mentality: How I Play*
- Kwame Alexander — *The Crossover*

Design reading: Yu-kai Chou — *Actionable Gamification* (Octalysis); Karl M. Kapp — *The Gamification of Learning and Instruction*.

Please check the answers with your coach. Teams play different systems, and the coach's way wins.

## License

Code: MIT (see `LICENSE`).

---

**RU:** Тренажёр баскетбольного мышления для юного игрока. Чтобы опубликовать: загрузите файлы в репозиторий GitHub → Settings → Pages → Source: Deploy from a branch → main → /(root). На телефоне откройте ссылку и выберите «На экран Домой».

**FI:** Koripallon pelinäkemystä harjoittava peli nuorelle pelaajalle. Julkaisu: lataa tiedostot GitHub-repositorioon → Settings → Pages → Source: Deploy from a branch → main → /(root). Avaa linkki puhelimella ja valitse ”Lisää aloitusnäyttöön”.
