import React, {useEffect, useState} from 'react';
import {SectionRow, SettingsPage, NavigateRow, BaseRow, CheckRow, SwitchRow} from 'react-native-settings-view';
import {Button, Linking, RefreshControl, ScrollView, Text, TextInput, TouchableOpacity, View} from "react-native";
import {auth} from "../../../../firebase";
import {getLanguage, loadUser, translate, updateAddress, updateName} from "../../../../BackEnd/Gets";

const handleLinkPress = (url) => {
    Linking.openURL(url).catch((error) => console.error('Error opening URL: ', error));
};
const Settings = ({navigation}) => {
    const [opened, setOpened] = React.useState('none');
    const [user, setUser] = React.useState(null);
    const [userId, setUserId] = useState(auth.currentUser.uid);
    const [loading, setLoading] = useState(false);
    const [address, setAddress] = useState('');
    const [name, setName] = useState('');
    const nameUpdate = () => {
        setLoading(true)
        updateName(userId, name).then(() => {
            setLoading(false)

        }).catch((error) => {
            setLoading(false)
        })
    }
    const addressUpdate = () => {
        setLoading(true)
        updateAddress(userId, address).then(() => {
            setLoading(false)

        }).catch((error) => {
            setLoading(false)
        })
    }
    const refresh = () => {
        setLoading(true)
        loadUser(userId, setUser).then((user) => {
            setUser(user);
            setLoading(false)
        }).catch((error) => {
            setLoading(false)
        })
    }
    React.useEffect(() => {
        refresh()
    }, []);
    useEffect(() => {
        if (user) {
            setName(user.name);
            setAddress(user.address);
        }
    }, [user]);
    const click = (name) => {
        if (opened !== 'none') {
            if (opened !== name)
                setOpened(name);
            else
                setOpened('none');
        } else
            setOpened(name);
    }
    return (
        <ScrollView
            refreshControl={
                <RefreshControl refreshing={loading}
                                onRefresh={refresh}
                />
            }
        >
            <SettingsPage style={{marginTop: 0}}>
                <SectionRow>
                    <NavigateRow
                        text={translate('name',getLanguage())}
                        leftIcon={{
                            name: 'person',
                            type: 'material-icons',
                        }}
                        onPress={() => click('name')}
                    />
                    {
                        (opened === 'name') &&
                        <View style={{padding: 10, display: 'flex', flexDirection: 'column', marginLeft: 10}}>
                            <TextInput placeholder={translate('name',getLanguage())} value={name} style={styles.textInput1}
                                       onChangeText={setName}
                                       maxLength={10}
                            />
                            <TouchableOpacity style={styles.save}
                                              onPress={nameUpdate}>
                                <Text style={{color: 'white', textAlign: 'center', fontSize: 15}}>
                                    {translate('save',getLanguage())}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    }

                </SectionRow>

                <SectionRow>
                    <NavigateRow
                        text={translate('address',getLanguage())}
                        leftIcon={{
                            name: 'home',
                            type: 'material-icons',
                        }}
                        onPress={() => click('address')}
                    />
                    {
                        (opened === 'address') &&
                        <View style={{padding: 10, display: 'flex', flexDirection: 'column', marginLeft: 10}}>
                            <TextInput placeholder={translate('address',getLanguage())} value={address} onChangeText={setAddress}
                                       style={[styles.textInput1, styles.textAddress]}
                                       numberOfLines={3}
                                       multiline={true}
                                       maxLength={100}

                            />
                            <TouchableOpacity style={styles.save}
                                              onPress={addressUpdate}>
                                <Text style={{color: 'white', textAlign: 'center', fontSize: 15}}>
                                    {translate('save',getLanguage())}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    }
                </SectionRow>
                <SectionRow>
                    <NavigateRow
                        text={translate('contact_us',getLanguage())}
                        leftIcon={{
                            name: 'contacts',
                            type: 'antdesign',
                        }}
                        onPress={() => click('aboutUs')}
                    />
                    {
                        (opened === 'aboutUs') &&
                        <View style={{padding: 10, display: 'flex', flexDirection: 'column', marginLeft: 10}}>
                            <Text>I work as a Fullstack developer student at GUC. Feel free to reach out to me.</Text>
                            <View style={styles.container}>
                                <Text style={styles.linkText}
                                      onPress={() => handleLinkPress('https://www.linkedin.com/in/ramez-lahzy-68727a33b/')}>
                                    Linkin
                                </Text>
                                <Text style={styles.linkText}
                                      onPress={() => handleLinkPress('https://www.facebook.com/ramez.nashaat.58')}>
                                    Facebook
                                </Text>
                            </View>
                        </View>
                    }
                </SectionRow>
                <SectionRow>
                    <NavigateRow
                        text={translate('logout',getLanguage())}
                        leftIcon={{
                            name: 'logout',
                            type: 'logout',
                        }}
                        onPress={() => {
                            auth.signOut().then(() => {
                                navigation.navigate('Login')
                            }).catch((error) => {
                            });

                        }}
                    />

                </SectionRow>

            </SettingsPage>
        </ScrollView>
    )
}

export default Settings;

const styles = {
    save: {
        borderRadius: 10, justifyContent: 'center',
        alignSelf: 'flex-end',
        padding: 10,
        backgroundColor: 'black',
    },
    textInput1: {
        borderWidth: 1, borderRadius: 10, justifyContent: 'center',
        borderColor: 'rgb(197,197,197)',
        width: '50%',
        padding: 10,
        marginBottom: 10

    },
    textPassword: {
        width: '80%',
    },
    textAddress: {
        width: '80%',
        height: 100,
    },
    container: {
        flex: 1,
        justifyContent: 'space-around',
        alignItems: 'center',
        flexDirection: 'row',

    },
    linkText: {
        fontSize: 16,
        color: 'blue',
        textDecorationLine: 'underline',
        marginVertical: 10,
    },
}
