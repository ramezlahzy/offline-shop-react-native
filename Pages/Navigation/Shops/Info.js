import {Text, View, StyleSheet, Linking} from 'react-native';
import {AntDesign} from '@expo/vector-icons';
import {Entypo} from '@expo/vector-icons';
import MapView, {Marker, PROVIDER_GOOGLE} from 'react-native-maps';
import {TouchableOpacity} from "@gorhom/bottom-sheet";
import {getLanguage, translate} from "../../../BackEnd/Gets";

const Info = ({shop,user}) => {

    return (<View style={{padding: 10}}>

        <View style={styles.oneInfo}>
            <AntDesign name="phone" size={24} color="black" style={styles.icon}/>
            <Text style={styles.infoName}>{translate('phone',getLanguage())}</Text>
            <Text style={styles.info}>{user.phone}</Text>
        </View>
        <HorizontalLine/>
        <View style={styles.oneInfo}>
            <AntDesign name="forward" size={24} color="black"  style={styles.icon}/>

            <Text style={styles.infoName}>{translate('followers',getLanguage())}</Text>
            <Text style={styles.info}>
                {
                    shop.followers
                }
            </Text>
        </View>
        <HorizontalLine/>
        <View style={styles.oneInfo}>
            <Entypo name="location" size={24} color="black" style={styles.icon}/>
            <Text style={styles.infoName}>{translate('location',getLanguage())}</Text>
            <Text style={styles.info}>
                {
                    user.address
                }
            </Text>
        </View>

        <HorizontalLine/>
        <Map
        location={user.location}
        />
    </View>);
}
const HorizontalLine = () => {
    return <View style={{
        borderBottomWidth: 1,
        borderColor: 'rgb(208,208,208)',
        marginVertical: 10,
        width: '60%',
        alignSelf: 'center'
    }}/>;
};
const Map = ({location}) => {
    const initialRegion = {
        latitude: location.latitude,
        longitude: location.longitude,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
    };
    const handleMarkerPress = () => {
        const { latitude, longitude } = initialRegion;
        const url = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
        Linking.openURL(url).then(r => console.log(r));
    };
    return (
            <TouchableOpacity
                onPress={handleMarkerPress}
                style={styles.mapContainer}>
                <MapView
                    style={styles.map}
                    initialRegion={initialRegion}
                    provider={PROVIDER_GOOGLE}
                >
                    <Marker
                        coordinate={{ latitude: location.latitude, longitude: location.longitude }}
                        title="Marker Title"
                        description="Marker Description"
                    />
                </MapView>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    icon: {flex: 1},
    infoName: {flex: 3},
    info: {flex: 6, display: 'flex', textAlign: 'right'},
    oneInfo: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        minHeight: 50,
        justifyContent: "space-between",
        paddingEnd: 20,
        paddingStart: 20,
    },

    mapContainer: {
        width: '95%', // Adjust the width as per your requirement
        height: 200, // Adjust the height as per your requirement
        borderRadius: 20, // Change this value to set the desired border radius
        overflow: 'hidden', // This ensures that the border radius is applied
        alignSelf: 'center',
        marginTop: 20,
    },
    map: {
        flex: 1,
    },
});

export default Info;
