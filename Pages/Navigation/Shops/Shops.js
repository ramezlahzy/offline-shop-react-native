import {Text, TouchableOpacity, View, TextInput, Image, StyleSheet, Platform, RefreshControl} from "react-native";
import Icons from "@expo/vector-icons/MaterialIcons";
import React, {useEffect, useState} from "react";
import {useTheme} from "@react-navigation/native";
import {ScrollView} from "react-native-gesture-handler";
import MasonryList from "reanimated-masonry-list";
import {SafeAreaView} from "react-native-safe-area-context";
import {AntDesign} from '@expo/vector-icons';
import {
    getLanguage,
    loadAllShopsProfile,
    loadUser,
    makeFollowUpload,
    removeFollowUpload,
    translate
} from "../../../BackEnd/Gets";
import {auth} from "../../../firebase";
import LoadingShop from "./LoadingShop";

const Shops = ({navigation}) => {
    const {colors} = useTheme();
    const [shopsProfiles, setShopsProfile] = React.useState([])
    const [loading, setLoading] = React.useState(true)
    const [userId, setUserId] = useState(auth.currentUser.uid);
    const [userProfile, setUserProfile] = useState({})
    const [followings, setFollowings] = useState([])
    const [isShopLoading, setIsShopLoading] = useState(false)
    const [searchWord, setSearchWord] = useState('')
    useEffect(() => {
        if (userProfile) {
            setFollowings(userProfile.following)
        }
    }, [userProfile])
    useEffect(() => {
        setIsShopLoading(true)
        loadUser(userId, setUserProfile).then(r =>
            loadAllShopsProfile(setShopsProfile).then(r => {
                    setIsShopLoading(false)
                    setLoading(false)
                }
            ).catch(e => {
                    setIsShopLoading(false)
                    setLoading(false)
                }
            ))

    }, [])

    return (
        <ScrollView
            refreshControl={
                <RefreshControl
                    refreshing={loading}
                    onRefresh={() => {
                        setLoading(true)
                        loadUser(userId, setUserProfile).then(r =>
                            loadAllShopsProfile(setShopsProfile).then(r => setLoading(false))//.catch(e => setLoading(false));
                        )
                    }}
                />
            }
        >

            {
                isShopLoading && <LoadingShop/>
            }
            {
                !isShopLoading && <SafeAreaView style={{paddingVertical: 24, gap: 24}}>
                    <View style={{height: 52, paddingHorizontal: 14}}>
                        <TouchableOpacity
                            style={{
                                flex: 1,
                                height: 52,
                                borderRadius: 52,
                                borderWidth: 1,
                                borderColor: colors.border,
                                alignItems: "center",
                                paddingHorizontal: 24,
                                flexDirection: "row",
                                gap: 12,
                            }}
                        >
                            <Icons
                                name="search"
                                size={24}
                                color={colors.text}
                                style={{opacity: 0.5}}
                            />
                            <TextInput
                                style={{
                                    flex: 1,
                                    fontSize: 16,
                                    color: 'black',
                                }}
                                onChangeText={setSearchWord}
                                value={searchWord}
                                placeholder={translate('search',getLanguage())}
                            />
                        </TouchableOpacity>
                    </View>
                    <BottomShops navigation={navigation}
                                 shops={shopsProfiles}
                                 userProfile={userProfile}
                                 followings={followings}
                                 setFollowings={setFollowings}
                                 searchWord={searchWord}
                    />
                </SafeAreaView>

            }
        </ScrollView>

    )
}
const BottomShops = ({navigation, shops, userProfile, followings, setFollowings, searchWord}) => {
    const {colors} = useTheme();
    const [userId, setUserId] = useState(auth.currentUser.uid);
    return (
        <MasonryList
            data={shops}
            numColumns={1}
            contentContainerStyle={{paddingHorizontal: 12}}
            showsVerticalScrollIndicator={false}
            renderItem={({item, i}) => (

                <>
                    {
                        (searchWord===undefined||  item.name.toLowerCase().includes(searchWord.toLowerCase()) )&&
                        <TouchableOpacity
                            onPress={() => navigation.navigate('OneShop', {shopId: item.id, userId: userId})}
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'flex-start',
                                alignItems: 'center',
                                shadowColor: 'black',
                                elevation: 5,
                                backgroundColor: 'white',
                                borderRadius: 30,
                                margin: 14,
                                padding: 30,
                            }}
                        >
                            <View style={{
                                display: 'flex',
                                flexDirection: 'row',
                                alignItems: 'space-between',
                                justifyContent: 'space-between',
                            }}>
                                <View
                                    style={{
                                        display: 'flex',
                                        flexDirection: 'row',
                                        justifyContent: 'flex-start',
                                        flex: 1
                                    }}
                                >
                                    <Image
                                        source={{uri: item.imageUrl}}
                                        style={{
                                            width: 40,
                                            height: 40,
                                            borderRadius: 40,
                                        }}
                                    />
                                    <View style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'center', left: 20,
                                    }}
                                    >
                                        <Text style={{fontWeight: 500, fontSize: 18, color: 'black'}}>{item.name}</Text>
                                        <Text style={{
                                            fontWeight: 400,
                                            fontSize: 10,
                                            color: 'grey'
                                        }}>{item.followers} follower</Text>
                                    </View>
                                </View>
                                <TouchableOpacity
                                    style={{
                                        backgroundColor: followings.includes(item.id) ? 'white' : 'black',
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
                                    }}
                                    onPress={() => {
                                        if (followings.includes(item.id)) {
                                            setFollowings(followings.filter((id) => id !== item.id))
                                            removeFollowUpload(userId, item.id)
                                        } else {
                                            setFollowings([...followings, item.id])
                                            makeFollowUpload(userId, item.id)
                                        }
                                    }}
                                >
                                    <Text
                                        style={{
                                            textAlign: 'center',
                                            color: followings.includes(item.id) ? 'black' : 'white',
                                        }}
                                    >
                                        {
                                            followings.includes(item.id) ? translate('following',getLanguage()) : translate('follow',getLanguage())
                                        }

                                    </Text>
                                    <Icons name={followings.includes(item.id) ? "check" : "add"} size={18}
                                           color={followings.includes(item.id) ? "black" : "white"}/>
                                </TouchableOpacity>
                            </View>
                            <LB/>
                            <View style={{
                                display: 'flex',
                                flexDirection: 'row',
                                justifyContent: 'flex-start',
                                alignItems: 'center',
                                alignSelf: 'flex-start',

                            }}
                            >
                                <Text>
                                    {translate('address',getLanguage())} : {item.address}
                                </Text>
                            </View>

                        </TouchableOpacity>
                    }
                </>

            )}
        >

        </MasonryList>

    )
}
const LB = () => {
    return (
        <View style={{
            display: 'flex',
            flexDirection: 'row',
            width: '90%',
            backgroundColor: 'rgb(185,185,185)',
            height: 1,
            opacity: 0.5,
            margin: 10,
        }}/>
    )
}
export {BottomShops}
export default Shops;
