import {initializeApp, getApps, getApp} from "firebase/app";
import {getFirestore, query, where, doc, updateDoc} from "firebase/firestore";
import {
    getAuth,
    RecaptchaVerifier,
    signInWithPhoneNumber,
    PhoneAuthProvider,
    signInWithCredential,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    browserLocalPersistence,
    onAuthStateChanged,
    signInAnonymously,
    getReactNativePersistence
} from "firebase/auth";
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

import {getStorage, ref, uploadBytes, uploadString, uploadBytesResumable, getDownloadURL} from "firebase/storage";

import {
    setPersistence,
    browserSessionPersistence,
    inMemoryPersistence,
    initializeAuth,
} from "firebase/auth";
import 'firebase/compat/auth';
import {collection, addDoc, getDocs} from "firebase/firestore";
import {firebaseConfig} from './config';

const app = initializeApp(firebaseConfig);
const auth = initializeAuth(app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});
const firestore = getFirestore(app);
const storage = getStorage(app);
export {
    auth, firestore, RecaptchaVerifier, signInWithPhoneNumber,
    PhoneAuthProvider, signInWithCredential, app, createUserWithEmailAndPassword
    , collection, addDoc, getDocs, storage, ref, uploadBytes, uploadString, uploadBytesResumable
    , getDownloadURL, signInWithEmailAndPassword, query, where, doc, updateDoc, getAuth,
    setPersistence, browserSessionPersistence, inMemoryPersistence, browserLocalPersistence, signInAnonymously
};
