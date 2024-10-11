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

