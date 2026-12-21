import { mkdirSync, writeFileSync } from "node:fs";

class SnoozePlea {
  private readonly line =
    "Five more minutes, please — my dream just promoted me, and quitting before the corner office would look terrible on my résumé.";

  render(): string {
    if (this.line.length > 200) throw new Error("plea over the 200-character gate");
    return this.line;
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", new SnoozePlea().render() + "\n", "utf8");
