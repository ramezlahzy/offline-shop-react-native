import {Text, View, StyleSheet, Image, TouchableOpacity, TextInput} from "react-native";
import {useRef, useState} from "react";
import {getAuth} from "firebase/auth";
import {app, PhoneAuthProvider, signInAnonymously, signInWithCredential} from "../../firebase";
import Spinner from "react-native-loading-spinner-overlay/src";
import * as React from "react";
import {FirebaseRecaptchaVerifierModal} from "expo-firebase-recaptcha";
import {checkUserExist, getLanguage, isSeller, translate} from "../../BackEnd/Gets";
import AsyncStorage from "@react-native-async-storage/async-storage";

const Login = ({navigation}) => {
    const image = require('../../assets/logoWhite.png');
    const [stage, setStage] = useState(1);
    const [phone, setPhone] = useState("");
    const [error, setError] = useState("");
    const recaptchaVerifier = useRef(null);
    const [loading, setLoading] = useState(false)
    const [verificationId, setVerificationId] = React.useState();
    const [verificationCode, setVerificationCode] = React.useState('');
    const [message, showMessage] = React.useState('');
    const auth = getAuth()
    const sendVerification = async () => {
        setLoading(true)
        if (phone.length !== 11 || phone[0] !== '0' || phone[1] !== '1') {
            setError(translate("phone_number_not_valid", getLanguage()))
            setLoading(false)
            return
        } else {
            setError("");
        }
        const exist = await checkUserExist(phone);
        if (!exist) {
            setError(translate('phone_number_not_valid', getLanguage()))
            setLoading(false)
            return
        } else {
            setError("");
        }
        try {
            const phoneProvider = new PhoneAuthProvider(auth);
            const verificationId = await phoneProvider.verifyPhoneNumber(
                '+2' + phone,
                recaptchaVerifier.current
            );
            setVerificationId(verificationId);
            showMessage(translate('verfication_has_been_sent_to_your_phone', getLanguage()));
            setStage(2)
        } catch (err) {
            showMessage(`Error: ${err.message}`);
        }
        setLoading(false)

    }
    const confirmCode = async () => {
        try {
            setLoading(true)
            const credential = PhoneAuthProvider.credential(verificationId, verificationCode);
            return signInWithCredential(auth, credential).then(async r => {
                const uid = r.user.uid;
                const seller = await isSeller(uid);
                showMessage(translate('phone_authentication_successful', getLanguage()));
                setLoading(false)
                if (seller)
                    navigation.replace('TabsNavigator', {seller: true});
                else
                    navigation.replace('TabsNavigator', {seller: false});
                await setPersistence(auth, inMemoryPersistence);
            });
        } catch (err) {
            showMessage(`Error: ${err.message}`);
            setLoading(false)
            setError(translate('code_not_valid', getLanguage()))
        }
    }
    return (
        <View style={styles.container}>
            <FirebaseRecaptchaVerifierModal
                ref={recaptchaVerifier}
                firebaseConfig={app.options}
            />
            {

                <Spinner
                    visible={loading}
                />
            }
            <TouchableOpacity style={styles.Header}>
                <Image source={image} style={styles.image}/>
            </TouchableOpacity>
            <View style={styles.Body}>
                <Text style={styles.textHeader}>{translate('login', getLanguage())}</Text>
                {
                    stage === 1 &&
                    <>
                        <View style={styles.userPassContainer}>
                            <Text style={styles.label}>{translate('phone', getLanguage())}</Text>
                            <TextInput placeholder={'01********'}
                                       style={styles.userPass}
                                       keyboardType={'numeric'}
                                       value={phone}
                                       onChangeText={setPhone}
                            />
                            <Text style={{color: 'red'}}>{error}</Text>
                            <Text>{message}</Text>
                        </View>
                        <TouchableOpacity style={styles.signButton} onPress={sendVerification}>
                            <Text style={{color: 'white'}}>{translate('login', getLanguage())}</Text>
                        </TouchableOpacity>
                    </>

                }
                {
                    stage === 2 &&
                    <>
                        <View style={styles.userPassContainer}>
                            <Text style={styles.label}>{translate('code', getLanguage())}</Text>
                            <TextInput placeholder={'******'}
                                       style={styles.userPass}
                                       keyboardType={'numeric'}
                                       value={verificationCode}
                                       onChangeText={setVerificationCode}/>
                            <View style={{flexDirection: 'row', justifyContent: 'center', width: '100%'}}>
                                <Text style={{
                                    justifyContent: 'center',
                                    alignItems: 'center'
                                }}>{translate("phone_number", getLanguage())} {phone}</Text>
                                <TouchableOpacity onPress={() => setStage(1)} style={{marginLeft: 10}}>
                                    <Text style={{color: 'red'}}>{translate("change", getLanguage())}</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                        <TouchableOpacity style={styles.signButton} onPress={confirmCode}>
                            <Text style={{color: 'white'}}>{translate("login", getLanguage())}</Text>
                        </TouchableOpacity>
                    </>
                }

                <TouchableOpacity style={styles.signUPButton}
                                  onPress={() => navigation.navigate('Register')}>
                    <Text style={{color: 'black'}}>{translate('register', getLanguage())}</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
    }
    , Header: {
        flex: 1.4,
        backgroundColor: 'black',
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: 50,
    }
    , Body: {
        flex: 3,
        display: 'flex',
        borderTopStartRadius: 70,
        marginTop: -50,
        backgroundColor: 'white',
        alignItems: 'center',

    },
    image: {
        resizeMode: "contain",
        justifyContent: "center",
        maxHeight: 100,
        maxWidth: 300,
    },
    lang: {
        margin: 15,
        borderRadius: 50,
        backgroundColor: '#ffffff',
        width: 50,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: -50,
    },
    textHeader: {
        fontSize: 30,
        textAlignVertical: 'center',
        height: '20%',
    },
    userPass: {
        width: '100%',
        alignItems: 'flex-start',
        justifyContent: 'center',
        backgroundColor: 'white',
        shadowColor: '#b6b6b6',
        elevation: 5,
        height: 60,
        padding: 10,
        borderRadius: 50,
        paddingLeft: 20,
        marginBottom: 20,
    },
    SignIn: {
        flex: .5,
        backgroundColor: 'green',
        justifyContent: 'center',
        alignItems: 'center',

    },

    signButton: {
        height: 50,
        width: '70%',
        backgroundColor: 'rgb(0,0,0)',
        borderRadius: 50,
        margin: 10,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: 'black',
        shadowOpacity: 0.5,
        shadowOffset: {width: 0, height: 2},
        shadowRadius: 10,
        elevation: 5,
    },
    signUPButton: {
        height: 50,
        width: '70%',
        backgroundColor: 'white',
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: 'black',
        shadowOpacity: 0.5,
        shadowOffset: {width: 0, height: 2},
        shadowRadius: 10,
        elevation: 5,
        margin: 10,
    },
    label: {
        fontSize: 15,
        color: 'rgb(68,68,68)',
        alignSelf: 'flex-start',
        marginStart: 20,
    },
    userPassContainer: {
        width: '70%',
        alignItems: 'center',
        justifyContent: 'center',
    }

});
export default Login;
