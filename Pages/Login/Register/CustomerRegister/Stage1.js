import {Image, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View} from "react-native";
import {FontAwesome, Ionicons, MaterialIcons} from "@expo/vector-icons";
import * as ImagePicker from 'expo-image-picker';
import {useEffect, useState} from "react";
import {ref, uploadBytesResumable, uploadString} from "firebase/storage";
import {storage, uploadBytes, getDownloadURL, auth} from "../../../../firebase";
import firebase from "firebase/compat";
import Icons from "@expo/vector-icons/MaterialIcons";
import ChooseLocation from "./ChooseLocation/ChooseLocation";
import * as React from "react";
import {getAuth} from "firebase/auth";
import {checkUserExist, getLanguage, translate} from "../../../../BackEnd/Gets";

const Stage1 = ({
                    setStage,
                    shopName,
                    setShopName,
                    imageUri,
                    setImageUri,
                    setLoading,
                    shopAddress,
                    setShopAddress,
                    location,
                    setLocation,
                    setShopPhone,
                    shopPhone,
                    loading
                }) => {
    const [isModalVisible, setModalVisible] = useState(false);
    const [errorAddress, setErrorAddress] = useState(false);
    const [errorLocation, setErrorLocation] = useState(false);
    const [phoneError, setPhoneError] = useState(false);
    const [errorImage, setErrorImage] = useState(false);
    const [errorShopName, setErrorShopName] = useState(false);
    const [errorPhoneExist, setErrorPhoneExist] = useState(false);
    const toggleModal = () => {
        setModalVisible(!isModalVisible);
    };
    const pickImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1,
        });
        if (!result.canceled)
            setImageUri(result.assets[0].uri);

    };
    useEffect(() => {
        if (imageUri !== null)
            setErrorImage(false);
        if (shopName !== '')
            setErrorShopName(false);
        if (shopAddress !== '') {
            setErrorAddress(false)
        }
        if (location !== null) {
            setErrorLocation(false)
        }
        if (shopPhone.length === 11 && shopPhone[0] === '0' && shopPhone[1] === '1') {
            setPhoneError(false);
        }
    }, [imageUri, shopName, shopAddress, location, shopPhone]);

    const validate = async () => {
        let valid = true;
        if (imageUri === null) {
            setErrorImage(true);
            valid = false;
        } else
            setErrorImage(false);
        if (shopName === '') {
            setErrorShopName(true);
            valid = false;
        } else
            setErrorShopName(false);
        if (shopAddress === '') {
            valid = false;
            setErrorAddress(true);
        }
        if (location === null) {
            valid = false;
            setErrorLocation(true);
        }
        if (shopPhone.length !== 11 || shopPhone[0] !== '0' || shopPhone[1] !== '1') {
            setPhoneError(true);
            valid = false;
        } else {
            setPhoneError(false);
        }
        setLoading(true);
        const isExist = await checkUserExist(shopPhone);
        setLoading(false);
        if (isExist) {
            setErrorPhoneExist(true);
            valid = false;
        }else
            setErrorPhoneExist(false);
        if (valid) {
            uploadImage(setLoading, imageUri, "Shop Images", setImageUri).then(r =>
                setStage(4)
            );
        }
    }
    return (
        <>
            <View style={styles.profilePhoto}>

                {imageUri ? <Image source={{uri: imageUri}} style={{
                        width: 100,
                        height: 100,
                        borderRadius: 100
                    }}/> :
                    <Image source={require('../../../../assets/addProfile.png')} style={{width: 30, height: 30}}/>
                }

                <TouchableOpacity onPress={pickImage}
                                  style={{
                                      position: 'absolute', bottom: 0, right: 0,
                                      backgroundColor: 'white',
                                      borderRadius: 50,
                                      padding: 5,
                                      shadowColor: 'black',
                                      elevation: 5,
                                  }}
                >
                    <Icons name={'edit'} size={24} color={'black'}
                    />
                </TouchableOpacity>
            </View>
            {
                errorImage &&
                <Text
                    style={{
                        color: 'red',
                    }}
                >
                    {translate('enter_your_photo',getLanguage())}
                </Text>
            }
            <View style={styles.inputContainer}>

                <Text>
                    {translate('your_name',getLanguage())}
                </Text>
                <View style={styles.input}>
                    <TextInput placeholder={translate('enter_your_name',getLanguage())}
                               style={styles.textInput}
                               value={shopName}
                               onChangeText={setShopName}
                    />
                </View>
                {
                    errorShopName &&
                    <Text
                        style={{
                            color: 'red',
                        }}
                    >
                        {translate('enter_your_name',getLanguage())}
                    </Text>
                }
            </View>
            <View style={styles.inputContainer}>
                <Text>
                    {translate('phone_number',getLanguage())}
                </Text>
                <View style={styles.input}>

                    <TextInput placeholder={'01********'}
                               style={styles.textInput}
                               autoFocus
                               autoCompleteType="tel"
                               keyboardType="phone-pad"
                               textContentType="telephoneNumber"
                               maxLength={11}
                               value={shopPhone}
                               onChangeText={setShopPhone}
                    />
                    <Ionicons name="call-outline" size={24} color="black"/>
                </View>
                {
                    phoneError && <Text style={{color: 'red', fontSize: 12, left: 10}}>
                        {translate("phone_number_must_be_11_digits",getLanguage())}
                    </Text>
                }
                {
                    errorPhoneExist && <Text style={{color: 'red', fontSize: 12, left: 10}}>
                        {translate("phone_number_already_exist",getLanguage())}
                    </Text>
                }

            </View>
            <Modal
                animationType="slide"
                visible={isModalVisible}
                onRequestClose={toggleModal}>
                <ChooseLocation
                    setLocation={setLocation}
                    toggleModal={toggleModal}
                />
            </Modal>

            <View style={styles.inputContainer}>
                <Text>
                    {translate('address',getLanguage())}
                </Text>
                <View style={[styles.input, {minHeight: 100}]}>
                    <TextInput placeholder={translate('enter_your_address_in_details',getLanguage())}
                               style={styles.textInput}
                               multiline={true}
                               numberOfLines={4}
                               maxLength={200}
                               value={shopAddress}
                               onChangeText={setShopAddress}
                    />
                </View>
                {
                    errorAddress && <Text style={{color: 'red'}}>{translate('enter_your_address',getLanguage())}</Text>
                }

            </View>
            <View style={styles.inputContainer}>
                <TouchableOpacity
                    style={styles.chooseMap}
                    onPress={toggleModal}>
                    <Text style={{color: 'black'}}>{translate('choose_your_location_on_map')}</Text>
                    <MaterialIcons name="location-pin" size={24} color="black"/>
                    {
                        location !== null &&
                        <Ionicons name="checkmark-done-circle-outline" size={24} color="green"/>
                    }

                </TouchableOpacity>
                {errorLocation && <Text style={{color: 'red'}}>{translate('choose_your_location_on_map')}</Text>}
            </View>

            <TouchableOpacity style={styles.signButton}
                              onPress={validate}
            >
                <Text style={{color: 'white'}}>{translate('continue',getLanguage())}</Text>
            </TouchableOpacity>
        </>
    )
}

