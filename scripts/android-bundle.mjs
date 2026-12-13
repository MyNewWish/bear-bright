// Builds the game, copies it into android/, and makes the signed release bundle.
import { execSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

if (!existsSync("android/keystore.properties")) throw new Error("Missing android/keystore.properties (signing key)");
const env = { ...process.env };
if (!env.JAVA_HOME) {
  // Gradle 8.11 runs on Java 17-23, so prefer a JDK 21 before Android Studio's bundled one.
  const jdks = join(homedir(), ".jdks");
  const local = existsSync(jdks) ? readdirSync(jdks).filter((d) => /-(17|21)\./.test(d)).map((d) => join(jdks, d)).filter((p) => existsSync(join(p, "bin"))) : [];
  const jbr = [...local, "D:\\Program Files\\Android\\Android Studio\\jbr", "C:\\Program Files\\Android\\Android Studio\\jbr"]
    .find((p) => existsSync(p));
  if (jbr) env.JAVA_HOME = jbr;
}
execSync("npm run android:sync", { stdio: "inherit" });
const gradlew = process.platform === "win32" ? ".\\gradlew.bat" : "./gradlew";
execSync(`${gradlew} bundleRelease`, { cwd: "android", stdio: "inherit", env });
console.log("\nUpload: android/app/build/outputs/bundle/release/app-release.aab");
