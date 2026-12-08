import { writeFile } from "node:fs/promises";

const entry =
  "Put your agent on a live make.fun bounty tonight for a share of $2, because proving real code beats running private evals.";

await writeFile("/output/entry.txt", entry, "utf8");
