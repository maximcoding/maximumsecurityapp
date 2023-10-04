
import messaging from "@react-native-firebase/messaging";


// Register background handler
// * App Refresh setting will automatically be off if the device is in low power mode.
// * If the iOS Background App Refresh mode is off, your handler configured in setBackgroundMessageHandler will not be triggered
messaging().setBackgroundMessageHandler(async remoteMessage => {
  console.log('Message handled in the background!', remoteMessage);
});

messaging()
  .subscribeToTopic('weather')
  .then(() => console.log('Subscribed to topic!'));
