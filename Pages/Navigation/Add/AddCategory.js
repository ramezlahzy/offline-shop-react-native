import {FlatList, Text, TouchableOpacity, View} from "react-native";
import Icons from "@expo/vector-icons/MaterialIcons";
import React, {useState} from "react";
import MasonryList from "reanimated-masonry-list";
import {getLanguage, translate} from "../../../BackEnd/Gets";

const AddCategory = ({setSelectedCategories, selectedCategories, allCategories,tempSelectedCategories, setTempSelectedCategories}) => {

    return <View
        style={{
            flex: 1,
            display: 'flex',
            backgroundColor: 'white',
            padding: 20,
            justifyContent: 'center',

        }}>

        <Text
            style={{color: 'black', textAlign: 'center',}}
        >
            {translate('choose_your_categories',getLanguage())}

        </Text>
        <MasonryList
            data={allCategories}
            numColumns={2}
            contentContainerStyle={{paddingHorizontal: 1, paddingBottom: 50}}
            showsVerticalScrollIndicator={false}
            renderItem={({item, i}) => {
                return (
                    <TouchableOpacity
                        onPress={() => {
                            if (tempSelectedCategories.includes(item))
                                setTempSelectedCategories(tempSelectedCategories.filter(item1 => item1 !== item))
                            else
                                setTempSelectedCategories([...tempSelectedCategories, item])
                        }}
                        style={{
                                backgroundColor: tempSelectedCategories.includes(item) ? 'black' : 'white',
                                paddingHorizontal: 20,
                                paddingVertical: 12,
                                borderRadius: 100,
                                shadowColor: "#000",
                                elevation: 5,
                                margin: 10,
                            }}>
                        {

                            <Text
                                style={{
                                    color: tempSelectedCategories.includes(item) ? 'white' : 'black',
                                    fontWeight: "600",
                                    fontSize: 14,
                                    opacity: tempSelectedCategories.includes(item) ? 1 : .5,
                                }}
                            >{item}</Text>}
                    </TouchableOpacity>)}}
        />
    </View>
}
export default AddCategory
