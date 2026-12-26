import {FlatList, I18nManager, Image, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import MasonryList from "reanimated-masonry-list";
import Icons from "@expo/vector-icons/MaterialIcons";
import {Entypo} from "@expo/vector-icons";
import React, {useState} from "react";
import {useTheme} from "@react-navigation/native";
import {BlurView} from '@react-native-community/blur';
import {downloadAndSavePhoto, translate} from "../../BackEnd/Gets";

const FlaTCategories = ({showedCategories, selectedCategory, setSelectedCategory}) => {
    const {colors} = useTheme();

    colors.primary = "#000000";

    return <FlatList
        data={showedCategories}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
            paddingHorizontal: 16,
            gap: 12,
        }}
        renderItem={({item, index}) => {
            const isSelected = selectedCategory === item;
            const isAll = selectedCategory === 'All';
            const isSale = selectedCategory === 'Sale';
            return (
                <>
                    {
                        index === 0 &&
                        <TouchableOpacity
                            onPress={() => setSelectedCategory("All")}
                            style={{
                                backgroundColor: isAll ? colors.primary : colors.card,
                                paddingHorizontal: 20,
                                paddingVertical: 12,
                                borderRadius: 100,
                                shadowColor: "#000",
                                elevation: 5,
                                margin: 5,

                            }}
                        >
                            <Text
                                style={{
                                    color: isAll ? colors.background : colors.text,
                                    fontWeight: "600",
                                    fontSize: 14,
                                    opacity: isAll ? 1 : 0.5,
                                }}
                            >{translate('all')}
                            </Text>
                        </TouchableOpacity>
                    }
                    {
                        index === 0 &&
                        <TouchableOpacity
                            onPress={() => setSelectedCategory("Sale")}
                            style={{
                                backgroundColor: isSale ? colors.primary : colors.card,
                                paddingHorizontal: 20,
                                paddingVertical: 12,
                                borderRadius: 100,
                                shadowColor: "#000",
                                elevation: 5,
                                margin: 5,

                            }}
                        >
                            <Text
                                style={{
                                    color: isSale ? colors.background : colors.text,
                                    fontWeight: "600",
                                    fontSize: 14,
                                    opacity: isSale ? 1 : 0.5,
                                }}
                            >
                                {translate('sale')}
                            </Text>
                        </TouchableOpacity>
                    }

                    <TouchableOpacity
                        onPress={() => setSelectedCategory(item)}
                        style={{
                            backgroundColor: isSelected && item !== 'add' ? colors.primary : colors.card,
                            paddingHorizontal: 20,
                            paddingVertical: 12,
                            borderRadius: 100,
                            shadowColor: "#000",
                            elevation: 5,
                            margin: 5,
                        }}
                    >
                        <Text
                            style={{
                                color: isSelected ? colors.background : colors.text,
                                fontWeight: "600",
                                fontSize: 14,
                                opacity: isSelected ? 1 : 0.5,
                            }}
                        >
                            {item}
                        </Text>
                    </TouchableOpacity>
                </>
            );
        }}
    />

}

const Items = ({navigation, viewProducts, user, filter,existFilter}) => {
    const {colors} = useTheme();
    const [visibleItems, setVisibleItems] = useState([]);
    const onViewableItemsChanged = ({viewableItems}) => {
        setVisibleItems(viewableItems);
    };

    function containsAnyElement(b, a) {
        return a.some(item => b.includes(item));
    }
    return <MasonryList
        data={viewProducts}
        numColumns={2}
        contentContainerStyle={{paddingHorizontal: 12}}
        showsVerticalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        keyExtractor={(item) => item.id}
        renderItem={({item, i}) => (
            (!existFilter || ((
                item.price >= filter.startPrice && item.price < filter.endPrice) && (
                filter.isAllColorsSelected === true || containsAnyElement(filter.selectedColors, item.colors)) && (
                filter.isAllSizesSelected === true || containsAnyElement(filter.selectedSizes, item.sizes)) && (
                filter.isAllCategoriesSelected === true || filter.selectedCategories.includes(item.category))
            )) &&
            <>
                <TouchableOpacity style={{padding: 6}}
                                  onPress={() => {
                                      navigation.navigate('OneProduct', {item: item, user: user});
                                  }}
                >
                    <View
                        style={{
                            aspectRatio: i === 0 ? 1 : 2 / 3,
                            position: "relative",
                            overflow: "hidden",
                            borderRadius: 24,
                        }}
                    >
                        <Image
                            source={{
                                uri: item.imageUrl,
                            }}
                            resizeMode="cover"
                            style={StyleSheet.absoluteFill}
                        />

                        <View
                            style={[
                                StyleSheet.absoluteFill,
                                {
                                    padding: 12,
                                },
                            ]}
                        >
                            {
                                item.existSale &&
                                <View
                                    style={{
                                        flexDirection: "row",
                                        alignItems: "center",
                                        width: 120,
                                        height: 20,
                                        backgroundColor: 'rgb(255,49,49)',
                                        position: "absolute",
                                        top: 25,
                                        borderWidth: .2,
                                        borderColor: "#fff",
                                        left: -25,
                                        transform: [{rotate: translate('off_degree')}],
                                        justifyContent: "center",

                                    }}>
                                    <Text
                                        style={{
                                            color: "#fff",
                                            fontSize: 12,
                                        }}
                                    >
                                        {
                                            parseInt(100 - item.price * 100 / item.insteadOf)
                                        }% {translate('off')}
                                    </Text>
                                </View>
                            }
                            <View style={{flexDirection: "row-reverse", gap: 8, padding: 4}}>
                            </View>
                            <View style={{flex: 1}}/>
                            <View
                                tint="dark"
                                style={{
                                    flexDirection: "row",
                                    alignItems: "center",
                                    padding: 6,
                                    borderRadius: 100,
                                    overflow: "hidden",
                                    backgroundColor: "rgba(0,0,0,0.2)",
                                    justifyContent: "space-between",
                                }}
                                intensity={30}

                            >
                                <Text
                                    style={{

                                        fontSize: 16,
                                        fontWeight: "600",
                                        color: "#fff",
                                        marginLeft: 8,
                                    }}
                                    numberOfLines={1}
                                >
                                    ${item.price}
                                </Text>
                                <TouchableOpacity
                                    style={{
                                        marginRight: 8,
                                        paddingHorizontal: 12,
                                        paddingVertical: 8,
                                        borderRadius: 100,
                                        backgroundColor: "#fff",
                                    }}
                                    onPress={() => {
                                        downloadAndSavePhoto(item.imageUrl, "Offline Shop");
                                    }}
                                >
                                    <Entypo name="download" size={14} color='grey'/>
                                </TouchableOpacity>
                            </View>

                        </View>
                    </View>
                </TouchableOpacity>
            </>

        )}
        onEndReachedThreshold={0.1}
    />
}
export {Items, FlaTCategories}
