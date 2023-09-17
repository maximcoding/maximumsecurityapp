import database from '@react-native-firebase/database';

// One-time read
// https://rnfirebase.io/database/usage

export const readFBData = async (path: string) => {
  return database()
    .ref(path)
    .once('value')
    .then((response) => response.val())
    .catch((err) => {
      console.log('error readFBData ----> ', err.message);
      throw err;
    });
};

export const writeFBData = async (path: string, objValue: any) => {
  try {
    const response = await database().ref(path).set(objValue);
    // @ts-ignore
    if (!response) {
      return {isOk: false, message: 'Unknown error'};
    }
    return {isOk: true};
  } catch (err) {
    // @ts-ignore
    return {isOk: false, message: err?.message};
  }
};

export const updateFBData = async (path: string, objValue: any) => {
  try {
    // TODO: use context
    // const { uid } = useContext(userContext);
    const response = await database().ref(path).update(objValue);
    // update(ref(db, path), objValue);

    // @ts-ignore
    if (!response) {
      return {isOk: false, message: 'Unknown error'};
    }
    return {isOk: true};
  } catch (err: any) {
    return {isOk: false, message: err.message};
  }

  // const result = await writeData(key, value, uid)
};
