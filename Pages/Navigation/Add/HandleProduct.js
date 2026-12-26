import {Image, ScrollView, Text, TextInput, TouchableOpacity, View, StyleSheet, Switch} from "react-native";
import Icons from "@expo/vector-icons/MaterialIcons";
import {AntDesign} from "@expo/vector-icons";
import React, {useState} from "react";
import {useTheme} from "@react-navigation/native";
import * as ImagePicker from 'expo-image-picker';
import {ref} from "firebase/storage";
import {getDownloadURL, storage, updateDoc, uploadBytes} from "../../../firebase";
import Spinner from "react-native-loading-spinner-overlay/src";
import {uploadImage} from "../../Login/Register/ShopRegister/Stage1";
import {addDoc, collection, firestore, doc} from "../../../firebase";
import shop, {getLanguage, translate} from "../../../BackEnd/Gets";

const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "3XL"];
const COLORS = ["#ff0000", "#00ff00", "#0000ff", "#000000", "#ffffff", "#ff00ff", "#00ffff"];

const HandleProduct = ({
                           setLoading,
                           loading,
                           Category,
                           userId,
                           closeFilterModal,
                           setShopProfile,
                           shopProfile,
                           refreshProducts,
                           userProfile
                       }) => {
    const {colors} = useTheme();
    const [imageUri, setImageUri] = useState(null);
    const [imageUrl, setImageUrl] = useState(null);
    const [productName, setProductName] = useState('');
    const [availableSizes, setAvailableSizes] = useState([]);
    const [availableColors, setAvailableColors] = useState([]);
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [imageError, setImageError] = useState(false);
    const [nameError, setNameError] = useState(false);
    const [sizeError, setSizeError] = useState(false);
    const [colorError, setColorError] = useState(false);
    const [priceError, setPriceError] = useState(false);
    const [existSale, setExistSale] = useState(false);
    const [insteadOf, setInsteadOf] = useState('');
    const [insteadOfError, setInsteadOfError] = useState(false);
    const [status, requestPermission] = ImagePicker.useMediaLibraryPermissions();
    const [error, setError] = useState("");
    const validate = () => {
        let valid = true;
        if (!imageUri) {
            setImageError(true)
            valid = false;
        } else
            setImageError(false)
        if (productName === '') {
            setNameError(true)
            valid = false;
        } else
            setNameError(false)
        if (availableSizes.length === 0) {
            setSizeError(true)
            valid = false;
        } else
            setSizeError(false)
        if (availableColors.length === 0) {
            setColorError(true)
            valid = false;
        } else
            setColorError(false)

        if (price === '') {
            setPriceError(true)
            valid = false;
        } else
            setPriceError(false)
        if (existSale && (insteadOf === '' || insteadOf <= price)) {
            setInsteadOfError(true)
            valid = false;
        } else
            setInsteadOfError(false)
        const currentDate = new Date();
        const product = {
            name: productName,
            sizes: availableSizes,
            colors: availableColors,
            description: description,
            price: price,
            imageUrl: imageUrl,
            category: Category,
            userId: userId,
            createdAt: currentDate,
            existSale: existSale,
            insteadOf: insteadOf,
            shopName: userProfile.name,
            shopImage: userProfile.imageUrl,
            available:true,
            likes:0,
            dislikes:0,
        }
        if (valid) {
            upLoadProduct(product, setLoading).then(r => {
                closeFilterModal()
                refreshProducts()
            })
        }
        return valid;
    }
    const handlePermissionRequest = async () => {
        const {status: newStatus} = await requestPermission();
    };
    const pickImage = async () => {
        setLoading(true)
        if (status !== 'granted') {
            await handlePermissionRequest();
        }
        try {
            let result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                allowsEditing: true,
                quality: 1,
            });
            if (!result.cancelled) {
                setImageUri(result.uri);
                await uploadImage(setLoading, result.uri, "Product Images", setImageUrl);
            } else {
                setError("Image selection cancelled");
            }
        } catch (error) {
            setError(error.message);
        }
        setLoading(false)

    };

    return (

        <View style={{padding: 16, gap: 16, flex: 1, flexGrow: 1}}>
            <TouchableOpacity
                onPress={pickImage}
                style={{
                    width: "100%",
                    aspectRatio: 1,
                    borderRadius: 16,
                    backgroundColor: colors.card,
                    alignItems: "center",
                    justifyContent: "center",
                    borderColor: 'grey',
                    borderWidth: .4,

                }}
            >
                {
                    !imageUrl &&
                    <Text style={{color: colors.text, opacity: 1}}>
                        {translate("add_image",getLanguage())}
                    </Text>
                }

                {
                    imageUrl && <Image
                        source={{uri: imageUrl}}
                        style={{
                            width: "100%",
                            aspectRatio: 1,
                            borderRadius: 16,
                        }}
                    />
                }
            </TouchableOpacity>
            <Text>
                {error}
            </Text>
            {
                imageError && <Text style={{color: 'red', textAlign: 'center'}}>{translate('choose_image',getLanguage())}</Text>
            }

            <View style={{}}>
                <Text style={{color: colors.text, opacity: 1}}>
                    {translate("product_name",getLanguage())}
                </Text>
                <TextInput
                    placeholder={translate("product_name",getLanguage())}
                    style={[styles.input]}
                    onChangeText={setProductName}
                    value={productName}
                />
                {
                    nameError && <Text style={{color: 'red'}}>{translate('enter_name',getLanguage())}</Text>
                }
            </View>

            <View>
                <View style={{flexDirection: "row", alignItems: "center"}}>
                    <Text style={{color: colors.text, opacity: 1}}>
                        {translate("choose_available_sizes",getLanguage())}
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
                                backgroundColor: 'black',
                                borderRadius: 44,
                                opacity: availableSizes.includes(s) ? 1 : 0.1,
                            }}
                            onPress={() => {
                                if (availableSizes.find((size) => size === s)) {
                                    setAvailableSizes(availableSizes.filter(
                                        (size) => size !== s),);
                                } else {
                                    setAvailableSizes(
                                        [...availableSizes, s],
                                    );
                                }
                            }}
                        >
                            <Text
                                style={{
                                    color: availableSizes.find(
                                        (size) => size === s) ? 'white' : 'black',
                                    fontWeight: "600",
                                    fontSize: 16,
                                }}>
                                {s}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
                {sizeError && <Text style={{color: 'red'}}>{translate('choose_at_least_one',getLanguage())}</Text>}
            </View>
            <View>
                <View style={{flexDirection: "row", alignItems: "center"}}>
                    <Text style={{color: colors.text, opacity: 1}}>
                        {translate("choose_available_colors",getLanguage())}
                    </Text>
                </View>

                <View
                    style={{
                        flexDirection: "column",
                        flexWrap: "wrap",
                        gap: 6,
                        marginTop: 6
                    }}>
                    <View
                        style={{display: "flex", flexDirection: "row",}}>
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
                                    borderColor: 'black',
                                    borderWidth: 2,
                                    margin: 2,
                                    opacity: availableColors.includes(s) ? 1 : 0.1,

                                }}
                                onPress={() => {
                                    if (availableColors.find((color) => color === s)) {
                                        setAvailableColors(availableColors.filter(
                                            (color) => color !== s),);
                                    } else {
                                        setAvailableColors(
                                            [...availableColors, s],
                                        );
                                    }
                                }}
                            >

                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
                {colorError && <Text style={{color: 'red'}}>{translate('choose_at_least_one',getLanguage())}</Text>}
            </View>
            <View>
                <View style={{flexDirection: "row", alignItems: "center"}}>
                    <Text style={{color: colors.text, opacity: 1}}>
                        {translate("description",getLanguage())}
                    </Text>
                </View>
                <TextInput
                    placeholder={translate("description",getLanguage())}
                    style={[styles.input, {height: 80, width: '80%'}]}
                    multiline={true}
                    numberOfLines={3}
                    maxLength={150}
                    onChangeText={setDescription}
                    value={description}
                />
            </View>
            <View style={{flexDirection: "row", alignItems: "center"}}>
                <Text
                    style={{color: 'black',}}
                >
                    {translate("exist_sale",getLanguage())}
                </Text>
                <Switch value={existSale} onValueChange={() => setExistSale(!existSale)}/>

            </View>
            <View style={{}}>
                <Text style={{color: colors.text, opacity: 1}}>
                    {translate("product_price",getLanguage())}
                </Text>
                <TextInput
                    placeholder="100$"
                    style={styles.input}
                    keyboardType="numeric"
                    onChangeText={setPrice}
                    value={price}
                />
                {
                    priceError && <Text style={{color: 'red'}}>{translate('enter_the_price',getLanguage())}</Text>
                }
            </View>
            {
                existSale &&
                <View style={{}}>
                    <Text style={{color: colors.text, opacity: 1}}>
                        {translate("instead_of",getLanguage())}
                    </Text>
                    <TextInput
                        placeholder="100LE"
                        style={styles.input}
                        keyboardType="numeric"
                        onChangeText={setInsteadOf}
                        value={insteadOf}
                    />
                    {insteadOfError && <Text style={{color: 'red'}}>
                        {translate('enter_a_valid_price_greater_than_original',getLanguage())}
                    </Text>}
                </View>

            }
            <View style={{flex: 1}}/>

            <TouchableOpacity
                style={{
                    backgroundColor: colors.primary,
                    height: 64,
                    width: 94,
                    borderRadius: 64,
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    flexDirection: "row",
                    padding: 12,
                    alignSelf: "flex-end",
                }}
                onPress={validate}
            >
                <Text style={{color: 'white'}}>
                    {translate('save',getLanguage())}
                </Text>
            </TouchableOpacity>
        </View>
    )
}
const styles = StyleSheet.create({
    input: {
        width: "50%",
        fontSize: 15,
        height: 44,
        borderRadius: 8,
        paddingHorizontal: 16,
        borderWidth: 1,
        borderColor: '#ccc',
    }
});

const upLoadProduct = async (product, setLoading) => {
    setLoading(true)
    try {
        const docRef = await addDoc(collection(firestore, "Products"), product);
        await updateDoc(doc(firestore, "Products", docRef.id), {id: docRef.id});
    } catch (error) {

        console.error("Error adding product:", error);
    }
    setLoading(false)
}
export default HandleProduct;
