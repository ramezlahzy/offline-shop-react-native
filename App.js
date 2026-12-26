import {createNativeStackNavigator} from "@react-navigation/native-stack";
import {StatusBar} from "expo-status-bar";
import {StyleSheet, Text, View, useColorScheme, Platform, I18nManager} from "react-native";
import {
    DefaultTheme,
    NavigationContainer,
} from "@react-navigation/native";
import {useEffect, useMemo, useRef, useState} from "react";
import "react-native-gesture-handler";
import {GestureHandlerRootView} from "react-native-gesture-handler";
import {BottomSheetModalProvider} from "@gorhom/bottom-sheet";
import {SafeAreaProvider} from "react-native-safe-area-context";
import Login from "./Pages/Login/Login";
import OneShop from "./Pages/OneShop/OneShop";
import OneProduct from "./Pages/OneProduct/OneProduct";
import Register from "./Pages/Login/Register/Register";
import TabsNavigator from "./Pages/Navigation/TabsNavigator";
import Splash from "./Pages/SplashScreen/Splash";
import * as Notifications from 'expo-notifications';

const Stack = createNativeStackNavigator();
const App = () => {
    Notifications.getDevicePushTokenAsync().then((token) => {
    }).catch((e)=>{
    });
    const colorScheme = useColorScheme();
    const theme = useMemo(
        () =>
            colorScheme === 'dark'
                ? {
                    ...DefaultTheme,
                    colors: {
                        ...DefaultTheme.colors,
                        background: '#f5f5f5',
                        text: '#191919',
                        border: '#D9D9D9',
                        primary: '#191919',
                    },
                }
                : {
                    ...DefaultTheme,
                    colors: {
                        ...DefaultTheme.colors,
                        background: '#f5f5f5',
                        text: '#191919',
                        border: '#D9D9D9',
                        primary: '#191919',
                    },
                },
        [colorScheme]
    );

    try {

        return (<SafeAreaProvider style={{flex: 1}}>
                <GestureHandlerRootView style={styles.container}>
                    <NavigationContainer theme={theme}>
                        <BottomSheetModalProvider>
                            <Stack.Navigator>
                                <Stack.Screen
                                    name="Splash"
                                    component={Splash}
                                    options={{headerShown: false}}
                                />
                                <Stack.Screen
                                    name="Login"
                                    component={Login}
                                    options={{headerShown: false}}
                                />
                                <Stack.Screen
                                    name="TabsNavigator"
                                    component={TabsNavigator}
                                    options={{headerShown: false}}
                                />
                                <Stack.Screen
                                    name="OneShop"
                                    component={OneShop}
                                    options={{headerShown: false}}
                                />
                                <Stack.Screen
                                    name="OneProduct"
                                    component={OneProduct}
                                    options={{headerShown: false}}
                                />
                                <Stack.Screen
                                    name="Register"
                                    component={Register}
                                    options={{headerShown: false}}
                                />
                            </Stack.Navigator>
                        </BottomSheetModalProvider>
                        <StatusBar
                            style={colorScheme === 'dark' ? 'light' : 'dark'}/>
                    </NavigationContainer>
                </GestureHandlerRootView>
            </SafeAreaProvider>

        );

    } catch (e) {
        return (<Text>{e}</Text>);
    }

}

export default App;
const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});
