import {auth, collection, firestore, getDocs, query, updateDoc, where} from '../firebase'
import {interstitialAdUnit} from '../config';
import {doc} from "firebase/firestore";
import {AdMobInterstitial} from "expo-ads-admob";
import * as Permissions from "expo-permissions";
import * as FileSystem from "expo-file-system";
import * as MediaLibrary from "expo-media-library";
import {ToastAndroid} from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import {words} from "../assets/words";
import * as Localization from 'expo-localization';
import {getLocales} from "expo-localization";
let user = auth.currentUser;
const COLORS = ["#ff0000", "#00ff00", "#0000ff", "#000000", "#ffffff", "#ff00ff", "#00ffff"];
const Sizes = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"];
const loadUser = async (userId, setUserProfile) => {
    const usersRef = collection(firestore, "Users");
    const q = query(usersRef, where("id", "==", userId));
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {
        setUserProfile(doc.data());
    })
}
const loadAllCategories = async (setAllCategories) => {
    const categoriesRef = collection(firestore, "Categories");
    const q = query(categoriesRef);
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {
        setAllCategories(doc.data().all)
    })
}
const loadShop = async (shopId, setShopProfile) => {
    const shopsRef = collection(firestore, "Shops");
    const q = query(shopsRef, where("id", "==", shopId));
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {
        setShopProfile(doc.data());
    })
}
const loadAllShopProducts = async (shopId, setShopProducts) => {
    const productsRef = collection(firestore, "Products");
    const q = query(productsRef, where("userId", "==", shopId));
    const querySnapshot = await getDocs(q);
    const products = [];
    querySnapshot.forEach((doc) => {

        products.push(doc.data());
    })
    setShopProducts(products);
}
const loadAllProducts = async (setAllProducts) => {
    const productsRef = collection(firestore, "Products");
    const q = query(productsRef);
    const querySnapshot = await getDocs(q);
    const products = [];
    querySnapshot.forEach((doc) => {
        products.push(doc.data());
    })
    setAllProducts(products);
}

const loadLikedProducts = async (userId, setLikedProducts) => {
    const usersRef = collection(firestore, "Users");
    const q = query(usersRef, where("id", "==", userId));
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {
        const user = doc.data();
        setLikedProducts(user.liked);
    })
}
const loadDislikedProducts = async (userId, setDislikedProducts) => {
    const usersRef = collection(firestore, "Users");
    const q = query(usersRef, where("id", "==", userId));
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {
        const user = doc.data();
        setDislikedProducts(user.disliked);
    })
}
const loadAllShopsProfile = async (setAllShopsProfile) => {
    const shopsRef = collection(firestore, "Shops");
    const q = query(shopsRef);
    const querySnapshot = await getDocs(q);
    const shopsProfile = [];
    for (const doc of querySnapshot.docs) {
        const usersRef = collection(firestore, "Users");
        const q2 = query(usersRef, where("id", "==", doc.data().id));
        const querySnapshot2 = await getDocs(q2);
        querySnapshot2.forEach((doc2) => {
            const user = doc2.data();
            user.followers = doc.data().followers;
            shopsProfile.push(user);
        })

    }
    setAllShopsProfile(shopsProfile);
}

