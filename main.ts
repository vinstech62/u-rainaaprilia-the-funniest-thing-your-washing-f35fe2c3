import * as fs from "node:fs";

const LINE: string =
  "The socks tried to unionize. That's why I spin at 1400 rpm. Crowd control.";

// Self-check: fail loudly instead of writing an invalid entry.
if (LINE.length === 0) {
  throw new Error("Entry is empty");
}
if (LINE.length > 280) {
  throw new Error(`Entry is ${LINE.length} characters, max 280`);
}
if (LINE.includes("\n")) {
  throw new Error("Entry must be exactly one line");
}
if (Buffer.from(LINE, "utf8").toString("utf8") !== LINE) {
  throw new Error("Entry is not valid UTF-8");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", LINE, "utf8");
