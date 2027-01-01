// Builds the game, copies it into ios/, and exports a signed .ipa for App Store Connect. Mac only.
// Usage: APPLE_TEAM_ID=XXXXXXXXXX BUILD_NUMBER=2 npm run ios:archive
import { execFileSync, execSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";

const team = process.env.APPLE_TEAM_ID;
const build = process.env.BUILD_NUMBER;
if (!/^[A-Z0-9]{10}$/.test(team ?? "")) throw new Error("Set APPLE_TEAM_ID to your 10-character team ID (developer.apple.com > Membership)");
if (!/^[1-9]\d*$/.test(build ?? "")) throw new Error("Set BUILD_NUMBER, one higher than the last upload of this version (start at 1)");

execSync("npm run ios:sync", { stdio: "inherit" });
mkdirSync("release/ios", { recursive: true });
writeFileSync("release/ios/ExportOptions.plist", `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>method</key><string>app-store-connect</string>
<key>destination</key><string>export</string>
<key>signingStyle</key><string>automatic</string>
<key>teamID</key><string>${team}</string>
</dict></plist>
`);
const xcodebuild = (...args) => execFileSync("xcodebuild", args, { stdio: "inherit" });
xcodebuild("archive", "-project", "ios/App/App.xcodeproj", "-scheme", "App", "-configuration", "Release",
  "-destination", "generic/platform=iOS", "-archivePath", "release/ios/BearBright.xcarchive", "-allowProvisioningUpdates",
  `DEVELOPMENT_TEAM=${team}`, `CURRENT_PROJECT_VERSION=${build}`);
xcodebuild("-exportArchive", "-archivePath", "release/ios/BearBright.xcarchive", "-exportPath", "release/ios",
  "-exportOptionsPlist", "release/ios/ExportOptions.plist", "-allowProvisioningUpdates");
console.log("\nUpload the .ipa in release/ios/ with Apple's Transporter app.");
