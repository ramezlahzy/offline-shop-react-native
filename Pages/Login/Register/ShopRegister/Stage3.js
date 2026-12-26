import {Button, Image, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View} from "react-native";
import {styles} from "./Stage1";
import {useEffect, useRef, useState} from "react";
import {FontAwesome, Ionicons, MaterialIcons} from '@expo/vector-icons';
import * as React from "react";

const Stage3 = ({setStage, setShopPassword, shopPassword, setShopPhone, shopPhone}) => {
    const [isModalVisible, setModalVisible] = useState(false);
    const [phoneError, setPhoneError] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const [rePasswordError, setRePasswordError] = useState("");
    const [rePassword, setRePassword] = useState("");
    const toggleModal = () => {
        setModalVisible(!isModalVisible);
    }
    const validate = () => {
        let valid = true;
        if (shopPhone.length !== 11 || shopPhone[0] !== '0' || shopPhone[1] !== '1') {
            setPhoneError("Phone number must be on format 01*********");
            valid = false;
        } else {
            setPhoneError("");
        }
        if (shopPassword.length < 8) {
            valid = false;
            setPasswordError("Password must be at least 8 characters");
        } else {
            setPasswordError("");
        }
        if (shopPassword !== rePassword) {
            valid = false;
            setRePasswordError("Password doesn't match");
        } else {
            setRePasswordError("");
        }
        if (valid) {
            setStage(4);
        }
    }

    return (
        <>
            <View style={styles.inputContainer}>
                <Text>
                    Phone
                </Text>
                <View style={styles.input}>

                    <TextInput placeholder={'01234567899'}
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
                <Text style={{color: 'red', fontSize: 12, left: 10}}>
                    {phoneError}
                </Text>
            </View>
            <View style={styles.inputContainer}>
                <Text>
                    Password
                </Text>
                <View style={styles.input}>
                    <TextInput placeholder={'Enter your Password'}
                               style={styles.textInput}
                               secureTextEntry={true}
                               value={shopPassword}
                               onChangeText={setShopPassword}
                    />
                    <FontAwesome name="lock" size={24} color="black"/>
                </View>
                <Text style={{color: 'red', fontSize: 12, left: 10}}>
                    {passwordError}
                </Text>

            </View>
            <View style={styles.inputContainer}>
                <Text>
                    Re-Password
                </Text>
                <View style={styles.input}>
                    <TextInput placeholder={'Enter your Password again'}
                               style={styles.textInput}
                               secureTextEntry={true}
                               value={rePassword}
                               onChangeText={setRePassword}
                    />
                    <FontAwesome name="lock" size={24} color="black"/>
                </View>
                <Text style={{color: 'red', fontSize: 12, left: 10}}>
                    {rePasswordError}
                </Text>

            </View>
            <TouchableOpacity style={styles.signButton} onPress={validate}>
                <Text style={{color: 'white'}}>Continue</Text>
            </TouchableOpacity>

        </>
    )
}

export default Stage3
