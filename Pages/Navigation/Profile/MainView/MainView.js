import {Image, RefreshControl, ScrollView, Text, TouchableOpacity, View} from "react-native";
import {Ionicons} from '@expo/vector-icons';
import React, {useEffect, useState} from "react";
import  {Items} from "../../../components/AllItems";
import {BottomShops} from "../../Shops/Shops";
import {auth} from "../../../../firebase";
import {
    getLanguage,
    loadFollowingShops,
    loadLikedProducts,
    loadLikedProductsProfile,
    loadUser, translate
} from "../../../../BackEnd/Gets";
import LoadingMainView from "./LoadingMainView";

const MainView = ({navigation}) => {
    const [userId, setUserId] = useState(auth.currentUser.uid);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [image, setImage] = useState(null);
    const [name, setName] = useState(null);
    const [phone, setPhone] = useState(null);
    const [followings, setFollowings] = useState([])
    const [shops, setShops] = useState([]);
    const [products, setProducts] = useState([]);
    const [liked, setLiked] = useState([]);
    const [isLoadingMain, setIsLoadingMain] = useState(false);
    useEffect(() => {
        if (user) {
            setImage(user.imageUrl);
            setName(user.name);
            setPhone(user.phone);
            setFollowings(user.following);
            setLoading(true)
            loadFollowingShops(user.following, setShops).then(r => {
                loadLikedProductsProfile(user.liked, setProducts).then(r => {
                    setLoading(false)
                })
            }).catch(e => {
                setLoading(false)
            })
        }
    }, [user]);
    useEffect(() => {
        setIsLoadingMain(true)
        loadUser(userId, setUser).then(r => {
            setIsLoadingMain(false)
        })
    }, []);

    const [choose, setChoose] = useState('Products');
    return (
        <ScrollView style={{display: 'flex', flex: 1, backgroundColor: 'white'}}
                    refreshControl={
                        <RefreshControl refreshing={loading} onRefresh={() => {
                            setLoading(true)
                            setUser(null)
                            loadUser(userId, setUser).then(r => {
                                setLoading(false);
                            })
                        }}
                        />
                    }
        >
            {
                isLoadingMain && <LoadingMainView/>
            }
            {
                !isLoadingMain && <>
                    <View style={styles.head}>
                        <TouchableOpacity
                            onPress={() => navigation.navigate(translate('settings'))}
                            style={{margin: 20, top: 20, right: 10, position: 'absolute'}}>
                            <Ionicons name="settings-sharp" size={24} color="black"/>
                        </TouchableOpacity>
                        <View>
                            <Image source={{uri: image}} style={styles.image}/>
                        </View>
                        <Text style={styles.name}>{name}</Text>
                        <Text style={styles.phone}>{phone}</Text>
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

                        <View style={styles.choose}>
                            <Text>
                                {translate('your_favourite',getLanguage())}
                            </Text>
                            <View style={styles.chooseOne}>
                                <TouchableOpacity
                                    style={choose === 'Shops' ? styles.chooseOneSelected : styles.chooseOneItem}
                                    onPress={() => setChoose('Shops')}
                                >
                                    <Text
                                        style={choose === 'Shops' ? styles.textSelected : styles.text}>{translate('shops',getLanguage())}</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={choose === 'Products' ? styles.chooseOneSelected : styles.chooseOneItem}
                                    onPress={() => setChoose('Products')}
                                >
                                    <Text
                                        style={choose === 'Products' ? styles.textSelected : styles.text}>{translate('products',getLanguage())}</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                        {choose === 'Products' && <Items viewProducts={products} navigation={navigation} user={user}/>}
                        {
                            choose === 'Shops' && <BottomShops navigation={navigation}
                                                               shops={shops}
                                                               followings={followings}
                                                               setFollowings={setFollowings}/>
                        }
                    </View></>
            }

        </ScrollView>
    )
}
const styles = {
    phone: {
        opacity: 0.5,
    },
    choose: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 17,
    }
    ,
    chooseOne: {
        display: 'flex',
        flexDirection: 'row',
    },
    chooseOneItem: {
        padding: 10,
        backgroundColor: 'white',
        borderRadius: 100,
        borderColor: 'black',
        margin: 10,
    },
    chooseOneSelected: {
        padding: 10,
        backgroundColor: 'black',
        borderRadius: 100,
        borderColor: 'black',
        margin: 10,
    }
    ,
    textSelected: {
        color: 'white',
    },
    text: {
        color: 'black',
    }
    ,
    head: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        backgroundColor: 'white',
        shadowColor: 'grey',
        elevation: 5,
        paddingBottom: 35,
        paddingTop: '15%',
    },
    image: {
        width: 150,
        height: 150,
        borderRadius: 100,
        borderColor: 'black',
        marginTop: 20,
    },
    name: {
        fontSize: 20,
        fontWeight: 'bold',
        marginTop: 10,
    }
}
export {styles}
export default MainView;
