# ============================
# 🔥 Android Emulator Setup Script for Windows (PowerShell)
# ============================

# Set Android SDK installation path (Default for Windows)
$ANDROID_SDK_WIN = "C:\Users\$env:USERNAME\AppData\Local\Android\Sdk"
$ADB_PATH = "$ANDROID_SDK_WIN\platform-tools\adb.exe"
$EMULATOR_PATH = "$ANDROID_SDK_WIN\emulator\emulator.exe"

# Set Emulator Name & Screen Size (Largest Tablet)
$EMULATOR_NAME = "Pixel_C_Tablet"
$SYSTEM_IMAGE = "system-images;android-33;google_apis;x86_64"
$AVD_DEVICE = "pixel_c"
$SCREEN_RESOLUTION = "2560x1800"
$DPI = "320"

# APK Path (Modify as needed)
$APK_PATH = "android\app\build\outputs\apk\debug\app-debug.apk"

# Function to Check if Command Exists
function CommandExists {
    param ($Command)
    $null -ne (Get-Command $Command -ErrorAction SilentlyContinue)
}

# Function to Install Java (JDK 11+)
function InstallJava {
    if (-not (CommandExists "java")) {
        Write-Host "📦 Installing Java (JDK 11+)..."
        Invoke-WebRequest -Uri "https://download.java.net/openjdk/jdk11/ri/openjdk-11+28_windows-x64_bin.zip" -OutFile "openjdk.zip"
        Expand-Archive -Path "openjdk.zip" -DestinationPath "C:\Program Files\Java"
        Remove-Item "openjdk.zip"
        $env:JAVA_HOME = "C:\Program Files\Java\jdk-11"
        $env:PATH = "$env:JAVA_HOME\bin;$env:PATH"
    } else {
        Write-Host "✅ Java is already installed."
    }
}

# Function to Install Gradle
function InstallGradle {
    if (-not (CommandExists "gradle")) {
        Write-Host "📦 Installing Gradle..."
        Invoke-WebRequest -Uri "https://services.gradle.org/distributions/gradle-8.2-bin.zip" -OutFile "gradle.zip"
        Expand-Archive -Path "gradle.zip" -DestinationPath "C:\Gradle"
        Remove-Item "gradle.zip"
        $env:PATH = "C:\Gradle\gradle-8.2\bin;$env:PATH"
    } else {
        Write-Host "✅ Gradle is already installed."
    }
}

# Function to Install Android SDK if Not Found
function InstallAndroidSDK {
    if (-not (Test-Path $ANDROID_SDK_WIN)) {
        Write-Host "📦 Installing Android SDK..."
        New-Item -ItemType Directory -Path $ANDROID_SDK_WIN
        Invoke-WebRequest -Uri "https://dl.google.com/android/repository/commandlinetools-win-9477386_latest.zip" -OutFile "sdk-tools.zip"
        Expand-Archive -Path "sdk-tools.zip" -DestinationPath $ANDROID_SDK_WIN
        Remove-Item "sdk-tools.zip"
    } else {
        Write-Host "✅ Android SDK is already installed."
    }
}

# Function to Install an Emulator
function InstallEmulator {
    if (-not (Get-ChildItem "$ANDROID_SDK_WIN\emulator" -Filter "*.exe" -ErrorAction SilentlyContinue)) {
        Write-Host "📦 Installing Android Emulator and System Image..."
        & "$ANDROID_SDK_WIN\cmdline-tools\bin\sdkmanager.bat" "platform-tools" "emulator" "$SYSTEM_IMAGE"
        & "$ANDROID_SDK_WIN\cmdline-tools\bin\avdmanager.bat" create avd -n $EMULATOR_NAME -k "$SYSTEM_IMAGE" --device "$AVD_DEVICE"
    } else {
        Write-Host "✅ Emulator already exists."
    }
}

# Function to Start the Tablet Emulator
function StartEmulator {
    Write-Host "🚀 Starting Tablet Emulator: $EMULATOR_NAME"
    Start-Process -FilePath $EMULATOR_PATH -ArgumentList "-avd $EMULATOR_NAME -skin $SCREEN_RESOLUTION -dpi-device $DPI -no-audio -no-boot-anim"
    Start-Sleep -Seconds 10
}

# Function to Install and Run the APK
function InstallAndRunAPK {
    Write-Host "📦 Installing APK: $APK_PATH"
    & $ADB_PATH install -r $APK_PATH
    Write-Host "🎬 Launching the App..."
    $AppPackage = & $ADB_PATH shell pm list packages | Select-String "com.yourapp" | ForEach-Object { $_.ToString().Split(":")[1] }
    if ($AppPackage) {
        & $ADB_PATH shell monkey -p $AppPackage -c android.intent.category.LAUNCHER 1
        Write-Host "✅ App Launched!"
    } else {
        Write-Host "❌ App not found after installation."
    }
}

# ============================
# 🔥 Execute All Functions
# ============================

Write-Host "🔥 Setting up Java, Gradle, and Android Environment on Windows..."
InstallJava
InstallGradle
InstallAndroidSDK
InstallEmulator
StartEmulator
InstallAndRunAPK

Write-Host "🎉 Done! Your APK is now running on the largest tablet screen available."
