// Local equivalent of the GitHub Pages workflow: builds the static site into out/
// (temporarily moving the server-only /api route aside).
import { execSync } from "node:child_process";
import { existsSync, renameSync } from "node:fs";

const api = "app/api";
const parked = ".api-parked";
if (existsSync(api)) renameSync(api, parked);
try {
  execSync("npx next build", { stdio: "inherit", env: { ...process.env, GITHUB_PAGES: "1" } });
} finally {
  if (existsSync(parked)) renameSync(parked, api);
}
