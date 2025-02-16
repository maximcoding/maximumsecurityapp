Summary:
Version Name: Dynamically pulled from package.json and set in build.gradle.
App Name: Dynamically set in strings.xml using a resValue in build.gradle.
Version Code (optional): Automatically generated from the version string if desired.

### Android Build Tutorial
https://reactnative.dev/docs/signed-apk-android

### Android androiddebugkey
### Valid until: Wednesday, 1 May 2052
SHA1: 5E:8F:16:06:2E:A3:CD:2C:4A:0D:54:78:76:BA:A6:F3:8C:AB:F6:25
SHA-256: FA:C6:17:45:DC:09:03:78:6F:B9:ED:E6:2A:96:2B:39:9F:73:48:F0:BB:6F:89:9B:83:32:66:75:91:03:3B:9C

### Libs

##### React Native Push Notifications 
1. `notifee`
2 `react-native-push-notification`


##### React Native paper  - <Appbar.Header>
`react-native-paper`


##### React Native Bottom Sheet / Navigation Modal
`react-native-bottom-sheet`

#### Splash screen
`react-native-bootsplash`
##### generate image splash `react-native generate-bootsplash ./app/assets/images/logo.svg --platforms=android,ios,web --logo-width=200 --background=2D2D2D`

#### Background Actions (Schedule a background job that will run your JavaScript when your app is in the background or foreground)
`react-native-background-actions`

#### Background - Emit event periodically (even when app is in the background).
`react-native-background-timer`

#### Image crop picker
`react-native-image-crop-picker`

#### File viewer
`react-native-file-viewer`

#### Fast image viewer
`react-native-fast-image`


#### Document picker
`react-native-document-picker`


### keystore
`keytool -list -v -keystore debug.keystore -alias androiddebugkey -storepass android -keypass android`



This is a new [**React Native**](https://reactnative.dev) project, bootstrapped using [`@react-native-community/cli`](https://github.com/react-native-community/cli).

# Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.


# 2️⃣ Clean Gradle & Rebuild

`cd android`

`./gradlew --stop`             # Stop any running Gradle daemons

`./gradlew clean`

`rm -rf ~/.gradle/caches`      # Delete Gradle caches

`./gradlew cleanBuildCache`
`cd ..`
`npx react-native run-android  # or run-ios`

## Windows Guide
 a. assuming you have installed the [react-native-windows]https://microsoft.github.io/react-native-windows/docs/getting-started
 b. node version 20+
 

1. `git clone`
2. install visual studio 2022
3. `nugen locals all --clear`
4. `npm install`
5. `npx react-native windows-init --overwrite`
6. `npx @react-native-community/cli run-windows`


## 0.77.1 upgrade issues
1. react-native-camera-kit (Android issue) https://github.com/mrousavy/react-native-vision-camera/issues/3413#issuecomment-2661319840
to try specific hash tag: `npm install git+https://github.com/teslamotors/react-native-camera-kit.git#3e2015955eb96a51ea519be6bd8e966aa920a3d6`
2. react-navigation 
   

### TODO 
1. Upgrade navigation guide https://reactnavigation.org/docs/upgrading-from-6.x
2. Remove "react-native-pager-view" ( react native tab view ) https://reactnavigation.org/docs/tab-view/


## QUESTIONS AND ANSWERS
android build failed ?
`cd android`
`./gradlew --stop`
`rm -rf android/build`
`rm -rf android/.gradle`
`rm -rf android app/.cxx/Debug`
`./gradlew clean`
`cd ..`
`npx react-native run-android`
