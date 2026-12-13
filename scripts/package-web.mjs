// Zips dist/ into release/bear-bright-web.zip for HTML5 portals (itch.io etc.).
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, existsSync } from "node:fs";
import { resolve } from "node:path";

if (!existsSync("dist/index.html")) throw new Error("Run npm run build first");
mkdirSync("release", { recursive: true });
const out = resolve("release/bear-bright-web.zip");
rmSync(out, { force: true });
if (process.platform === "win32") {
  // Windows' bsdtar writes real zip files; Git Bash's GNU tar does not.
  const tar = `${process.env.SystemRoot ?? "C:\\Windows"}\\System32\\tar.exe`;
  execFileSync(tar, ["--format", "zip", "-cf", out, "*"], { cwd: "dist", stdio: "inherit" });
} else {
  execFileSync("zip", ["-qr", out, "."], { cwd: "dist", stdio: "inherit" });
}
console.log(`Wrote ${out}`);
