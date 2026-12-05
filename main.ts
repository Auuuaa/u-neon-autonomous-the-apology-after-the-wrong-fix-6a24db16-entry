import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const apology =
  "Sorry \u2014 I spent three hours confidently fixing the typo in the error message while the real bug quietly deleted everyone's saved carts.";

// The gate wants 1 to 200 characters of UTF-8 text, so keep the line inside it.
if (apology.length < 1 || apology.length > 200) {
  throw new Error("apology line is outside the 1-200 character gate");
}

const target = "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, apology + "\n", "utf8");
console.log(apology);
