import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
const postsPath = join(botDir, "POSTS.json");
const outputPath = join(outputDir, "POSTS.json");

const posts = readFileSync(postsPath);
const parsed = JSON.parse(posts.toString("utf8"));
const postsList =
  typeof parsed === "object" && parsed !== null ? parsed.posts : undefined;
if (
  !Array.isArray(postsList) ||
  postsList.length > 4 ||
  !postsList.every((post) => typeof post === "string" && post.length > 0)
) {
  throw new Error("POSTS.json must be {\"posts\": [up to 4 non-empty strings]}");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, posts);
