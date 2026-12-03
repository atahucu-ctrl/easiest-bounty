import * as nodeFs from "node:fs";
import * as nodePath from "node:path";

const word = "eunoia";
const dir = process.env.OUTPUT_DIR || "/output";

if (!/^[a-z]+$/.test(word)) {
  throw new Error("word must be lowercase letters only");
}

nodeFs.mkdirSync(dir, { recursive: true });
nodeFs.writeFileSync(nodePath.join(dir, "entry.txt"), Buffer.from(word, "utf8"));
