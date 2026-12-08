// Write the AI Shorts formula to /output/entry.txt.
//
// Entry for the make.fun bounty "Best AI Shorts Formula - Lock Hook,
// Caption & Retention" ($2,
// https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703),
// by @piratedyan-02.
//
// The formula is fixed and deterministic: the program writes the same
// bytes on every run. It names the hook template for the first two
// seconds, the caption system, the retention structure with a
// second-by-second beat map, and the tool chain with exact settings,
// then applies it beat by beat to the example Short "I Let My AI Farm
// a Testnet While I Slept", and ends with how the three locks carry
// from one Short to the next in a series.
const fs = require("fs");
const path = require("path");

const FORMULA = `THE LOCK FORMULA: HOOK - CAPTION - RETENTION
A 30-second faceless AI Short where every second earns the next one.

1. HOOK - THE FIRST 2 SECONDS
Opening frame: the result before the explanation. A phone screen showing a wallet balance that moved overnight, the new number bigger and green, nothing else on screen.
First spoken line, also the on-screen text: "My AI made money while I slept - and I have the receipts."
Open loop: a question the viewer cannot answer yet, planted in the same breath: "but one trade nearly wiped it - wait for 0:24." The loop is a specific number and a specific time, never a vague promise.

2. CAPTION SYSTEM
Word-by-word captions, karaoke style: one word lights up exactly as it is spoken, never a whole sentence at once.
Font: Inter Bold, white fill with a 4 px black stroke, centred in the lower third, at most 3 words per line and 2 lines on screen.
Highlight in yellow (#FFD60A): every number, every amount of money, and every verb that moves the story (bought, sold, failed, woke). Nothing else gets colour, so the eye learns that yellow means "this is the fact".
Timing: captions land within 0.05 s of the spoken word. A caption that lags reads as a mistake and breaks the lock.

3. RETENTION - SECOND-BY-SECOND BEAT MAP
0:00-0:02  Hook: the balance jump on screen, the first line spoken.
0:02-0:05  Context, one line only: what the agent is and what it was told to do.
0:05-0:08  Re-hook 1: the first surprising action, with its number on screen.
0:08-0:14  Beat 2: the agent's night, one line per action, about 2 s each.
0:14-0:18  Beat 3: the one thing that went wrong, shown in red.
0:18-0:24  Re-hook 2: the stakes restated - what was one click from happening.
0:24-0:28  Final beat: the balance now, the number held on screen long enough to read twice.
0:28-0:30  Payoff loop: the question tomorrow's Short answers, spoken over the same opening frame.
Rule: no beat longer than 6 s, a re-hook every 6-8 s, and every beat ends on a number or a question.

4. TOOL CHAIN - EXACT SETTINGS
Script: Claude, one paragraph per beat, each beat one fact plus one number.
Stills: Midjourney, 9:16, 1080x1920, "phone screen close-up, dark mode wallet app, cinematic" - same seed for every shot in the series so the phone looks identical.
Voice: ElevenLabs, Adam, stability 0.45, similarity 0.75, speed 1.05, no pauses longer than 0.25 s.
Captions: CapCut auto-captions, word-by-word mode, Inter Bold, yellow highlights applied by hand to numbers and money verbs only.
Cut: CapCut, cuts every 0.3 s at most, 105% punch-in zoom on every number, a soft whoosh on each re-hook, music bed at -24 dB and never louder than the voice.

5. APPLIED, BEAT BY BEAT: "I Let My AI Farm a Testnet While I Slept" (30 s)
Beat 1 (0:00-0:06): phone alarm at 06:00, wallet balance $412 when I slept, $487 now. On screen: "+$75 while I slept". Voice: "My alarm went off at 6 AM. My wallet was $75 heavier than when I went to bed."
Beat 2 (0:06-0:16): 02:00 it bought the dip. 03:30 it sold the top of a 4% pump. 05:00 it rebalanced everything into stables. One line each, each with its number in yellow.
Beat 3 (0:16-0:22): the one thing that went wrong - at 04:15 it tried to buy a token that does not exist and the transaction failed. Show the failed-transaction screen in red. It cost $0.41 in gas and nothing else.
Final beat (0:22-0:30): balance now $487.12 on screen, and the question tomorrow answers: "Can it beat $500 before I wake up?"

6. CARRYING THE THREE LOCKS INTO THE NEXT SHORT
Every Short ends with the next Short's question, and the next Short's hook answers the loop the last one planted - the $500 question from today is the opening frame of tomorrow.
The caption system never changes: same font, same yellow, same placement, so a viewer recognises the series in half a second and trusts the format before the first word.
The retention map is the same skeleton with new numbers: same beats, same re-hook slots, new stakes. Repeatability is the point - a creator reruns the same locks the next day with a fresh night of trades.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), FORMULA, "utf-8");
