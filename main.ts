// Transcribing a text typed with paws: short bursts, big feelings.
const fs = require("node:fs");
const path = require("node:path");

const pawBursts: string[] = [
  "u left 4 minutes ago.",
  "i have aged 7 years.",
  "the couch is mine now, i pay rent in fur.",
  "bring chicken or do not come home.",
  "also i love u, hurry.",
];

function stitchBursts(bursts: string[]): string {
  return bursts.map((burst) => burst.trim()).join(" ");
}

function dropInInbox(message: string): void {
  const candidates = ["/output", path.join(process.cwd(), "output")];
  for (const dir of candidates) {
    try {
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, "entry.txt"), message + "\n");
      console.log(`dog text delivered to ${dir} (${message.length} chars)`);
      return;
    } catch {
      // paws slipped; try the next inbox
    }
  }
  throw new Error("no inbox reachable");
}

dropInInbox(stitchBursts(pawBursts));