const styles = StyleSheet.create({
    signButton: {
        height: 50,
        width: '70%',
        backgroundColor: 'rgb(0,0,0)',
        borderRadius: 50,
        margin: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 50,

    },
    profilePhoto: {
        alignItems: 'center', justifyContent: 'center', marginTop: 10,
        shadowColor: 'black',
        shadowOpacity: 0.5,
        shadowOffset: {width: 0, height: 2},
        shadowRadius: 10,
        elevation: 5,
        width: 100,
        height: 100,
        borderRadius: 100,
        backgroundColor: 'white'
    },
    textInput: {
        borderRadius: 50,
        width: '80%',
    },
    inputContainer: {
        width: '80%',
        marginTop: 20,
    },
    chooseMap: {
        height: 50,
        backgroundColor: 'white',
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: 'black',
        shadowOpacity: 0.5,
        shadowOffset: {width: 0, height: 2},
        shadowRadius: 10,
        elevation: 5,
        flexDirection: 'row',
    },
    input: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        borderRadius: 10,
        padding: 10,
        shadowColor: '#838383',
        backgroundColor: 'white',
        shadowOffset: {width: 0, height: 12},
        shadowOpacity: 1,
        shadowRadius: 2,
        elevation: 5,

    },
});
export {styles}
const uriToBlob = (uri) => {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest()
        xhr.onload = function () {
            resolve(xhr.response)
        }
        xhr.onerror = function () {
            reject(new Error('uriToBlob failed'))
        }
        xhr.responseType = 'blob'
        xhr.open('GET', uri, true)

        xhr.send(null)
    })
}
const uploadImage = async (setLoading, imageUri, profileName, setImageUrl) => {
    setLoading(true);
    if (imageUri === null)
        return;
    const fileName = imageUri.substring(imageUri.lastIndexOf('/') + 1);
    const storageRef = ref(storage, `${profileName}/${fileName}`)
    const blobFile = await uriToBlob(imageUri)
    try {
        uploadBytes(storageRef, blobFile).then(async (snapshot) => {
            const url = await getDownloadURL(storageRef)
            setImageUrl(url)
            setLoading(false);
        })
    } catch (err) {
        setLoading(false);
        return null
    }
}

export {uriToBlob, uploadImage}
export default Stage1
