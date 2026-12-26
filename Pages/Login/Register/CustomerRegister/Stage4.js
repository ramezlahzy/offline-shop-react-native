import {Text, TextInput, View, StyleSheet, TouchableOpacity} from "react-native";
import {useEffect, useRef, useState} from "react";
import {app, auth, PhoneAuthProvider, signInWithCredential} from "../../../../firebase";
import * as React from "react";
import {FirebaseRecaptchaVerifierModal} from "expo-firebase-recaptcha";
import {getLanguage, translate} from "../../../../BackEnd/Gets";

const Stage4 = ({setStage, shopPhone, signUp, setLoading}) => {
    const recaptchaVerifier = React.useRef(null);
    const [verificationId, setVerificationId] = React.useState();
    const [verificationCode, setVerificationCode] = React.useState('');
    const [message, showMessage] = React.useState('');
    const [timer, setTimer] = useState(60);
    const [isResend, setIsResend] = useState(false);
    const resetInterval = () => {
        setTimer(60);
        setInterval(() => {
            if (timer > 0)
                setTimer((timer) => timer - 1);
            else
                clearInterval();
        }, 1000);
        setIsResend(false);
    }
    useEffect(() => {
        if (timer === 0) {
            setIsResend(true);
        }
    }, [timer]);

    useEffect(() => {
        sendVerification().then(r => {
            setIsResend(true)

            resetInterval();
        }).catch(e => {
        })
    }, [])

    const phoneNumber = "+2" + shopPhone;
    const sendVerification = async () => {
        try {
            const phoneProvider = new PhoneAuthProvider(auth);
            const verificationId = await phoneProvider.verifyPhoneNumber(
                phoneNumber,
                recaptchaVerifier.current
            );
            setVerificationId(verificationId);
            showMessage(translate('verfication_has_been_sent_to_your_phone',getLanguage()));

        } catch (err) {
            showMessage(`Error: ${err.message}`);
        }

    }
    const confirmCode = async () => {
        try {
            setLoading(true)
            const credential = PhoneAuthProvider.credential(verificationId, verificationCode);
            signInWithCredential(auth, credential).then(r => {
                const uid = r.user.uid;
                signUp({uid: uid})
                showMessage(translate('phone_authentication_successful',getLanguage()));
                setLoading(false)
            });
        } catch (err) {
            showMessage(`Error: ${err.message}`);
            setLoading(false)
        }
    }

    return (
        <>
            <View>
                <FirebaseRecaptchaVerifierModal
                    ref={recaptchaVerifier}
                    firebaseConfig={app.options}
                />
                <Text
                    style={{fontSize: 20, textAlign: 'center', margin: 10, marginTop: 50}}
                >
                    {translate('enter_the_code',getLanguage())}
                </Text>

                <View style={styles.container}>
                    <TextInput
                        style={{
                            height: 40,
                            fontSize: 17,
                            letterSpacing: 33,
                            width: '100%',
                            textAlign: 'center'
                        }}
                        keyboardType={'numeric'}
                        maxLength={6}
                        placeholder={"------"}
                        value={verificationCode}
                        onChangeText={setVerificationCode}
                    />
                    <View style={styles.textInput}>
                        {new Array(6).fill('').map((char, index) => (
                            <View key={index} style={styles.underline}/>
                        ))}

                    </View>
                </View>
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'center',
                        alignItems: 'center',
                        marginTop: 10,
                    }}
                >

                    <Text style={{
                        textAlign: 'center'

                    }}>
                        {translate('didnt_receive_the_code',getLanguage())}
                    </Text>

                    <TouchableOpacity
                        style={{
                            justifyContent: 'center',
                            alignItems: 'center',
                            display: 'flex',
                        }}
                        onPress={() => {
                            if (isResend) {
                                sendVerification()
                                resetInterval();
                            }
                        }}
                    >
                        <Text style={[{
                            textAlign: 'center', marginLeft: 10,
                            fontWeight: 'bold'
                        },
                            {color: isResend ? 'rgb(102,148,229)' : 'grey'}
                        ]}

                        >
                            {'\u00A0'} {translate('resent_code',getLanguage())}{'\u00A0'}
                        </Text>
                    </TouchableOpacity>

                </View>

                {!isResend &&
                    <Text style={{textAlign: 'center',}}>
                        {timer} s
                    </Text>
                }
                <Text style={{textAlign: 'center', margin: 10}}>
                    {translate('your_phone_number',getLanguage())} {'\n'} {shopPhone} <Text style={{color: 'red', fontWeight: 'bold'}}
                                                               onPress={() => setStage(1)}>{translate('edit',getLanguage())}</Text>

                </Text>
                {message && <Text>{message}</Text>}
            </View>

            <TouchableOpacity style={styles.signButton}
                              onPress={() => confirmCode()}
            >
                <Text style={{color: 'white'}}>{
                    translate('continue',getLanguage())
                }</Text>
            </TouchableOpacity>
        </>
    )
}
const styles = StyleSheet.create({
    container: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center'
    },
    textInput: {
        fontSize: 30,
        fontFamily: 'monospace',
        letterSpacing: 5,
        padding: 0,
        borderWidth: 0,
        backgroundColor: 'transparent',
        color: 'black',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    underline: {
        borderBottomWidth: 2,
        borderColor: 'dimgrey',
        width: 40, // Width of each underline segment
        margin: 4, // Spacing between underlines
    },
    signButton: {
        height: 50,
        width: '70%',
        backgroundColor: 'rgb(0,0,0)',
        borderRadius: 50,
        margin: 10,
        justifyContent: 'center',
        alignItems: 'center',

    }, otp: {
        textAlign: 'center',
        width: 50, height: 50,
        borderWidth: 1, borderColor: 'rgb(199,195,195)',
        borderRadius: 10, padding: 10,
        margin: 2,
    }
});
export default Stage4
