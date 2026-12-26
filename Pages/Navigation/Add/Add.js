import {ScrollView, Text, TouchableOpacity, View, StyleSheet, FlatList, Image, RefreshControl} from "react-native";
import  {Items} from "../../components/AllItems";
import React, {useCallback, useEffect, useRef, useState} from "react";
import {auth, firestore, getDocs, doc, updateDoc, collection, where, query} from "../../../firebase";
import Icons from "@expo/vector-icons/MaterialIcons";
import {BottomSheetModal, BottomSheetScrollView} from "@gorhom/bottom-sheet";
import CustomBackdrop from "../../components/CustomBackdrop";
import FilterView from "../../components/FilterView";
import {useTheme} from "@react-navigation/native";
import HandleProduct from "./HandleProduct";
import AddCategory from "./AddCategory";
import Spinner from "react-native-loading-spinner-overlay/src";
import {
    getLanguage,
    loadAllCategories,
    loadAllShopProducts,
    loadShop,
    loadUser,
    translate
} from "../../../BackEnd/Gets";
import {Entypo} from "@expo/vector-icons";
import MasonryList from "reanimated-masonry-list";
import {Ionicons} from '@expo/vector-icons';
import AddLoading from "./AddLoading";

const Add = ({navigation}) => {
    const {colors} = useTheme();
    colors.primary = "#000000";
    const [userId, setUserId] = useState(auth.currentUser.uid);
    const [loading, setLoading] = useState(false);
    const [userProfile, setUserProfile] = useState({});
    const [shopProfile, setShopProfile] = useState({});
    const [items, setItems] = useState({});
    const [categoryIndex, setCategoryIndex] = useState(0);
    const [allCategories, setAllCategories] = useState([])
    const [selectedCategories, setSelectedCategories] = useState([])
    const [tempSelectedCategories, setTempSelectedCategories] = useState([])
    const [selectedCategory, setSelectedCategory] = useState(null)
    const [allShopProducts, setAllShopProducts] = useState([])
    const [viewProduct, setViewProduct] = useState([])
    const [isAddLoading, setIsAddLoading] = useState(false)

    if (userId === null) {
        navigation.replace('Login')
    }
    useEffect(() => {
        if (selectedCategory !== null) {
            let viewProduct = allShopProducts.filter(item => item.category === selectedCategory)
            setViewProduct(viewProduct)
        } else
            setViewProduct([])
    }, [allShopProducts, selectedCategory])

    useEffect(() => {
        let selectedCategories = shopProfile.selectedCategories
        if (selectedCategories === undefined)
            selectedCategories = []
        setTempSelectedCategories(selectedCategories)
        if (!selectedCategories.includes(selectedCategory)) {
            if (selectedCategories.length > 0) {
                setCategoryIndex(0)
                setSelectedCategory(selectedCategories[0])
            } else {
                setCategoryIndex(null)
                setSelectedCategory(null)
            }
        }

        selectedCategories.push(translate('add',getLanguage()))
        setSelectedCategories(selectedCategories)
    }, [shopProfile])
    useEffect(() => {
            refresh()
        }, []
    )
    const uploadSelectedCategories = () => {
        setLoading(true)
        const collectionRef = collection(firestore, 'Shops');
        const q = query(collectionRef, where("id", "==", userId));
        getDocs(q).then(querySnapshot => {
            querySnapshot.forEach(doc => {
                const newData = doc.data()
                newData.selectedCategories = tempSelectedCategories.filter(item => item !== translate('add',getLanguage()))
                updateDoc(doc.ref, newData).then(r => {
                    refresh()
                })
            })
        })
            .catch(error => {
                console.error('Error getting documents:', error);
                setLoading(false)
            });
    }
    const refresh = () => {
        setIsAddLoading(true)
        loadUser(userId, setUserProfile).then(r =>
            loadShop(userId, setShopProfile).then(r =>
                loadAllCategories(setAllCategories).then(r => {
                    loadAllShopProducts(userId, setAllShopProducts).then(r =>
                    setIsAddLoading(false))
                }))).catch(e => {
            setIsAddLoading(false)
        })
    }
    const refreshProducts = () => {
        setLoading(true)
        loadAllShopProducts(userId, setAllShopProducts).then(r =>
            setLoading(false)).catch(e => {
            setLoading(false)
        })
    }

    const bottomSheetModalRef = useRef(null);
    const bottomSheetModalAddCategoryRef = useRef(null);
    const openFilterModal = useCallback(() => {
        bottomSheetModalRef.current?.present();
    }, []);
    const closeFilterModal = useCallback(() => {
        bottomSheetModalRef.current?.dismiss();
    }, [])

    const openAddCategoryModal = useCallback(() => {
        bottomSheetModalAddCategoryRef.current?.present();
    }, [])
    const closeAddCategoryModal = useCallback(() => {
        bottomSheetModalAddCategoryRef.current?.dismiss();
    }, [])

    return <>
        <ScrollView
            style={{
                flex: 1,
                marginTop: 20,
            }}
            refreshControl={
                <RefreshControl
                    refreshing={loading}
                    onRefresh={refresh}
                />
            }
        >
            {
                isAddLoading &&
                <AddLoading/>
            }
            {
                !isAddLoading &&
                <>

                    <FlatList data={selectedCategories}
                              horizontal
                              showsHorizontalScrollIndicator={false}
                              contentContainerStyle={{
                                  paddingHorizontal: 16,
                                  gap: 12,
                                  marginBottom: 60,
                              }}
                              renderItem={({item, index}) => {
                                  const isSelected = categoryIndex === index;
                                  return (
                                      <TouchableOpacity
                                          onPress={() => {
                                              if (item !== translate('add',getLanguage())) {
                                                  setSelectedCategory(item)
                                                  setCategoryIndex(index)
                                              } else {
                                                  openAddCategoryModal()
                                              }
                                          }
                                          }
                                          style={{
                                              backgroundColor: isSelected && item !== translate('add',getLanguage()) ? colors.primary : colors.card,
                                              paddingHorizontal: 20,
                                              paddingVertical: 12,
                                              borderRadius: 100,
                                              shadowColor: "#000",
                                              elevation: 5,
                                              margin: 5,
                                          }}
                                      >
                                          {
                                              item === translate('add',getLanguage()) ? <Icons name={'add'} size={20} color={'black'}/>
                                                  :
                                                  <Text
                                                      style={{
                                                          color: isSelected ? colors.background : colors.text,
                                                          fontWeight: "600",
                                                          fontSize: 14,
                                                          opacity: isSelected ? 1 : 0.5,
                                                      }}
                                                  >
                                                      {item}
                                                  </Text>
                                          }
                                      </TouchableOpacity>
                                  );
                              }}
                    />
                    {
                        selectedCategory !== null &&
                        <TouchableOpacity style={styles.addBtn}
                                          onPress={openFilterModal}>
                            <Ionicons name="add-outline" size={30} color="black"/>
                        </TouchableOpacity>
                    }
                    <Items viewProducts={viewProduct} navigation={navigation}
                           user={userProfile}
                    />

                    <BottomSheetModal
                        snapPoints={["85%"]}
                        index={0}
                        ref={bottomSheetModalRef}
                        backdropComponent={(props) => <CustomBackdrop {...props} />}
                        backgroundStyle={{
                            borderRadius: 24,
                            backgroundColor: colors.card,
                        }}
                        handleIndicatorStyle={{backgroundColor: colors.primary,}}>
                        <BottomSheetScrollView>
                            <HandleProduct setLoading={setLoading} loading={loading}
                                           Category={selectedCategory} userId={userId}
                                           closeFilterModal={closeFilterModal}
                                           setShopProfile={setShopProfile}
                                           shopProfile={shopProfile}
                                           userProfile={userProfile}
                                           refreshProducts={refreshProducts}

                            />
                        </BottomSheetScrollView>

                    </BottomSheetModal>

                    <BottomSheetModal snapPoints={['45%']} index={0} ref={bottomSheetModalAddCategoryRef}
                                      backdropComponent={(props) => <CustomBackdrop {...props} />}>
                        <TouchableOpacity
                            style={{
                                backgroundColor: 'rgb(102,148,229)',
                                borderRadius: 100,
                                shadowColor: "#000",
                                elevation: 50,
                                height: 50,
                                width: 70,
                                alignSelf: 'center',
                                alignItems: 'center',
                                justifyContent: 'center',
                                zIndex: 1,
                                position: 'absolute',
                                bottom: 20,
                                right: 20,
                            }}
                            onPress={() => {
                                uploadSelectedCategories()
                                closeAddCategoryModal()
                            }}
                        >
                            <Text style={{color: 'white'}}>{translate('save')}</Text>
                        </TouchableOpacity>

                        <BottomSheetScrollView>
                            <AddCategory setSelectedCategories={setSelectedCategories}
                                         selectedCategories={selectedCategories}
                                         allCategories={allCategories}
                                         tempSelectedCategories={tempSelectedCategories}
                                         setTempSelectedCategories={setTempSelectedCategories}
                            />

                        </BottomSheetScrollView>
                    </BottomSheetModal>
                </>
            }
        </ScrollView>
    </>
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    addBtn: {
        zIndex: 2,
        height: 50,
        width: 50,
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 100,
        position: 'absolute',
        backgroundColor: 'white',
        top: 60,
        shadowColor: "#000",
        elevation: 5,
        shadowOffset: {
            width: 0,
            height: 5,
        }
    }
});
export default Add;
