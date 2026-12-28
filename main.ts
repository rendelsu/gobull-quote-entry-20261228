// GoBull Quote entry (make.fun, Node 22, standard library only).
// The entry is the X post itself: a quote of the GoBull.ai waitlist post carrying
// @GoBull_AI, our play code, and an original poster made in the build session
// (make_poster.py -> gobull-waitlist.png). This program copies POST.json from the
// repository root to /output/POST.json, where the gate reads the post address.
// Outside the grader, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for
// /bot and /output.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

process.umask(0o022);

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const POST_PATH = join(BOT_DIR, 'POST.json');

let post;
try {
  post = JSON.parse(readFileSync(POST_PATH, 'utf8'));
} catch (err) {
  console.error('POST.json could not be read from ' + BOT_DIR + ': ' + err.message);
  process.exit(1);
}

const url = post && typeof post.url === 'string' ? post.url : '';
const POST_URL = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15}\/status|i\/web\/status)\/\d+([?#].*)?$/;
if (!POST_URL.test(url)) {
  console.error('POST.json url is not an X post address: ' + JSON.stringify(url));
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true, mode: 0o755 });
try {
  copyFileSync(POST_PATH, join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error('POST.json could not be copied to ' + OUTPUT_DIR + ': ' + err.message);
  process.exit(1);
}
console.log('POST.json copied to ' + join(OUTPUT_DIR, 'POST.json') + ' (' + url + ')');
