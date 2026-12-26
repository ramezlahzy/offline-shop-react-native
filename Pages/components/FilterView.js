import {View, Text, TouchableOpacity, ScrollView} from "react-native";
import React, {ReactNode, useState} from "react";
import {useTheme} from "@react-navigation/native";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import Icons from "@expo/vector-icons/MaterialIcons";
import PriceRangeSelector from "./PriceRangeSelector";
import {BottomSheetScrollView} from "@gorhom/bottom-sheet";
import {COLORS, getLanguage, Sizes, translate} from "../../BackEnd/Gets";

const MAX_PRICE = 5000;

const FilterView = ({setExistFilter, CATEGORIES, closeFilterModal, setFilter}) => {
    const [startPrice, setStartPrice] = useState(100);
    const [endPrice, setEndPrice] = useState(3000);
    const theme = useTheme();
    const insets = useSafeAreaInsets();
    const [selectedColors, setSelectedColors] = useState([]);
    const [selectedSizes, setSelectedSizes] = useState([]);
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [isAllColorsSelected, setIsAllColorsSelected] = useState(true);
    const [isAllSizesSelected, setIsAllSizesSelected] = useState(true);
    const [isAllCategoriesSelected, setIsAllCategoriesSelected] = useState(true);
    return (
        <View style={{flex: 1}}>
            <BottomSheetScrollView style={{flex: 1}}>
                <View style={{paddingVertical: 24, gap: 24}}>
                    <View
                        style={{
                            flexDirection: "row",
                            alignItems: "center",
                            paddingHorizontal: 24,
                        }}
                    >
                        <Text
                            style={{

                                fontSize: 20,
                                fontWeight: "700",
                                color: theme.colors.text,
                            }}
                        >
                            {translate("filter")}
                        </Text>
                        <TouchableOpacity>
                            <Text
                                style={{
                                    color: theme.colors.text,
                                    opacity: 0.5,
                                }}
                            >
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {
                     getLanguage() === 'en' &&
                    <PriceRangeSelector
                        minPrice={0}
                        maxPrice={MAX_PRICE}
                        startPrice={startPrice}
                        endPrice={endPrice}
                        onStartPriceChange={setStartPrice}
                        onEndPriceChange={setEndPrice}

                    />
                    }
                    <View style={{paddingHorizontal: 24}}>
                        <Text style={{fontSize: 16, fontWeight: "600", marginBottom: 12}}>
                            {translate("color")}
                        </Text>
                        <View style={{flexDirection: "row", flexWrap: "wrap", gap: 12}}>
                            <Chip label="All"
                                  isSelected={isAllColorsSelected}
                                  setAllItems={setSelectedColors}
                                  allItems={selectedColors}
                                  item={"All"}
                                  isAllSelected={isAllColorsSelected}
                                  setIsAllSelected={setIsAllColorsSelected}
                            />
                            {COLORS.map((item, i) => {
                                return (
                                    <Chip
                                        allItems={selectedColors}
                                        setAllItems={setSelectedColors}
                                        setIsAllSelected={setIsAllColorsSelected}
                                        item={item}
                                        left={
                                            <View
                                                style={{
                                                    backgroundColor: item,
                                                    width: 16,
                                                    height: 16,
                                                    borderRadius: 8,
                                                }}
                                            />
                                        }
                                        isSelected={
                                            selectedColors.includes(item)
                                        }
                                    />
                                );
                            })}
                        </View>
                    </View>
                    <View style={{paddingHorizontal: 24}}>
                        <Text style={{fontSize: 16, fontWeight: "600", marginBottom: 12}}>
                            {translate("size")}
                        </Text>
                        <View style={{flexDirection: "row", flexWrap: "wrap", gap: 12}}>
                            <Chip label="All"
                                  isSelected={isAllSizesSelected}
                                  setAllItems={setSelectedSizes}
                                  allItems={selectedSizes}
                                  item={"All"}
                                  isAllSelected={isAllSizesSelected}
                                  setIsAllSelected={setIsAllSizesSelected}
                            />
                            {Sizes.map((item, i) => {
                                return (
                                    <Chip
                                        allItems={selectedSizes}
                                        setAllItems={setSelectedSizes}
                                        setIsAllSelected={setIsAllSizesSelected}
                                        item={item}
                                        label={item}
                                        isSelected={
                                            selectedSizes.includes(item)
                                        }
                                    />
                                );
                            })}
                        </View>
                    </View>

                    <View style={{paddingHorizontal: 24}}>
                        <Text style={{fontSize: 16, fontWeight: "600", marginBottom: 12}}>
                            {translate("category")}
                        </Text>
                        <View style={{flexDirection: "row", flexWrap: "wrap", gap: 12}}>
                            <Chip label="All"
                                  isSelected={isAllCategoriesSelected}
                                  setAllItems={setSelectedCategories}
                                  allItems={selectedCategories}
                                  item={"All"}
                                  isAllSelected={isAllCategoriesSelected}
                                  setIsAllSelected={setIsAllCategoriesSelected}
                            />
                            {CATEGORIES.map((item, i) => {
                                return (
                                    <Chip
                                        allItems={selectedCategories}
                                        setAllItems={setSelectedCategories}
                                        setIsAllSelected={setIsAllCategoriesSelected}
                                        item={item}
                                        label={item}
                                        isSelected={
                                            selectedCategories.includes(item)
                                        }
                                    />
                                );
                            })}
                        </View>
                    </View>

                </View>
            </BottomSheetScrollView>
            <View
                style={{
                    padding: 24,
                    paddingBottom: 24 + insets.bottom,
                }}
            >
                <TouchableOpacity
                    style={{
                        backgroundColor: theme.colors.primary,
                        height: 64,
                        borderRadius: 64,
                        alignItems: "center",
                        justifyContent: "center",
                        position: "relative",
                    }}
                    onPress={() => {
                        setExistFilter(true)
                        setFilter({
                            startPrice: startPrice,
                            endPrice: endPrice,
                            selectedColors: selectedColors,
                            selectedSizes: selectedSizes,
                            selectedCategories: selectedCategories,
                            isAllColorsSelected: isAllColorsSelected,
                            isAllSizesSelected: isAllSizesSelected,
                            isAllCategoriesSelected: isAllCategoriesSelected,
                        })
                        closeFilterModal()
                    }}
                >
                    <Text
                        style={{
                            fontSize: 16,
                            fontWeight: "600",
                            color: theme.colors.background,
                        }}
                    >
                        {translate("apply")}
                    </Text>

                    <View
                        style={{
                            backgroundColor: theme.colors.card,
                            width: 40,
                            aspectRatio: 1,
                            borderRadius: 40,
                            alignItems: "center",
                            justifyContent: "center",
                            position: "absolute",
                            top: 12,
                            right: 12,
                            bottom: 12,
                        }}
                    >
                        <Icons name="arrow-forward" size={24} color={theme.colors.text}/>
                    </View>
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default FilterView;

const Chip = ({
                  isSelected,
                  left,
                  allItems,
                  setAllItems,
                  item,
                  isAllSelected,
                  setIsAllSelected,
                  label,
              }) => {
    const theme = useTheme();

    return (
        <TouchableOpacity
            onPress={() => {
                if (item === "All") {
                    setIsAllSelected(!isAllSelected)
                    setAllItems([])
                    return
                }
                setIsAllSelected(false)
                if (isSelected) {
                    setAllItems(allItems.filter((i) => i !== item));
                } else {
                    setAllItems([...allItems, item]);
                }
            }}
            style={{
                paddingHorizontal: 16,
                paddingVertical: 10,
                borderRadius: 100,
                backgroundColor: isSelected
                    ? theme.colors.text
                    : theme.colors.background,
                flexDirection: "row",
                alignItems: "center",
            }}
        >
            {!!left && <View style={{marginRight: 0}}>{left}</View>}
            {
                label &&
                <Text
                    style={{
                        fontSize: 14,
                        color: isSelected
                            ? theme.colors.background
                            : theme.colors.text,

                    }}>
                    {label}
                </Text>
            }
        </TouchableOpacity>
    );
};
