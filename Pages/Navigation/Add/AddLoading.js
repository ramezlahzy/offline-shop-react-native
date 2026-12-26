import {Text, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import React from "react";

const AddLoading = () => {
    return <>
        <SafeAreaView >
            <View style={{
               flexDirection: "row", alignItems: "center",
                backgroundColor: 'lightgrey', height: 52, marginLeft: 24, marginRight: 24
            }}
            />
            <View style={{
                flexDirection: "row", paddingHorizontal: 24, height: 24,
                backgroundColor: 'lightgrey', margin:24
            }}
            />
            <View style={{
                flexDirection: "row", paddingHorizontal: 24, height: 902,
                backgroundColor: 'lightgrey',marginLeft: 24, marginRight: 24
            }}
            />

        </SafeAreaView>
    </>
}
export default AddLoading;
