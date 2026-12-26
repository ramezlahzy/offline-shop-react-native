import {
    View,
    Text,
    ScrollView,
    Image,
    TouchableOpacity,
    StyleSheet,
    FlatList, RefreshControl, Platform,
} from "react-native";
import React, {useCallback, useEffect, useRef, useState} from "react";
import {SafeAreaView} from "react-native-safe-area-context";
import {useRoute, useTheme} from "@react-navigation/native";
import Icons from "@expo/vector-icons/MaterialIcons";
import {BottomSheetModal} from "@gorhom/bottom-sheet";
import CustomBackdrop from "../../components/CustomBackdrop";
import FilterView from "../../components/FilterView"
import {FlaTCategories, Items} from "../../components/AllItems"
import {auth} from "../../../firebase";
import {
    displayAd,
    getLanguage,
    loadAllCategories,
    loadAllProducts,
    loadBestSales,
    loadUser,
    translate
} from "../../../BackEnd/Gets";
import LoadingHomeScreen from "./LoadingHomeScreen";
import Banner from "../../Ads/Banner";
import * as Notifications from 'expo-notifications';
import * as Device from "expo-device";
import Constants from "expo-constants";

Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: false,
        shouldSetBadge: false,
    }),
});

const HomeScreen = ({navigation}) => {
    const {colors} = useTheme();
    useEffect( () => {

    }, [userId]);

    colors.primary = "#000000";
    const [userId, setUserId] = useState(auth.currentUser.uid);
    const [loading, setLoading] = useState(false);
    const [userProfile, setUserProfile] = useState({});
    const [profileImage, setProfileImage] = useState('null');
    const [profileName, setProfileName] = useState(null);
    const [allProducts, setAllProducts] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(translate('all',getLanguage()));
    const [allCategories, setAllCategories] = useState([]);
    const [allProductsShuffled, setAllProductsShuffled] = useState([]);
    const [isLoadingHome, setIsLoadingHome] = useState(false);
    const [salesProducts, setSalesProducts] = useState([]);
    const [salesProductsShuffled, setSalesProductsShuffled] = useState([]);
    const [existFilter, setExistFilter] = useState(false);
    const [filter, setFilter] = useState({});
    if (userId === null) {
        navigation.replace('Login')
    }
    useEffect(() => {
        setProfileImage(userProfile.imageUrl);
        setProfileName(userProfile.name);
    }, [userProfile])
    useEffect(() => {
        const shuffled = allProducts.sort(() => 0.5 - Math.random());
        if (selectedCategory === translate('all',getLanguage())) {
            setAllProductsShuffled(shuffled)
        } else if (selectedCategory === translate('sale',getLanguage())) {
            const products = shuffled.filter(product => product.existSale)
            setAllProductsShuffled(products)
        } else {
            const products = shuffled.filter(product => product.category === selectedCategory)
            setAllProductsShuffled(products)
        }
    }, [allProducts, selectedCategory])
    useEffect(() => {
        setIsLoadingHome(true)
        loadUser(userId, setUserProfile).then(r => {
            loadAllProducts(setAllProducts).then(r => {
                loadAllCategories(setAllCategories).then(r => {
                    loadBestSales(setSalesProducts).then(r => {
                        setIsLoadingHome(false)
                    }).catch(e => {
                        setIsLoadingHome(false)
                    })
                }).catch(e => {
                    setIsLoadingHome(false)
                })
            }).catch(e => {
                setIsLoadingHome(false)
            })
        }).catch(e => {
            setLoading(false)
            setIsLoadingHome(false)
        });

        displayAd();
    }, [userId])
    useEffect(() => {
        const shuffled = salesProducts.sort(() => 0.5 - Math.random());
        setSalesProductsShuffled(shuffled)
    }, [salesProducts])

    const bottomSheetModalRef = useRef(null);

    const handlePresentModalPress = () => {
        bottomSheetModalRef.current.present();
    };
    const openFilterModal = useCallback(() => {
        bottomSheetModalRef.current?.present();
    }, []);
    const closeFilterModal = useCallback(() => {
        bottomSheetModalRef.current?.close();

    }, []);
    const refresh = () => {
        setLoading(true);
        loadUser(userId, setUserProfile).then(r => {
            loadAllProducts(setAllProducts).then(r => {
                loadAllCategories(setAllCategories).then(r => {
                    loadBestSales(setSalesProducts).then(r => {
                        setLoading(false)
                        setIsLoadingHome(false)
                    })
                })
            })
        }).catch(e => {
            setLoading(false)
            setIsLoadingHome(false)
            setIsLoadingHome(false)
        });
    }

    return (
        <ScrollView
            refreshControl={
                <RefreshControl
                    refreshing={loading}
                    onRefresh={refresh}
                />
            }
        >
            {
                !isLoadingHome &&
                <>
                    <SafeAreaView style={{
                        paddingVertical: 24, gap: 24,

                    }}>
                        <>
                            <View
                                style={{
                                    paddingHorizontal: 24,
                                    flexDirection: "row",
                                    gap: 8,
                                }}
                            >
                                <Image
                                    source={{
                                        uri: profileImage,
                                    }}
                                    style={{width: 52, aspectRatio: 1, borderRadius: 52}}
                                    resizeMode="cover"
                                />
                                <View style={{flex: 1}}>
                                    <Text
                                        style={{
                                            fontSize: 18,
                                            fontWeight: "600",
                                            marginBottom: 8,
                                            color: colors.text,
                                        }}
                                        numberOfLines={1}
                                    >
                                        {translate('hi',getLanguage())}, {profileName} 👋
                                    </Text>
                                    <Text
                                        style={{color: colors.text, opacity: 0.75}}
                                        numberOfLines={1}
                                    >
                                        {translate('discover_new_fashion',getLanguage())}
                                    </Text>
                                </View>
                            </View>
                        </>
                        <TouchableOpacity
                            style={{
                                width: '90%',
                                display: 'flex',
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                borderRadius: 52,
                                shadowColor: "#000",
                                backgroundColor: existFilter ? 'lightgreen' : 'white',
                                elevation: 5,
                                alignSelf: 'center',
                            }}
                            onPress={() =>
                                existFilter ?
                                    setExistFilter(false)
                                    :
                                    openFilterModal()
                            }
                        >

                            <View
                                style={{
                                    flex: 1,
                                    display: 'flex',
                                    alignSelf: 'center',
                                    justifyContent: 'center',
                                }}
                            >
                                <Text
                                    style={{
                                        fontSize: 20,
                                        fontWeight: "600",
                                        color: existFilter ? 'white' : 'black',
                                        textAlign: 'center',
                                    }}
                                >
                                    {
                                        existFilter ?
                                            translate('remove_filter',getLanguage())
                                            :
                                            translate('filter',getLanguage())
                                    }
                                </Text>
                            </View>
                            <View
                                style={{
                                    width: 52,
                                    aspectRatio: 1,
                                    alignItems: "center",
                                    justifyContent: "center",
                                    borderRadius: 52,
                                    backgroundColor: colors.primary,
                                }}
                            >
                                {
                                    existFilter ?
                                        <Icons name="remove" size={24} color="white"/>
                                        :
                                        <Icons name="tune" size={24} color="white"/>
                                }
                            </View>
                        </TouchableOpacity>
                        {
                            !existFilter &&

                            <>

                                <View style={{width: '100%', alignItems: 'center'}}>
                                    <Banner/>
                                </View>
                                <View style={{paddingHorizontal: 24}}>
                                    <Text
                                        style={{fontSize: 20, fontWeight: "700", color: colors.text}}
                                    >
                                        {translate('best_sales',getLanguage())}
                                    </Text>
                                    {
                                        salesProductsShuffled.length > 2 &&
                                        <View style={{flexDirection: "row", height: 200, gap: 12}}>
                                            <Card
                                                item={salesProductsShuffled[0]}
                                                user={userProfile}
                                                navigation={navigation}
                                            />
                                            <View style={{flex: 1, gap: 12}}>
                                                <Card
                                                    item={salesProductsShuffled[1]}
                                                    user={userProfile}
                                                    navigation={navigation}
                                                />
                                                <Card
                                                    item={salesProductsShuffled[2]}
                                                    user={userProfile}
                                                    navigation={navigation}
                                                />
                                            </View>
                                        </View>
                                    }
                                </View>
                            </>
                        }
                        <FlaTCategories showedCategories={allCategories} selectedCategory={selectedCategory}
                                        setSelectedCategory={setSelectedCategory}/>
                        <Items viewProducts={allProductsShuffled} navigation={navigation} user={userProfile}
                               filter={filter}
                               existFilter={existFilter}
                        />
                    </SafeAreaView>
                    <BottomSheetModal
                        snapPoints={["85%"]}
                        index={0}
                        ref={bottomSheetModalRef}
                        backdropComponent={(props) => <CustomBackdrop {...props} />}
                        backgroundStyle={{
                            borderRadius: 24,
                            backgroundColor: colors.card,
                        }}
                        handleIndicatorStyle={{backgroundColor: colors.primary}}
                    >
                        <FilterView
                            closeFilterModal={closeFilterModal}
                            CATEGORIES={allCategories}
                            setExistFilter={setExistFilter}
                            setFilter={setFilter}
                        />
                    </BottomSheetModal>
                </>
            }
            {
                isLoadingHome &&
                <>
                    <LoadingHomeScreen/>
                </>
            }
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: 100,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        padding: 16,
        backgroundColor: 'white',
    },
});

export default HomeScreen;

const Card = ({
                  navigation, item, user
              }) => {
    return (
        <TouchableOpacity
            onPress={
                () => {
                    navigation.navigate('OneProduct', {item: item, user: user});
                }
            }
            style={{
                flex: 1,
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
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    bottom: 0,
                    right: 0,
                }}
            />
            <View
                style={{
                    position: "absolute",
                    left: 12,
                    top: 12,
                    paddingHorizontal: 12,
                    paddingVertical: 8,
                    backgroundColor: "rgba(0,0,0,0.25)",
                    borderRadius: 100,
                }}
            >
                <Text style={{fontSize: 14, fontWeight: "600", color: "#fff"}}>
                    ${item.price}
                </Text>
            </View>
        </TouchableOpacity>
    );
};
