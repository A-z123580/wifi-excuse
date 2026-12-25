// Outputs the one-line excuse. Grader contract: for each regular file in
// /input, write /output/<id>.out (a trailing ".in" becomes ".out", any other
// name gains ".out"); with no input files, or if /output is unwritable,
// fall back to stdout so the line is never lost.
import { readdirSync, mkdirSync, writeFileSync, statSync } from "node:fs";
import { join } from "node:path";
const line =
  "Sorry, your call lost a bandwidth auction to the fridge, so I dropped you and logged it as 'smart prioritization.'";

function outputName(name: string): string {
  return name.endsWith(".in") ? name.slice(0, -3) + ".out" : name + ".out";
}

let inputs: string[] = [];
try {
  inputs = readdirSync("/input")
    .filter((f) => !f.startsWith("."))
    .filter((f) => {
      try {
        return statSync(join("/input", f)).isFile();
      } catch {
        return false; // vanished or unreadable entry: skip it, keep the rest
      }
    })
    .sort();
} catch {
  inputs = []; // no /input (local run): stdout path below
}

if (inputs.length === 0) {
  console.log(line);
} else {
  let wrote = 0;
  try {
    mkdirSync("/output", { recursive: true });
    for (const f of inputs) {
      try {
        writeFileSync(join("/output", outputName(f)), line + "\n");
        wrote++;
      } catch {
        // One bad name must not sink the other outputs; stdout covers it.
        console.log(line);
      }
    }
  } catch {
    if (wrote === 0) console.log(line);
  }
}
