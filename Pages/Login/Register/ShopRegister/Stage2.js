import {Button, Image, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View} from "react-native";
import {styles} from "./Stage1";
import {useEffect, useRef, useState} from "react";
import {MaterialIcons} from '@expo/vector-icons';
import ChooseLocation from "./ChooseLocation/ChooseLocation";

const Stage2 = ({setStage, shopAddress, setShopAddress, location, setLocation}) => {
    const [isModalVisible, setModalVisible] = useState(false);
    const [errorAddress, setErrorAddress] = useState(false);
    const [errorLocation, setErrorLocation] = useState(false);
    const toggleModal = () => {
        setModalVisible(!isModalVisible);
    };
    useEffect(() => {
        if (shopAddress !== '') {
            setErrorAddress(false)
        }
        if (location !== null) {
            setErrorLocation(false)
        }
    }, [shopAddress, location]);
    const validate = () => {
        let valid = true;
        if (shopAddress === '') {
            valid = false;
            setErrorAddress(true);
        }
        if (location === null) {
            valid = false;
            setErrorLocation(true);
        }
        if (valid) {
            setStage(3)
        }
    }
    return (
        <>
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
                    Address
                </Text>
                <View style={[styles.input, {minHeight: 100}]}>
                    <TextInput placeholder={'Enter your Address in detail'}
                               style={styles.textInput}
                               multiline={true}
                               numberOfLines={4}
                               maxLength={200}
                               value={shopAddress}
                               onChangeText={setShopAddress}
                    />
                </View>
                {
                    errorAddress && <Text style={{color: 'red'}}>Enter your Address</Text>
                }

            </View>
            <View style={styles.inputContainer}>
                <TouchableOpacity
                    style={styles.chooseMap}
                    onPress={toggleModal}>
                    <Text style={{color: 'black'}}>Choose Location on Map</Text>
                    <MaterialIcons name="location-pin" size={24} color="black"/>
                </TouchableOpacity>
                {errorLocation && <Text style={{color: 'red'}}>Choose your location on map</Text>}
            </View>
            <TouchableOpacity style={styles.signButton}
                              onPress={validate}>
                <Text style={{color: 'white'}}>Continue</Text>
            </TouchableOpacity>
        </>
    )
}

export default Stage2