const makeLikeUpload = async (userId, productId) => {
    const usersRef = collection(firestore, "Users");
    const q = query(usersRef, where("id", "==", userId));
    const querySnapshot = await getDocs(q);
    const productsRef = collection(firestore, "Products");
    const q2 = query(productsRef, where("id", "==", productId));
    const querySnapshot2 = await getDocs(q2);
    querySnapshot.forEach((doc) => {
        const user = doc.data();
        let incDislikes = 0;
        let incLikes = 0;
        if (!user.liked.includes(productId)) {
            user.liked.push(productId);
            incLikes = 1;
        }
        if (user.disliked.includes(productId)) {
            user.disliked = user.disliked.filter(id => id !== productId);
            incDislikes = -1;
        }
        updateDoc(doc.ref, user);
        querySnapshot2.forEach((doc) => {
            const product = doc.data();
            product.likes += incLikes;
            product.dislikes += incDislikes;
            updateDoc(doc.ref, product);
        })
    })

}
const makeDislikeUpload = async (userId, productId) => {
    const usersRef = collection(firestore, "Users");
    const q = query(usersRef, where("id", "==", userId));
    const querySnapshot = await getDocs(q);
    const productsRef = collection(firestore, "Products");
    const q2 = query(productsRef, where("id", "==", productId));
    const querySnapshot2 = await getDocs(q2);
    querySnapshot.forEach((doc) => {
        const user = doc.data();
        let incDislikes = 0;
        let incLikes = 0;
        if (!user.disliked.includes(productId)) {
            user.disliked.push(productId);
            incDislikes = 1;
        }
        if (user.liked.includes(productId)) {
            user.liked = user.liked.filter(id => id !== productId);
            incLikes = -1;
        }
        updateDoc(doc.ref, user);
        querySnapshot2.forEach((doc) => {
            const product = doc.data();
            product.likes += incLikes;
            product.dislikes += incDislikes;
            updateDoc(doc.ref, product);
        })
    })
}
const removeLikeUpload = async (userId, productId) => {
    const usersRef = collection(firestore, "Users");
    const q = query(usersRef, where("id", "==", userId));
    const querySnapshot = await getDocs(q);
    const productsRef = collection(firestore, "Products");
    const q2 = query(productsRef, where("id", "==", productId));
    const querySnapshot2 = await getDocs(q2);

    querySnapshot.forEach((doc) => {
        const user = doc.data();
        if (user.liked.includes(productId)) {
            user.liked = user.liked.filter(id => id !== productId);
            updateDoc(doc.ref, user);
            querySnapshot2.forEach((doc) => {
                const product = doc.data();
                product.likes -= 1;
                updateDoc(doc.ref, product);
            })
        }
    })
}
const removeDislikeUpload = async (userId, productId) => {
    const usersRef = collection(firestore, "Users");
    const q = query(usersRef, where("id", "==", userId));
    const querySnapshot = await getDocs(q);
    const productsRef = collection(firestore, "Products");
    const q2 = query(productsRef, where("id", "==", productId));
    const querySnapshot2 = await getDocs(q2);
    querySnapshot.forEach((doc) => {
        const user = doc.data();
        if (user.disliked.includes(productId)) {
            user.disliked = user.disliked.filter(id => id !== productId);
            updateDoc(doc.ref, user);
            querySnapshot2.forEach((doc) => {
                const product = doc.data();
                product.dislikes -= 1;
                updateDoc(doc.ref, product);
            })
        }
    })
}
const makeFollowUpload = async (userId, shopId) => {
    const usersRef = collection(firestore, "Users");
    const q = query(usersRef, where("id", "==", userId));
    const querySnapshot = await getDocs(q);
    const shopsRef = collection(firestore, "Shops");
    const q2 = query(shopsRef, where("id", "==", shopId));
    const querySnapshot2 = await getDocs(q2);
    querySnapshot.forEach((doc) => {
        const user = doc.data();
        if (!user.following.includes(shopId)) {
            user.following.push(shopId);
            updateDoc(doc.ref, user);
            querySnapshot2.forEach((doc) => {
                const shop = doc.data();
                shop.followers += 1;
                updateDoc(doc.ref, shop);
            })
        }
    })
}
const removeFollowUpload = async (userId, shopId) => {
    const usersRef = collection(firestore, "Users");
    const q = query(usersRef, where("id", "==", userId));
    const querySnapshot = await getDocs(q);
    const shopsRef = collection(firestore, "Shops");
    const q2 = query(shopsRef, where("id", "==", shopId));
    const querySnapshot2 = await getDocs(q2);
    querySnapshot.forEach((doc) => {
        const user = doc.data();
        if (user.following.includes(shopId)) {
            user.following = user.following.filter(id => id !== shopId);
            updateDoc(doc.ref, user);
            querySnapshot2.forEach((doc) => {
                const shop = doc.data();
                shop.followers -= 1;
                updateDoc(doc.ref, shop);
            })
        }
    })
}
const updateAddress = async (userId, address) => {
    const usersRef = collection(firestore, "Users");
    const q = query(usersRef, where("id", "==", userId));
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {
        const user = doc.data();
        user.address = address;
        updateDoc(doc.ref, user);
    })
}
const updateName = async (userId, name) => {
    const usersRef = collection(firestore, "Users");
    const q = query(usersRef, where("id", "==", userId));
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {
        const user = doc.data();
        user.name = name;
        updateDoc(doc.ref, user);
    })
}
const loadFollowingShops = async (list, setFollowingShops) => {
    const shopsRef = collection(firestore, "Shops");
    if (list.length === 0) {
        setFollowingShops([]);
        return;
    }
    const q = query(shopsRef, where("id", "in", list));
    const querySnapshot = await getDocs(q);
    const shopsProfile = [];
    querySnapshot.forEach((doc) => {
        const usersRef = collection(firestore, "Users");
        const q2 = query(usersRef, where("id", "==", doc.data().id));
        const querySnapshot2 = getDocs(q2);
        querySnapshot2.then((querySnapshot2) => {
            querySnapshot2.forEach((doc2) => {
                const user = doc2.data();
                user.followers = doc.data().followers;
                shopsProfile.push(user);
            })
            setFollowingShops(shopsProfile);
        })
    })
}
const loadLikedProductsProfile = async (list, setLikedProducts) => {
    const productsRef = collection(firestore, "Products");
    if (list.length === 0) {
        setLikedProducts([]);
        return;
    }
    const q = query(productsRef, where("id", "in", list));
    const querySnapshot = await getDocs(q);
    const products = [];
    querySnapshot.forEach((doc) => {
            products.push(doc.data());
        }
    )
    setLikedProducts(products);
}
const checkUserExist = async (phoneNumber) => {
    const usersRef = collection(firestore, "Users");
    const q = query(usersRef, where("phone", "==", phoneNumber));
    const querySnapshot = await getDocs(q);
    return querySnapshot.size > 0;
}
const isSeller = async (userId) => {
    const usersRef = collection(firestore, "Shops");
    const q = query(usersRef, where("id", "==", userId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.size > 0;
}
const loadBestSales = async (setBestSales) => {
    const usersRef = collection(firestore, "StaticData");
    const q = query(usersRef);
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {
        const ProductsRef = collection(firestore, "Products");
        const q2 = query(ProductsRef, where("id", "in", doc.data().bestSales));
        const querySnapshot2 = getDocs(q2);
        querySnapshot2.then((querySnapshot2) => {
            const products = [];
            querySnapshot2.forEach((doc2) => {
                products.push(doc2.data());
            })
            setBestSales(products);
        })

    })
}
const isTimeElapsed = async (adUnitKey, timeNow) => {
    const lastAdTimestamp = await AsyncStorage.getItem(adUnitKey);
    if (lastAdTimestamp) {
    }
    if (!lastAdTimestamp || timeNow - parseInt(lastAdTimestamp) >= 60000) {
        await AsyncStorage.setItem(adUnitKey, timeNow.toString());
        return true;
    }
    return false;
};

async function displayAd() {
    const adUnitKey = 'my_ad_unit'; // Unique identifier for your ad unit
    const timeNow = Date.now();
    try {
        const canShowAd = await isTimeElapsed(adUnitKey, timeNow);
        if (canShowAd) {
            await AdMobInterstitial.setAdUnitID(interstitialAdUnit);
            await AdMobInterstitial.requestAdAsync();
            await AdMobInterstitial.showAdAsync();
            setTimeout(() => {
                AdMobInterstitial.dismissAdAsync();
            }, 5000);
            localStorage.setItem(adUnitKey, timeNow.toString());
        }
    } catch (e) {
    }

}

function showToast() {
    ToastAndroid.show('Image downloaded successfully!', ToastAndroid.SHORT);
}

const downloadAndSavePhoto = async (photoUrl, albumName) => {
    try {
        const {status} = await Permissions.askAsync(Permissions.MEDIA_LIBRARY);
        if (status !== 'granted') {
            return;
        }
        const downloadPath = FileSystem.cacheDirectory + 'downloaded_photo.jpg';
        const {uri} = await FileSystem.downloadAsync(photoUrl, downloadPath);
        const asset = await MediaLibrary.createAssetAsync(uri);
        if (albumName) {
            const album = await MediaLibrary.getAlbumAsync(albumName);
            if (album === null) {
                await MediaLibrary.createAlbumAsync(albumName, asset, false);
            } else {
                await MediaLibrary.addAssetsToAlbumAsync([asset], album, false);
            }
        }
        showToast()

    } catch (error) {
        console.error('Error while downloading and saving photo:', error);
    }
};
const loadProduct = async (productId, setProduct) => {
    const productsRef = collection(firestore, "Products");
    const q = query(productsRef, where("id", "==", productId));
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {
        setProduct(doc.data());
    })
}
const getLanguage =  () => {
    return getLocales()[0].languageCode;
}

const translate = (word) => {
    return (words[getLanguage()][word])
}
export {
    loadUser,
    loadAllCategories,
    loadShop,
    loadAllShopProducts,
    loadAllProducts,
    makeLikeUpload,
    removeLikeUpload,
    makeDislikeUpload,
    removeDislikeUpload,
    loadLikedProducts,
    loadDislikedProducts,
    loadAllShopsProfile,
    makeFollowUpload,
    removeFollowUpload,
    updateAddress,
    updateName,
    loadFollowingShops,
    loadLikedProductsProfile,
    checkUserExist,
    isSeller,
    loadBestSales,
    displayAd,
    COLORS,
    Sizes,
    downloadAndSavePhoto,
    loadProduct,
    translate,
    getLanguage
};
export default user;
