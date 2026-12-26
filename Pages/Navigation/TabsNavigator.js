import {View, Text, I18nManager} from "react-native";
import React, {useEffect, useState} from "react";
import {createBottomTabNavigator,} from "@react-navigation/bottom-tabs";
import Icons from "@expo/vector-icons/MaterialIcons";
import CustomBottomTabs from "./CustomBottomTabs";
import HomeScreen from './HomeScreen/HomeScreen';
import Shops from "./Shops/Shops";
import Profile from "./Profile/Profile";
import Add from "./Add/Add";
import {auth} from "../../firebase";
import {useNavigationState, useRoute} from '@react-navigation/native';

const TabsStack = createBottomTabNavigator();
import {collection, firestore, query, where, getDocs} from "../../firebase";
import Spinner from "react-native-loading-spinner-overlay/src";
import {getLanguage, isSeller, translate} from "../../BackEnd/Gets";
import {onAuthStateChanged} from "firebase/auth";
import dynamicLinks from '@react-native-firebase/dynamic-links';

const TabsNavigator = ({navigation,route}) => {
    const [checkSeller, setCheckSeller] = useState(false)
    const [loading, setLoading] = useState(false)
    const [userId, setUserId] = useState(auth.currentUser.uid);
    useEffect( () => {
        if (userId === null) {
            navigation.replace('Login')
        }
        isSeller(userId).then((res) => {
            setCheckSeller(res)
        })

    }, [userId])

    const handleDynamicLink = link => {
        if (link.url) {
            navigation.navigate('Splash', {link: link.url})
        }
    };

    useEffect(() => {
        const unsubscribe = dynamicLinks().onLink(handleDynamicLink);
        return () => unsubscribe();
    }, []);

    return (
        <>
            <TabsStack.Navigator
                screenOptions={{tabBarShowLabel: false}}
                tabBar={(props) => <CustomBottomTabs {...props}/>}
            >
                <TabsStack.Screen
                    name={translate('home',getLanguage())}
                    component={HomeScreen}
                    options={{
                        headerShown: false,
                        tabBarIcon(props) {
                            return <Icons name="home" {...props} />;
                        },
                    }}
                />

                <TabsStack.Screen
                    name={translate('shops',getLanguage())}
                    component={Shops}
                    options={{
                        headerShown: false,
                        tabBarIcon(props) {
                            return <Icons name="shopping-cart" {...props} />;
                        },
                    }}
                />
                {
                    checkSeller===true &&
                    <TabsStack.Screen
                        name={translate('add',getLanguage())}
                        component={Add}
                        options={{headerShown: true}}
                    />
                }

                <TabsStack.Screen
                    name={translate('profile',getLanguage())}
                    component={Profile}

                    options={{
                        headerShown: false,
                        tabBarIcon(props) {
                            return <Icons name="person" {...props} />;
                        },
                    }}
                />
            </TabsStack.Navigator>
        </>
    );
};

export default TabsNavigator;
