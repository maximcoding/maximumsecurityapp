const { exec } = require("child_process");
const path = require("path");

// Set emulator and APK paths
const PROJECT_ROOT = path.resolve(__dirname, "..");
const EMULATOR_PATH = path.join(PROJECT_ROOT, "emulator");
const APK_PATH = path.join(EMULATOR_PATH, "YourApp.apk");

// Command to run Nox or MEmu
const emulatorCommand = `"${path.join(EMULATOR_PATH, "NoxPortable.exe")}" --apk "${APK_PATH}"`;

console.log("🚀 Launching emulator with APK...");
exec(emulatorCommand, (err, stdout, stderr) => {
    if (err) {
        console.error(`❌ Error launching emulator: ${err.message}`);
        return;
    }
    console.log(stdout);
    console.error(stderr);
});
