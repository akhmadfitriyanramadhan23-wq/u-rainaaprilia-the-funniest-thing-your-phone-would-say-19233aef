// Revision: tightened the setup (drained "in four minutes" — the absurd speed
// is the joke's engine), swapped the explanatory "only honest thing left" for
// the punchier "fought back", which also sets up the contradiction of fighting
// back by playing dead. "Silenced" replaces "closed" — more phone-voice.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You charged me to 100% at 2 a.m., then scrolled me to 1% in four minutes, so I fought back: I dimmed my own screen, silenced your 47 unread group chats, and played dead until morning.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
