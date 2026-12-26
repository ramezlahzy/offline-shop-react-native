import {
    Text,
    TouchableOpacity,
    View,
    Image,
    StyleSheet,
    ScrollView, RefreshControl, FlatList,
} from "react-native";
import  {FlaTCategories, Items} from "../components/AllItems";
import {BottomSheetModal} from "@gorhom/bottom-sheet";
import CustomBackdrop from "../components/CustomBackdrop";
import React, {useCallback, useEffect, useRef, useState} from "react";
import {useTheme} from "@react-navigation/native";
import Info from "../Navigation/Shops/Info";
import {SafeAreaView} from "react-native-safe-area-context";
import Icons from "@expo/vector-icons/MaterialIcons";
import {
    displayAd, getLanguage,
    loadAllShopProducts,
    loadShop,
    loadUser,
    makeFollowUpload,
    removeFollowUpload, translate
} from "../../BackEnd/Gets";
import LoadingOneShop from "./LoadingOneShop";

const OneShop = ({navigation, route}) => {
    const {shopId, userId} = route.params;
    const [user, setUser] = useState(null);
    const [shop, setShop] = useState(null);
    const [shopName, setShopName] = useState('');
    const [shopUserProfile, setShopUserProfile] = useState(null);
    const [follow, setFollow] = useState(false);
    const [followers, setFollowers] = useState(0);
    const [shopImage, setShopImage] = useState('');
    const [loading, setLoading] = useState(false);
    const [shopCategories, setShopCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [allProductsShuffled, setAllProductsShuffled] = useState([]);
    const [allProducts, setAllProducts] = useState([]);
    const [isLoadingOneShop, setIsLoadingOneShop] = useState(false);
    useEffect(() => {
        const shuffled = allProducts.sort(() => 0.5 - Math.random());
        if (selectedCategory === 'All') {
            setAllProductsShuffled(shuffled)
        } else if (selectedCategory === 'Sale') {
            const products = shuffled.filter(product => product.existSale)
            setAllProductsShuffled(products)
        } else {
            const products = shuffled.filter(product => product.category === selectedCategory)
            setAllProductsShuffled(products)
        }
    }, [allProducts, selectedCategory])
    useEffect(() => {
        refresh()
        displayAd()

    }, [])
    const {colors} = useTheme();
    colors.primary = "#000000";
    const bottomSheetModalRef = useRef(null);
    const openFilterModal = useCallback(() => {
        bottomSheetModalRef.current?.present();
    }, []);
    useEffect(() => {
        if (shopUserProfile) {
            setShopName(shopUserProfile.name)
            setShopImage(shopUserProfile.imageUrl)
        }
        if (shop) {

            setFollowers(shop.followers)
            setShopCategories(shop.selectedCategories)
        }
        if (user)
            setFollow(user.following.includes(shopId))
    }, [shopUserProfile, shop, user])
    const refresh = () => {
        setLoading(true)
        setIsLoadingOneShop(true)
        loadShop(shopId, setShop).then(r => {
            loadUser(userId, setUser).then(r => {
                loadUser(shopId, setShopUserProfile).then(r => {
                    loadAllShopProducts(shopId, setAllProducts).then(r => {
                        setLoading(false)
                        setIsLoadingOneShop(false)
                    })
                })
            })
        }).catch(e => {
            setLoading(false)
            setIsLoadingOneShop(false)
        })
    }
    const onRefresh = () => {
        refresh()
    };
    return (<ScrollView
            refreshControl={
                <RefreshControl
                    refreshing={loading}
                    onRefresh={onRefresh}
                />
            }
        >
            {
                isLoadingOneShop && <LoadingOneShop/>
            }
            {
                !isLoadingOneShop && <>
                    <SafeAreaView
                        edges={["top"]}
                        style={{
                            position: "absolute", top: 0, left: 0, right: 0,
                            zIndex: 1,
                        }}
                    >
                        <View
                            style={{
                                flexDirection: "row",
                                alignItems: "center",
                                padding: 20,
                                gap: 8,
                                zIndex: 1,
                            }}
                        >
                            <TouchableOpacity
                                onPress={() => navigation.goBack()}
                                style={{
                                    width: 52,
                                    aspectRatio: 1,
                                    alignItems: "center",
                                    justifyContent: "center",
                                    borderRadius: 52,
                                    borderWidth: 1,
                                    borderColor: "#fff",
                                    backgroundColor: 'rgba(168,168,168,0.6)',
                                }}
                            >
                                <Icons name="arrow-back" size={24} color={"#fff"}/>
                            </TouchableOpacity>
                        </View>
                    </SafeAreaView>
                    <View
                        style={styles.header}
                    >

                        <View style={{
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'flex-start',
                            alignItems: 'flex-start',

                        }}>
                            <View
                                style={{
                                    display: 'flex',
                                    flexDirection: 'row',
                                }}
                            >
                                <Image
                                    source={{uri: shopImage}}
                                    style={{
                                        width: 60,
                                        height: 60,
                                        borderRadius: 40,
                                    }}
                                />
                                <View style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'center', left: 20,
                                }}
                                >
                                    <Text style={{fontWeight: 500, fontSize: 24, color: 'black'}}>{shopName}</Text>
                                    <Text style={{fontWeight: 400, fontSize: 13, color: 'grey'}}>{followers} {translate('follower',getLanguage())}</Text>
                                </View>
                            </View>
                            <View
                                style={{
                                    display: 'flex',
                                    flexDirection: 'row',
                                    width: '100%',
                                    marginTop: 20,
                                }}
                            >
                                <TouchableOpacity
                                    style={[styles.followButton, {backgroundColor: follow ? 'white' : 'black',}]}
                                    onPress={() => {
                                        if (follow) {
                                            removeFollowUpload(userId, shopId)
                                            setFollow(false)
                                        } else {
                                            makeFollowUpload(userId, shopId)
                                            setFollow(true)
                                        }
                                    }}
                                >
                                    <Text
                                        style={{
                                            textAlign: 'center',
                                            color: follow ? 'black' : 'white',
                                        }}
                                    >
                                        {
                                            follow ? translate('following',getLanguage()) : translate('follow',getLanguage())
                                        }
                                    </Text>
                                    <Icons name={follow ? "check" : "add"} size={18} color={follow ? "black" : "white"}/>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={{
                                        backgroundColor: 'white',
                                        borderRadius: 20,
                                        height: 40,
                                        width: 100,
                                        justifyContent: 'center',
                                        shadowColor: "#000",
                                        elevation: 5,
                                    }}
                                    onPress={() => {
                                        openFilterModal()
                                    }}
                                >
                                    <Text
                                        style={{
                                            textAlign: 'center',

                                        }}
                                    >
                                        {translate('more_info')}
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                    <FlaTCategories showedCategories={shopCategories} selectedCategory={selectedCategory}
                                    setSelectedCategory={setSelectedCategory}/>
                    <Items navigation={navigation} viewProducts={allProductsShuffled}
                           user={user}
                    />
                    <BottomSheetModal
                        snapPoints={["85%"]}
                        index={0}
                        ref={bottomSheetModalRef}
                        backdropComponent={(props) => <CustomBackdrop {...props} />}
                        backgroundStyle={{
                            borderRadius: 24,
                            backgroundColor: colors.card,
                        }}
                        handleIndicatorStyle={{
                            backgroundColor: colors.primary,
                        }}
                    >
                        <Info
                            shop={shop}
                            user={shopUserProfile}
                        />
                    </BottomSheetModal>
                </>
            }
        </ScrollView>
    )
}
const styles = StyleSheet.create({
    followButton: {
        borderRadius: 20,
        height: 40,
        padding: 10,
        marginRight: 20,
        justifyContent: 'center',
        shadowColor: "#000",
        elevation: 5,
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
    },
    header: {
        padding: 20,
        paddingTop: 100,
        backgroundColor: 'white',
        width: '100%',
        alignSelf: 'center',
        borderRadius: 40,
        marginBottom: 20,
        shadowColor: "#000",
        elevation: 5,
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'center',
        display: 'flex',
    },
    container: {
        flex: 1,
        backgroundColor: 'white',

    },
    text3: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 18,
    },
    touchable: {
        backgroundColor: 'rgb(19,19,19)',
        width: 150, // Set the width of the button
        height: 50, // Set the height of the button
        borderRadius: 100, // Set the border radius of the button
        justifyContent: 'center',
        alignItems: 'center',
    },
    view6: {
        display: 'flex', flexDirection: 'row', justifyContent: 'space-around', marginTop: 20,
        alignItems: 'center'
    },
    text2: {
        alignSelf: 'center',
        fontSize: 20,
        fontWeight: 300,
        width: '80%',
        color: 'rgb(126,126,126)'
    },
    text1: {alignSelf: 'center', fontSize: 40, fontWeight: 500},
    view4: {
        marginBottom: 30,
        borderRadius: 40,
        display: 'flex',
        padding: 10

    },
    view3: {
        marginEnd: 20,
        marginTop: 20,
        backgroundColor: 'white',
        padding: 10,
        borderRadius: 10
    },
    view2: {
        marginStart: 20,
        marginTop: 20,
        backgroundColor: 'white',
        padding: 10,
        borderRadius: 10,
    },
    view1: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        position: 'absolute',
        width: '100%'
    },
    image: {
        flex: 2, height: 500,
        backgroundColor: 'black',
        width: '100%',
        alignSelf: 'center',
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
    }
});
export default OneShop;
