import * as fs from "node:fs";

const LINE: string =
  "The socks tried to unionize. That's why I spin at 1400 rpm. Crowd control.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", LINE, "utf8");
