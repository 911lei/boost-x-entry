// make.fun Boost X entry: writes POSTS.json contents to /output/entry.txt
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";

const posts = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"));
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JSON.stringify(posts) + "\n", "utf8");
console.log(JSON.stringify(posts));
