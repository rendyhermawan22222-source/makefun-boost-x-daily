// main.ts — entry program for "Boost make.fun's newest posts on X"
// (boost-x-daily-20261129-0000).
//
// The entry itself is four posts on X, each quoting a different post from
// @makefunai's pool. This program's only job is to hand their addresses to
// the house: it reads POSTS.json from the repository root, checks that it
// holds 1 to 4 well-formed X post addresses, and copies it to the output
// directory as /output/POSTS.json.
//
// Runs on Node 22 with the standard library only; it needs no network and
// no environment secrets.
//
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const sourcePath = join(botDir, "POSTS.json");
const targetPath = join(outputDir, "POSTS.json");

// An X post address as X's Share button gives it: the handle, /status/ and
// the post's numeric id, on x.com or twitter.com (with or without www.).
const POST_URL = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/\d+$/;

const parsed: unknown = JSON.parse(readFileSync(sourcePath, "utf8"));

if (typeof parsed !== "object" || parsed === null || !Array.isArray((parsed as { posts?: unknown }).posts)) {
  throw new Error('POSTS.json must be an object with a "posts" array');
}

const posts = (parsed as { posts: unknown[] }).posts;

if (posts.length < 1 || posts.length > 4) {
  throw new Error(`POSTS.json must list 1 to 4 posts, found ${posts.length}`);
}

for (const url of posts) {
  if (typeof url !== "string" || !POST_URL.test(url)) {
    throw new Error(`Not a valid X post address: ${String(url)}`);
  }
}

// The house reads the posts themselves from X, so nothing else is
// written here: no counts, no captions, no commentary. POSTS.json is the
// whole hand-in, copied byte for byte.
mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, targetPath);

console.log(`Copied POSTS.json (${posts.length} post${posts.length === 1 ? "" : "s"}) to ${targetPath}`);
