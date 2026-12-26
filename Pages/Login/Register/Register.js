import {
    Button,
    Image,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";
import {Ionicons} from '@expo/vector-icons';
import ShopRegister from "./ShopRegister/ShopRegister";
import {useState} from "react";
import CustomerRegister from "./CustomerRegister/CustomerRegister";
import {getLanguage, translate} from "../../../BackEnd/Gets";
const Register = ({navigation}) => {
    const [type, setType] = useState('');
    const [loading, setLoading] = useState(false);
    return (
        <>
            {
                type === '' &&
                <View
                    style={{
                        display: 'flex',
                        flexDirection: 'row',
                        justifyContent: 'center',
                        width: '100%',
                        height: "100%",
                        alignItems: 'center',
                    }}
                >
                    <TouchableOpacity
                        style={type === "customer" ? [styles.btn_white, styles.btn] : [styles.btn_black, styles.btn]}
                        onPress={() => setType('customer')}
                    >
                        <Text
                            style={type === "customer" ? styles.txt_black : styles.txt_white}>
                            {translate('customer',getLanguage())}
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={type !== "customer" ? [styles.btn_white, styles.btn] : [styles.btn_black, styles.btn]}
                        onPress={() => setType('seller')}
                    ><Text
                        style={type !== "customer" ? styles.txt_black : styles.txt_white}>
                        {translate('seller',getLanguage())}
                    </Text>
                    </TouchableOpacity>
                </View>

            }
            {
                type !== '' &&
            <ScrollView
            refreshControl={
                <RefreshControl
                    refreshing={loading}
                />
            }
            style={styles.container}>
            <View style={styles.Header}>
                <TouchableOpacity onPress={() => navigation.goBack()}
                                  style={{ margin: 20, position: 'absolute', left: 0, top: 0,}}>
                    <Ionicons name="arrow-back-outline" size={34} color="white"/>
                </TouchableOpacity>
                <Text style={styles.textHeader}>Register</Text>
            </View>
            <View style={styles.body}>
                {
                    type === 'seller' &&
                    <ShopRegister
                        loading={loading}
                        setLoading={setLoading}
                        navigation={navigation}
                    />
                }
                {
                    type === 'customer' &&
                    <CustomerRegister
                        loading={loading}
                        setLoading={setLoading}
                        navigation={navigation}/>
                }
            </View>

        </ScrollView>
            }
        </>

    );
}

const styles = StyleSheet.create({
    btn: {
        width: 100,
        height: 50,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: 'black',
        shadowOpacity: 0.5,
        shadowOffset: {width: 0, height: 2},
        shadowRadius: 10,
        elevation: 5,
        margin: 10,
    },
    btn_black: {
        backgroundColor: 'black',
    },
    txt_black: {
        color: 'black',
    },
    txt_white: {
        color: 'white',
    },
    btn_white: {
        backgroundColor: 'white',
    },
    body: {
        alignItems: 'center',
        justifyContent: 'flex-start',
        backgroundColor: 'white',
        borderTopStartRadius: 70,
        minHeight: '100%',
        marginTop: -50,

    }, container: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'white',
    }
    , Header: {
        justifyContent: 'center',
        alignItems: 'center',
        padding: 25,
        backgroundColor: 'black',
        paddingBottom: '20%',
    },
    textHeader: {
        fontSize: 30,
        color: 'white',
        fontWeight: 500,

    },
});

export default Register;
