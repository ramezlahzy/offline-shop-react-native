import {StyleSheet, Text, TextInput, TouchableOpacity, View} from "react-native";
import {FontAwesome, Ionicons} from "@expo/vector-icons";
import {useEffect, useState} from "react";
import Stage1 from "./Stage1";
import Stage2 from "./Stage2";
import Stage4 from "./Stage4";
import Stage3 from "./Stage3";
import {auth, addDoc, getDocs, collection, firestore} from "../../../../firebase";
import {doc, setDoc} from "firebase/firestore";
import {AntDesign} from '@expo/vector-icons';
import SpinnerOverlay from 'react-native-loading-spinner-overlay';
import {createUserWithEmailAndPassword} from "firebase/auth";

const ShopRegister = ({navigation, loading, setLoading}) => {
    const [stage, setStage] = useState(1);
    const [imageUri, setImageUri] = useState(null);
    const [shopName, setShopName] = useState('');
    const [shopAddress, setShopAddress] = useState('');
    const [shopPhone, setShopPhone] = useState('');
    const [shopPassword, setShopPassword] = useState('');
    const [location, setLocation] = useState(null);
    const signUp = async ({uid}) => {
        const userProfile = {
            name: shopName,
            address: shopAddress,
            phone: shopPhone,
            location: location,
            imageUrl: imageUri,
            type: 'seller',
            id: uid,
            liked: [],
            disliked: [],
            following: [],
        }
        setLoading(true)
        const orderRef = collection(firestore, 'Users');
        await addDoc(orderRef, userProfile);
        const shop = {id: uid, selectedCategories: [], followers: 0}
        const shopRef = collection(firestore, "Shops")
        await addDoc(shopRef, shop)
        setLoading(false)
        navigation.replace('TabsNavigator', {isSeller: true})

    }
    return (
        <>
            {stage === 1 &&
                <Stage1 setStage={setStage} setImageUri={setImageUri} setShopName={setShopName} imageUri={imageUri}
                        shopName={shopName} setLoading={setLoading}
                        shopAddress={shopAddress} setShopAddress={setShopAddress}
                        location={location}
                        setLocation={setLocation}
                        shopPhone={shopPhone}
                        setShopPhone={setShopPhone}
                        loading={loading}
                />
            }
            {stage === 2 &&
                <Stage2 setStage={setStage} shopAddress={shopAddress} setShopAddress={setShopAddress}
                        location={location}
                        setLocation={setLocation}/>}
            {stage === 3 &&
                <Stage3 setStage={setStage} shopPhone={shopPhone} setShopPhone={setShopPhone}
                        shopPassword={shopPassword}
                        setShopPassword={setShopPassword}/>}
            {stage === 4 && <Stage4 setStage={setStage} shopPhone={shopPhone} signUp={signUp} setLoading={setLoading}

            />}

        </>
    )
}

const styles = StyleSheet.create({
    signButton: {
        height: 50,
        width: '70%',
        backgroundColor: 'rgb(0,0,0)',
        borderRadius: 50,
        margin: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 50,

    },
    btn: {
        width: 100,
        height: 50,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: 'black',
        shadowOpacity: 0.5,
        shadowOffset: {width: 0, height: 2},
        shadowRadius: 10,
        elevation: 5,
        margin: 10,
    },
});

export default ShopRegister
