// thinking: Scaffold only for boost-x-daily-20261218-2000. The real
// entry is the user's own verified posts on X; POSTS.json starts
// empty and links are added only after posting and verification
// (date, quote binding to distinct pool posts, like in place).
// No placeholder is ever submitted.
// thinking_revised: Empty posts is a valid local self-test state
// (posts: 0) but never a submittable entry; output is a verbatim
// copy so what was verified is exactly what gets judged.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(readFileSync(join(here, "POSTS.json"), "utf8"));
if (!data || !Array.isArray(data.posts)) {
  throw new Error("POSTS.json must contain a posts array");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/posts.json", JSON.stringify({ posts: data.posts }, null, 2) + "\n", "utf8");
console.log(`posts: ${data.posts.length}`);
