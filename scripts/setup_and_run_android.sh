#!/bin/bash

# ============================
# 🔥 Android Emulator Setup Script for Windows
# ============================

# Set Android SDK installation path (Default for Windows)
ANDROID_SDK_WIN="/mnt/c/Users/$USER/AppData/Local/Android/Sdk"
ADB_PATH="$ANDROID_SDK_WIN/platform-tools/adb"
EMULATOR_PATH="$ANDROID_SDK_WIN/emulator/emulator"

# Set Emulator Name & Screen Size (Largest Tablet)
EMULATOR_NAME="Pixel_C_Tablet"
SYSTEM_IMAGE="system-images;android-33;google_apis;x86_64"
AVD_DEVICE="pixel_c" # Alternative: "Nexus 10" or "9.7in QHD Tablet"
SCREEN_RESOLUTION="2560x1800" # Largest available tablet resolution
DPI="320" # High DPI for large screens

# APK Path (Modify as needed)
APK_PATH="android/app/build/outputs/apk/debug/app-debug.apk"

# Function to Check if Command Exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Function to Install Java (JDK 11+)
install_java() {
    if ! command_exists java; then
        echo "📦 Installing Java (JDK 11+)..."
        curl -o openjdk.zip https://download.java.net/openjdk/jdk11/ri/openjdk-11+28_windows-x64_bin.zip
        unzip openjdk.zip -d "C:/Program Files/Java"
        export JAVA_HOME="C:/Program Files/Java/openjdk-11"
        export PATH=$JAVA_HOME/bin:$PATH
        echo "export JAVA_HOME=$JAVA_HOME" >> ~/.bashrc
        echo "export PATH=\$JAVA_HOME/bin:\$PATH" >> ~/.bashrc
        source ~/.bashrc
    else
        echo "✅ Java is already installed."
    fi
}

# Function to Install Gradle
install_gradle() {
    if ! command_exists gradle; then
        echo "📦 Installing Gradle..."
        curl -o gradle.zip https://services.gradle.org/distributions/gradle-8.2-bin.zip
        unzip gradle.zip -d "C:/Gradle"
        export PATH="C:/Gradle/gradle-8.2/bin:$PATH"
        echo "export PATH=C:/Gradle/gradle-8.2/bin:\$PATH" >> ~/.bashrc
        source ~/.bashrc
    else
        echo "✅ Gradle is already installed."
    fi
}

# Function to Install Android SDK if Not Found
install_android_sdk() {
    if [ ! -d "$ANDROID_SDK_WIN" ]; then
        echo "📦 Installing Android SDK..."
        mkdir -p "$ANDROID_SDK_WIN"
        curl -o sdk-tools.zip https://dl.google.com/android/repository/commandlinetools-win-9477386_latest.zip
        unzip sdk-tools.zip -d "$ANDROID_SDK_WIN"
        rm sdk-tools.zip
    else
        echo "✅ Android SDK is already installed."
    fi
}

# Function to Set Environment Variables
setup_env() {
    echo "🔧 Setting up Environment Variables..."
    export PATH=$PATH:$ANDROID_SDK_WIN/platform-tools:$ANDROID_SDK_WIN/emulator
    echo "export PATH=\$PATH:$ANDROID_SDK_WIN/platform-tools:$ANDROID_SDK_WIN/emulator" >> ~/.bashrc
    source ~/.bashrc
}

# Function to Install ADB if Missing
install_adb() {
    if ! command_exists adb; then
        echo "📦 Installing ADB..."
        "$ANDROID_SDK_WIN/cmdline-tools/bin/sdkmanager" "platform-tools"
    else
        echo "✅ ADB is already installed."
    fi
}

# Function to Install an Emulator
install_emulator() {
    if ! "$ANDROID_SDK_WIN/cmdline-tools/bin/avdmanager" list avd | grep -q "$EMULATOR_NAME"; then
        echo "📦 Installing Android Emulator and Tablet System Image..."
        "$ANDROID_SDK_WIN/cmdline-tools/bin/sdkmanager" "platform-tools" "emulator" "$SYSTEM_IMAGE"
        "$ANDROID_SDK_WIN/cmdline-tools/bin/avdmanager" create avd -n $EMULATOR_NAME -k "$SYSTEM_IMAGE" --device "$AVD_DEVICE"
    else
        echo "✅ Emulator already exists."
    fi
}

# Function to Start the Tablet Emulator
start_emulator() {
    echo "🚀 Starting Tablet Emulator: $EMULATOR_NAME"
    nohup "$EMULATOR_PATH" -avd "$EMULATOR_NAME" -skin $SCREEN_RESOLUTION -dpi-device $DPI -no-audio -no-boot-anim > /dev/null 2>&1 &
    sleep 10 # Wait for the emulator to boot
}

# Function to Install and Run the APK
install_and_run_apk() {
    echo "📦 Installing APK: $APK_PATH"
    "$ADB_PATH" install -r "$APK_PATH"
    echo "🎬 Launching the App..."
    APP_PACKAGE=$("$ADB_PATH" shell pm list packages | grep "com.yourapp" | awk -F: '{print $2}')
    if [ -n "$APP_PACKAGE" ]; then
        "$ADB_PATH" shell monkey -p $APP_PACKAGE -c android.intent.category.LAUNCHER 1
        echo "✅ App Launched!"
    else
        echo "❌ App not found after installation."
    fi
}

# ============================
# 🔥 Execute All Functions
# ============================

echo "🔥 Setting up Java, Gradle, and Android Environment on Windows..."
install_java
install_gradle
install_android_sdk
setup_env
install_adb
install_emulator
start_emulator
install_and_run_apk

echo "🎉 Done! Your APK is now running on the largest tablet screen available."
