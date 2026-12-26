import {View, Text, TouchableOpacity, Image, StyleSheet, ScrollView, ToastAndroid} from "react-native";
import React, {useEffect, useRef, useState} from "react";
import * as FileSystem from 'expo-file-system';
import {
    SafeAreaView,
    useSafeAreaInsets,
} from "react-native-safe-area-context";
import {useTheme} from "@react-navigation/native";
import Icons from "@expo/vector-icons/MaterialIcons";
import {StatusBar} from "expo-status-bar";
import BottomSheet from "@gorhom/bottom-sheet";
import {AntDesign} from '@expo/vector-icons';
import * as Permissions from 'expo-permissions';
import * as MediaLibrary from "expo-media-library";
import {COLORS, downloadAndSavePhoto, getLanguage, loadProduct, loadUser, translate} from "../../BackEnd/Gets";
import {
    displayAd,
    loadDislikedProducts, loadLikedProducts,
    makeDislikeUpload,
    makeLikeUpload,
    removeDislikeUpload,
    removeLikeUpload
} from "../../BackEnd/Gets";
import Spinner from "react-native-loading-spinner-overlay/src";
import dynamicLinks from "@react-native-firebase/dynamic-links";

const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "3XL"];

const OneProduct = ({navigation, route}) => {
        const {item} = route.params;
        const [product, setProduct] = useState(item)
        const [user, setUser] = useState(route.params?.user)
        const [rate, setRate] = useState(0)
        const [userLikes, setUserLikes] = useState([])
        const [userDislikes, setUserDislikes] = useState([])
        const [loading, setLoading] = useState(false)

        useEffect(() => {
            if (product === undefined && user === undefined) {
                setLoading(true)
                loadUser(route.params?.userId, setUser).then(r => {
                    loadProduct(route.params?.productId, setProduct).then(r => {
                        setLoading(false)
                    }).catch(e => {
                        setLoading(false)
                    })
                }).catch(e => {
                    setLoading(false)
                })

            }
        }, [])
        useEffect(() => {
            if (user && product) {
                loadDislikedProducts(user.id, setUserDislikes)
                loadLikedProducts(user.id, setUserLikes)
                if (product.likes + product.dislikes !== 0) {
                    setRate(((product.likes) / (product.likes + product.dislikes)) * 5);
                }
                displayAd()
            }

        }, [product, user])
        useEffect(() => {
            if (product && user) {

                if (userLikes.includes(product.id)) {
                    setLike(true);
                } else
                    setLike(false)
                if (userDislikes.includes(product.id)) {
                    setDislike(true);
                } else
                    setDislike(false)
            }

        }, [userLikes, userDislikes])
        const [like, setLike] = useState(false)
        const [dislike, setDislike] = useState(false);

        const makeLike = () => {
            if (like) {
                setLike(false)
                product.likes--;
                removeLikeUpload(user.id, product.id)
            } else {
                setLike(true)
                product.likes++;
                if (dislike) {
                    setDislike(false)
                    product.dislikes--;
                }
                makeLikeUpload(user.id, product.id)
            }
        }
        const makeDislike = () => {
            if (dislike) {
                setDislike(false)
                product.dislikes--;
                removeDislikeUpload(user.id, product.id)
            } else {
                setDislike(true)
                product.dislikes++;
                if (like) {
                    setLike(false)
                    product.likes--;
                }
                makeDislikeUpload(user.id, product.id)
            }
        }
        const handleDownloadPhoto = () => {
            downloadAndSavePhoto(product.imageUrl, "Offline Shop");
        };
        const {colors} = useTheme();
        const insets = useSafeAreaInsets();
        const handleDynamicLink = link => {
            if (link.url) {
                navigation.navigate('Splash', {link: link.url})
            }
        };

        useEffect(() => {
            const unsubscribe = dynamicLinks().onLink(handleDynamicLink);
            return () => unsubscribe();
        }, []);

        return (
            <View style={{flex: 1}}>
                <Spinner visible={loading}/>
                {
                    product &&
                    <Image
                        source={{
                            uri: product.imageUrl
                        }}
                        style={{flex: 1}}
                    />
                }

                <SafeAreaView
                    edges={["top"]}
                    style={{position: "absolute", top: 0, left: 0, right: 0}}
                >
                    <StatusBar style="light"/>
                    <View
                        style={{
                            flexDirection: "row",
                            alignItems: "center",
                            padding: 20,
                            gap: 8,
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
                        <View style={{flex: 1}}/>

                        <TouchableOpacity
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
                            onPress={() => handleDownloadPhoto()}
                        >
                            <AntDesign name="download" size={24} color="#fff"/>
                        </TouchableOpacity>
                    </View>
                </SafeAreaView>

                <BottomSheet
                    detached
                    snapPoints={[64, '70%']}
                    index={0}
                    style={{marginHorizontal: 20}}
                    bottomInset={insets.bottom + 20}
                    backgroundStyle={{
                        borderRadius: 24,
                        backgroundColor: colors.background,
                    }}
                    handleIndicatorStyle={{
                        backgroundColor: colors.primary,
                    }}
                >

                    {
                        product && user &&
                        <View style={{padding: 16, gap: 16, flex: 1}}>
                            <Text style={{fontSize: 20, fontWeight: "600", color: colors.text}}>
                                {product.name}
                            </Text>

                            <View style={{flexDirection: "row", alignItems: "center", gap: 8}}>
                                <View style={{flex: 1}}>
                                    <View style={{flexDirection: "row", gap: 2}}>
                                        {new Array(5).fill("").map((_, i) => (
                                            <Icons
                                                key={i}
                                                name={i < rate ? "star" : "star-border"}
                                                color="#facc15"
                                                size={20}
                                            />
                                        ))}
                                    </View>

                                </View>

                                <View
                                    style={{
                                        flexDirection: "row",
                                        alignItems: "center",
                                        gap: 6,
                                        backgroundColor: colors.primary,
                                        padding: 6,
                                        borderRadius: 100,
                                    }}
                                >
                                    <TouchableOpacity
                                        onPress={() => makeLike()}
                                        style={{
                                            backgroundColor: colors.card,
                                            width: 34,
                                            aspectRatio: 1,
                                            alignItems: "center",
                                            justifyContent: "center",
                                            borderRadius: 34,
                                        }}
                                    >
                                        {
                                            like && <AntDesign name="like1" size={24} color="black"/>
                                        }
                                        {
                                            !like && <AntDesign name="like2" size={24} color="black"/>
                                        }
                                    </TouchableOpacity>
                                    <View
                                        style={{
                                            width: 14,
                                        }}
                                    >
                                    </View>
                                    <TouchableOpacity
                                        onPress={() => makeDislike()}
                                        style={{
                                            backgroundColor: colors.card,
                                            width: 34,
                                            aspectRatio: 1,
                                            alignItems: "center",
                                            justifyContent: "center",
                                            borderRadius: 34,
                                        }}
                                    >
                                        {
                                            dislike && <AntDesign name="dislike1" size={24} color="black"/>
                                        }
                                        {
                                            !dislike && <AntDesign name="dislike2" size={24} color="black"/>
                                        }

                                    </TouchableOpacity>
                                </View>
                            </View>

                            <View>
                                <View style={{flexDirection: "row", alignItems: "center"}}>
                                    <Text style={{color: colors.text, opacity: 0.5}}>
                                        {translate('available_sizes',getLanguage())}
                                    </Text>
                                </View>

                                <View
                                    style={{
                                        flexDirection: "row",
                                        flexWrap: "wrap",
                                        gap: 6,
                                        marginTop: 6,
                                    }}
                                >
                                    {SIZES.map((s, i) => (
                                        <TouchableOpacity
                                            key={i}
                                            style={{
                                                width: 44,
                                                height: 44,
                                                alignItems: "center",
                                                justifyContent: "center",
                                                backgroundColor: product.sizes.find(
                                                    (size) => size === s
                                                ) ? colors.primary : colors.card,
                                                borderRadius: 44,
                                            }}
                                        >
                                            <Text
                                                style={{
                                                    color: product.sizes.find(
                                                        (size) => size === s
                                                    ) ? colors.card : colors.text,
                                                    fontWeight: "600",
                                                    fontSize: 16,
                                                }}
                                            >
                                                {s}
                                            </Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            </View>
                            <View>
                                <View style={{flexDirection: "row", alignItems: "center"}}>
                                    <Text style={{color: colors.text, opacity: 0.5}}>
                                        {
                                            translate('available_colors',getLanguage())
                                        }
                                    </Text>
                                </View>

                                <View
                                    style={{
                                        flexDirection: "row",
                                        flexWrap: "wrap",
                                        gap: 6,
                                        marginTop: 6,
                                    }}
                                >
                                    {COLORS.map((s, i) => (
                                        <TouchableOpacity
                                            key={i}
                                            style={{
                                                width: 34,
                                                height: 34,
                                                alignItems: "center",
                                                justifyContent: "center",
                                                backgroundColor: s,
                                                borderRadius: 44,
                                                opacity: product.colors.includes(s) ? 1 : 0.05,
                                                borderColor: 'black',
                                                borderWidth: product.colors.includes(s) ? 2 : 1,
                                            }}
                                        >

                                        </TouchableOpacity>
                                    ))}
                                </View>
                            </View>

                            <View>
                                <Text
                                    style={{
                                        fontSize: 16,
                                        fontWeight: "600",
                                        marginBottom: 6,
                                        color: colors.text,
                                    }}
                                >
                                    {translate('description',getLanguage())}
                                </Text>
                                <Text
                                    style={{color: colors.text, opacity: 0.75, maxHeight: 80}}
                                    numberOfLines={3}
                                >
                                    {product.description}
                                </Text>

                            </View>

                            <View style={{flex: 1}}/>
                            <View style={{flexDirection: "row", alignItems: "center", gap: 16}}>
                                <View style={{flex: 1}}>
                                    <Text
                                        style={{color: colors.text, opacity: 0.75, marginBottom: 4}}
                                    >
                                        {translate('total',getLanguage())}
                                    </Text>
                                    <Text
                                        style={{color: colors.text, fontSize: 18, fontWeight: "600"}}
                                    >{
                                        product.price
                                    } LE
                                    </Text>

                                </View>
                                <View style={{flex: 1}}>
                                    <Text
                                        style={{color: colors.text, opacity: 0.75, marginBottom: 4}}
                                    >
                                        {translate('instead_of',getLanguage())}
                                    </Text>
                                    <Text
                                        style={{
                                            color: colors.text, fontSize: 18, fontWeight: "300",
                                            textDecorationLine: 'line-through',
                                        }}
                                    >{
                                        product.insteadOf
                                    } LE
                                    </Text>

                                </View>
                                <TouchableOpacity
                                    style={{
                                        backgroundColor: colors.primary,
                                        height: 64,
                                        borderRadius: 64,
                                        alignItems: "center",
                                        justifyContent: "center",
                                        position: "relative",
                                        flexDirection: "row",
                                        padding: 12,
                                    }}
                                    onPress={() => {
                                        navigation.navigate('OneShop', {shopId: product.userId, userId: user.id})
                                    }}
                                >
                                    <View
                                        style={{
                                            backgroundColor: colors.card,
                                            width: 40,
                                            aspectRatio: 1,
                                            borderRadius: 40,
                                            alignItems: "center",
                                            justifyContent: "center",
                                        }}
                                    >
                                        <Image source={{uri: product.shopImage}}
                                               style={{width: 40, height: 40, borderRadius: 40}}/>
                                    </View>
                                    <Text
                                        style={{
                                            fontSize: 16,
                                            fontWeight: "600",
                                            color: colors.background,
                                            paddingHorizontal: 16,
                                        }}
                                    >
                                        {product.shopName}
                                    </Text>

                                </TouchableOpacity>
                            </View>
                        </View>
                    }
                </BottomSheet>
            </View>
        );
    }
;

export default OneProduct;
