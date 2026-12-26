import {Image, Text, View} from "react-native";
import {useEffect, useState} from "react";
import {auth, collection, doc, firestore, updateDoc, useAuthentication} from "../../firebase";
import {getAuth, onAuthStateChanged} from "firebase/auth";
import {loadAllCategories, loadUser} from "../../BackEnd/Gets";
import dynamicLinks from "@react-native-firebase/dynamic-links";

const Splash = ({navigation, route}) => {
    const image = require('../../assets/logoWhite.png');
    const [link, setLink] = useState(route.params?.link);

    useEffect(() => {
        const auth = getAuth();
        onAuthStateChanged(auth, (user) => {
            if (user) {
                if (link) {
                    const realLink=link.split("/")[3]
                    const type=realLink.split("-")[0]
                    const id=realLink.split("-")[1]
                    if(type==="shop") {
                        navigation.navigate("OneShop", {shopId: id,userId:auth.currentUser.uid})
                    } else if(type==="product") {
                        navigation.navigate("OneProduct", {productId: id,userId:auth.currentUser.uid})
                    }
                }else{

                navigation.replace('TabsNavigator');
                }
            } else {
                navigation.replace('Login');
            }
        });
    }, []);
    return (
        <View
            style={{
                flex: 1,
                backgroundColor: "black",
                justifyContent: "center",
                alignItems: "center",

            }}
        >
            <Image source={image} style={{
                resizeMode: "contain",
                justifyContent: "center",
                maxWidth: '80%',
                maxHeight: 'auto',
            }}/>
        </View>
    )
}
export default Splash;
