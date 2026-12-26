import {Text, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import React from "react";

const LoadingShop = () => {
    return  <SafeAreaView
        style={{marginTop: 24}}
    >
        <View style={{
            alignItems: "center",
            backgroundColor: 'lightgrey', height: 52, margin: 24, borderRadius: 8
        }}
        />

        <View style={{
            margin: 24,
            height: 140,
            borderRadius: 8,
            backgroundColor: 'lightgrey',
        }}
        />
        <View style={{
            margin: 24,
            height: 140,
            borderRadius: 8,
            backgroundColor: 'lightgrey',
        }}
        />
        <View style={{
            margin: 24,
            height: 140,
            borderRadius: 8,
            backgroundColor: 'lightgrey',
        }}
        />
    </SafeAreaView>
}
export default LoadingShop;
