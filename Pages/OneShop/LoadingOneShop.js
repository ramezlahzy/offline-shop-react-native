import {Image, Text, TouchableOpacity, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import Icons from "@expo/vector-icons/MaterialIcons";
import React from "react";
import {makeFollowUpload, removeFollowUpload} from "../../BackEnd/Gets";

const LoadingOneShop = () => {
    return (
        <>
                <View style={{
                    display: 'flex',
                    marginTop: '20%',
                    justifyContent: 'center',
                    alignItems: 'center',
                }}>
                    <View
                        style={{
                            display: 'flex',
                            borderRadius: 10,
                            width:'90%',
                            height: 150,
                            backgroundColor: 'lightgrey',
                        }}
                    />
                    <View
                        style={{
                            display: 'flex',
                            borderRadius: 10,
                            width:'90%',
                            marginTop: 30,
                            height: 1000,
                            backgroundColor: 'lightgrey',
                        }}
                    />

                </View>

        </>
    )
}
export default LoadingOneShop
