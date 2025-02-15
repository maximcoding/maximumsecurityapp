const shell = require("shelljs");
const path = require("path");
const fs = require("fs");

// Set up paths
const PROJECT_ROOT = path.resolve(__dirname, "..");
const APK_DIR = path.join(PROJECT_ROOT, "android/app/build/outputs/apk/debug");
const EMULATOR_PATH = path.join(PROJECT_ROOT, "emulator");
const DIST_PATH = path.join(PROJECT_ROOT, "dist");

// Ensure necessary folders exist
shell.mkdir("-p", DIST_PATH);
shell.mkdir("-p", EMULATOR_PATH);

// Step 1: Find the Latest APK
const apkFiles = fs.readdirSync(APK_DIR)
    .filter(file => file.endsWith(".apk"))
    .map(file => ({ name: file, time: fs.statSync(path.join(APK_DIR, file)).mtime }))
    .sort((a, b) => b.time - a.time); // Sort by last modified time (latest first)

if (apkFiles.length === 0) {
    console.error("❌ No APK files found in debug folder!");
    process.exit(1);
}

const latestApk = apkFiles[0].name;
const APK_PATH = path.join(APK_DIR, latestApk);

shell.echo(`📦 Found latest APK: ${latestApk}`);
shell.cp(APK_PATH, path.join(EMULATOR_PATH, "MaximumSecurityApp.apk"));

// Step 2: Package Launcher Script as EXE using local `nexe`
shell.echo("⚡ Packaging EXE...");
shell.exec(`npx nexe scripts/launch.js -o ${path.join(DIST_PATH, "MaximumSecurityApp.exe")} --target windows-x64-18.16.1`);

shell.echo(`✅ Done! EXE created at ${path.join(DIST_PATH, "MaximumSecurityApp.exe")}`);
