# Wilson's America Today

A one-period history lab for the Progressivism unit. Compelling question: **Progress for whom?**

Students do six everyday things on a phone today (shop, get paid, finance a car, answer a union text, watch a price jump, apply for a federal internship). Each tap jumps the room back to the same spot in 1913, where six cards explain one of Woodrow Wilson's reforms. Students then decide as themselves and as the government, and print a receipt of their choices.

| Page | What it is |
| --- | --- |
| `index.html` | The map: student name, six station tiles, progress |
| `station.html?s=<id>` | One station (`shopnow`, `payday`, `mybank`, `workerhub`, `imports`, `leftout`) |
| `receipt.html` | Printable receipt (print or save as PDF) |
| `teacher.html` | Teacher guide: every card, option, result and discussion question |

All text lives in `js/data.js`. Object positions for each room are in `js/slots.js`. Art is in `assets/<station>/`: `now-room.jpg` and `old-room.jpg` are the empty rooms, and each table object has four frames (`A0.png` today to `A3.png` 1913) that flip as the sunbeam passes.

Static site, no build step and no server. Progress saves in the browser's localStorage only. Art was generated in Google Flow with Nano Banana.

## Handouts

`handouts/` holds the print materials in Classroom Print Style: a one-page background reading on Wilson, the 3-page lab worksheet (students fill it in as they play), and its key. Rebuild with `python3 handouts/source/build.py OUTDIR` then `node handouts/source/render.js IN.html OUT.pdf` (needs `bundle.css` and `lab.json` beside build.py).
