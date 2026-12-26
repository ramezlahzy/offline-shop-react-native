import {Image, Text, TouchableOpacity, View} from "react-native";
import {Ionicons} from "@expo/vector-icons";
import {Items} from "../../../components/AllItems";
import {BottomShops} from "../../Shops/Shops";
import React from "react";
import {styles} from './MainView'
const LoadingMainView = () => {
    return (
        <>
            <View style={styles.head}>
                <TouchableOpacity
                    style={{margin: 20, top: 20, right: 10, position: 'absolute'}}
                >
                    <Ionicons name="settings-sharp" size={24} color="black"/>
                </TouchableOpacity>
                <View>

                    <Image style={[styles.image,{backgroundColor:'lightgrey'}]}/>
                </View>
               <View
               style={{backgroundColor:'lightgrey',height:40,width:100,margin:10}}
               >

               </View>
            </View>
            <View
                style={{
                    backgroundColor: 'white',
                    borderTopRightRadius: 40,
                    borderTopLeftRadius: 40,
                    shadowColor: 'black',
                    elevation: 5,
                    marginTop: -20,
                }}
            >

                <View style={[styles.choose,{backgroundColor:'lightgrey',margin:29,height:70}]}/>
                <View style={[styles.choose,{backgroundColor:'lightgrey',margin:29,height:700}]}/>
            </View></>
    )
}
export default LoadingMainView;
