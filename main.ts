// One funny line, no theme attached: a suitcase that refuses to hear
// that there is no holiday this year. It packed itself anyway.
// Optimism: the suitcase has it, the owner does not.
import { mkdirSync, writeFileSync } from "node:fs";

class OneLiner {
  private readonly text: string;
  constructor(text: string) {
    this.text = text;
  }
  get(): string {
    return this.text;
  }
}

const entry = new OneLiner(
  "I told my suitcase we weren't going on holiday this year, and it packed itself anyway, out of pure optimism."
);
const line = entry.get();

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
