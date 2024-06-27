import React, {useState, useEffect} from 'react';
import {Button, TextInput, Text} from 'react-native';
import auth from '@react-native-firebase/auth';
import {useStore} from "../../store/app.store";

export default function PhoneVerification() {
    const {userProfile} = useStore();
    const [initializing, setInitializing] = useState(true);
    const [user, setUser] = useState<any>();

    // If null, no SMS has been sent
    const [confirm, setConfirm] = useState(null);

    const [code, setCode] = useState('');

    // Handle user state changes
    function onAuthStateChanged(user) {
        setUser(user);
        if (initializing) setInitializing(false);
    }

    useEffect(() => {
        const subscriber = auth().onAuthStateChanged(onAuthStateChanged);
        return subscriber; // unsubscribe on unmount
    }, []);

    // Handle the verify phone button press
    async function verifyPhoneNumber() {
        const confirmation = await auth().verifyPhoneNumber(userProfile?.phone);
        setConfirm(confirmation);
    }

    // Handle confirm code button press
    async function confirmCode() {
        try {
            const credential = auth.PhoneAuthProvider.credential(confirm.verificationId, code);
            let userData = await auth().currentUser.linkWithCredential(credential);
            setUser(userData?.user);
        } catch (error) {
            console.log(error)
            if (error.code == 'auth/invalid-verification-code') {
                console.log('Invalid code.');
            } else {
                console.log('Account linking error');
            }
        }
    }

    if (initializing) return null;

    if (!user.phoneNumber) {
        if (!confirm) {
            return (
                <Button
                    title="Verify Phone Number"
                    onPress={() => verifyPhoneNumber()}
                />
            );
        }
        return (
            <>
                <TextInput value={code} onChangeText={text => setCode(text)}/>
                <Button title="Confirm Code" onPress={() => confirmCode()}/>
            </>
        );
    }
}
