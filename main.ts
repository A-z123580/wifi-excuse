// Outputs the one-line excuse. Grader contract: write /output/<id>.out
// matching the only file in /input; fall back to stdout locally.
import { readdirSync, mkdirSync, writeFileSync } from "node:fs";
const line = "Sorry, I panicked when 47 devices asked for updates at once, so I dropped your call and pretended it was a firmware feature.";
try {
  const inputs = readdirSync("/input").filter((f) => f.endsWith(".in"));
  if (inputs.length) {
    mkdirSync("/output", { recursive: true });
    for (const f of inputs) writeFileSync("/output/" + f.replace(/\.in$/, ".out"), line + "\n");
  } else console.log(line);
} catch { console.log(line); }
