import {StyleSheet, Text, View} from "react-native";
import Settings from "./Setting/Setting";
import * as React from "react";
import MainView from "./MainView/MainView";
import {BottomSheetModalProvider} from "@gorhom/bottom-sheet";
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {getLanguage, translate} from "../../../BackEnd/Gets";
const Profile = ({navigation}) => {

    const Stack = createNativeStackNavigator();
    return (
        <BottomSheetModalProvider>
                <Stack.Navigator style={styles}
                >
                    <Stack.Screen
                        name={translate('MainView',getLanguage())}
                        component={MainView}
                        options={{headerShown: false}}
                    />
                    <Stack.Screen
                        name={translate('settings',getLanguage())}
                        component={Settings}
                        options={{headerShown: true}}
                    />
                </Stack.Navigator>

            </BottomSheetModalProvider>
    )
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});

export default Profile;
