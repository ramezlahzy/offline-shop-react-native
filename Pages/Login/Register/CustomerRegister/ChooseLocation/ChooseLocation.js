import {googleMapsKey} from '../../../../../config';
import {
    Button,
    Image,
    Text,
    TouchableOpacity,
    View,
    StyleSheet,
    TextInput,
    ScrollView,
    KeyboardAvoidingView
} from "react-native";
import MapView, {Marker} from "react-native-maps";
import {useEffect, useRef, useState} from "react";
import * as Location from "expo-location";
import {Ionicons} from '@expo/vector-icons';
import {EvilIcons} from '@expo/vector-icons';
import {MaterialIcons} from '@expo/vector-icons';
import {GooglePlacesAutocomplete} from 'react-native-google-places-autocomplete';
import {SafeAreaView} from "react-native-safe-area-context";

const ChooseLocation = ({toggleModal,setLocation}) => {
    const [selectedLocation, setSelectedLocation] = useState(null);
    const mapRef = useRef(null);
    useEffect(() => {
    });
    const handleMapPress = (event) => {
        setSelectedLocation({
            latitude: event.nativeEvent.coordinate.latitude,
            longitude: event.nativeEvent.coordinate.longitude,
        });
    };
    const handSetLocation = (lat, lang) => {
        setSelectedLocation({
            latitude: lat,
            longitude: lang,
        });
        mapRef.current.animateToRegion({
            latitude: lat,
            longitude: lang,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
        });

    }
    const getCurrentLocation = async () => {
        try {
            const {status} = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                console.error('Permission denied for location access');
                return;
            }
            const location = await Location.getCurrentPositionAsync({});
            setSelectedLocation({
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
            });
            mapRef.current.animateToRegion({
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
                latitudeDelta: 0.0922,
                longitudeDelta: 0.0421,
            });
        } catch (error) {
            console.error('Error getting current location:', error);
        }
    };
    const searchRef = useRef();
    const [searchText, setSearchText] = useState('');
    useEffect(() => {
        searchRef.current?.setAddressText(searchText);
    }, []);

    const handlePlaceSelect = (data, details) => {
        handSetLocation(details.geometry.location.lat, details.geometry.location.lng);
    };

    return (
        <View style={{
            flex: 1, justifyContent: 'center', alignItems: 'center'
        }}>
            <View style={styles.head}>
                <Ionicons name="arrow-back-outline" size={24} color="black"
                          onPress={toggleModal}/>
                <View
                    style={styles.searchBar}>
                    <EvilIcons name="search" size={30} color="black"/>

                    <GooglePlacesAutocomplete
                        fetchDetails={true}
                        listViewDisplayed={false}
                        placeholder='Search'
                        ref={searchRef}
                        onPress={(data, details = null) => {
                            handSetLocation(details.geometry.location.lat, details.geometry.location.lng);
                        }}
                        query={{
                            key: googleMapsKey,
                            language: 'en',
                        }}
                        styles={{
                            listView: styles.listView,
                            container: {

                            },
                            textInputContainer: {
                                width: '100%',
                                height: '90%',

                            },
                            textInput: {
                                width: '100%',
                                height: '100%',
                            }

                        }}
                    />
                    <MaterialIcons name="cancel" size={24} color="black"
                                      onPress={() => {
                                          searchRef.current?.setAddressText('');
                                      }}
                    />
                </View>
            </View>
            <View style={styles.map}>
                <MapView
                    ref={mapRef}
                    style={styles.actualMap}
                    onPress={handleMapPress}
                    initialRegion={{
                        latitude: 37.78825,
                        longitude: -122.4324,
                        latitudeDelta: 0.0922,
                        longitudeDelta: 0.0421,
                    }}
                >
                    {selectedLocation && (
                        <Marker coordinate={selectedLocation}/>
                    )}
                </MapView>
                <TouchableOpacity
                    onPress={getCurrentLocation}
                    style={styles.currentButton}>
                    <MaterialIcons name="my-location" size={35} color="red"/>
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => {
                        setLocation(selectedLocation);
                        toggleModal();
                    }}
                    style={styles.confirmButton}

                >
                    <Text
                        style={{color: 'white'}}
                    >Choose Here</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    listView: {
        elevation: 1,
        backgroundColor: 'white',
        position: 'absolute', // and the absolute position.
        zIndex: 500,
        top: 67,
    },
    confirmButton: {
        position: 'absolute',
        bottom: "5%",
        width: '90%',
        height: '7%',
        zIndex: 1,
        backgroundColor: 'black',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
    }
    ,
    currentButton: {
        position: 'absolute',
        bottom: '15%',
        right: '10%',
        borderRadius: 50,
        padding: 10,
        backgroundColor: 'white',
        justifyContent: 'center',
        alignItems: 'center',
        display: 'flex',
    }
    , actualMap: {
        flex: 1,
        width: '100%',
        height: '100%',
    },
    inputSearch: {
        width: '80%',
        height: '100%',
        padding: 10,
        fontSize: 20,
    },
    searchBar: {
        width: '90%',
        height: 60,
        borderWidth: .1,
        borderRadius: 2,
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        paddingLeft: 10,
        paddingRight: 10,
    }
    ,
    map: {
        backgroundColor: 'white',
        width: '100%',
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },
    head: {
        position: 'absolute',
        width: '100%',
        top: 0,
        height: 80,
        zIndex: 1,
        backgroundColor: 'white',
        justifyContent: 'space-around',
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'row',
        padding: 10
    }
})
export default ChooseLocation
