import React, { useState, useMemo } from 'react';
import {
    View,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    TextInput,
    Image,
    ScrollView,
    Platform,
} from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useTranslation } from 'react-i18next';
import * as Haptics from 'expo-haptics';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import { ScreenContainer, CustomText } from '../../components/common';
import MenuCard from '../../components/menu/MenuCard';
import { COLORS, SHADOWS, GLOWS } from '../../constants/theme';
import { MENU_ITEMS, CATEGORIES } from '../../constants/menuData';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { MainStackParamList } from '../../utils/types';

type HomeScreenNavigationProp = StackNavigationProp<MainStackParamList, 'Home'>;

const HomeScreen = () => {
    const { t } = useTranslation();
    const { profile } = useAuth();
    const { itemCount, total } = useCart();
    const navigation = useNavigation<HomeScreenNavigationProp>();
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

    const filteredItems = useMemo(() => {
        return MENU_ITEMS.filter((item) => {
            const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
            const matchesCategory = !!selectedCategory ? item.category === selectedCategory : true;
            return matchesSearch && matchesCategory;
        });
    }, [search, selectedCategory]);

    const renderHeader = () => (
        <View style={styles.header}>
            <View style={styles.topRow}>
                <View>
                    <CustomText style={styles.greeting}>
                        {t('home.greeting', { name: profile?.displayName?.split(' ')[0] || t('home.guest') })}
                    </CustomText>
                    <CustomText variant="h1" style={styles.title}>
                        {t('home.title')}
                    </CustomText>
                </View>
                <View style={styles.headerActions}>
                    <TouchableOpacity
                        style={styles.cartHeaderButton}
                        onPress={() => navigation.navigate('Cart')}
                    >
                        <Ionicons name="bag-outline" size={24} color="#FFF" />
                        {itemCount > 0 && (
                            <View style={styles.badge}>
                                <CustomText style={styles.badgeText}>{itemCount}</CustomText>
                            </View>
                        )}
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.profileButton}>
                        <Image
                            source={{ uri: 'https://i.pravatar.cc/100' }}
                            style={styles.profileImage}
                        />
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.searchContainer}>
                <Ionicons name="search" size={20} color="rgba(255, 255, 255, 0.4)" />
                <TextInput
                    placeholder={t('home.search_placeholder')}
                    placeholderTextColor="rgba(255, 255, 255, 0.4)"
                    style={styles.searchInput}
                    value={search}
                    onChangeText={setSearch}
                />
                <TouchableOpacity style={styles.filterButton}>
                    <Ionicons name="options-outline" size={20} color="#000" />
                </TouchableOpacity>
            </View>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.categoryList}
            >
                {[null, ...CATEGORIES].map((item, index) => (
                    <TouchableOpacity
                        key={item || 'all'}
                        style={[
                            styles.categoryItem,
                            selectedCategory === item && styles.selectedCategory,
                        ]}
                        onPress={() => {
                            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                            setSelectedCategory(item);
                        }}
                    >
                        {Platform.OS === 'ios' ? (
                            <BlurView
                                intensity={selectedCategory === item ? 100 : 40}
                                tint={selectedCategory === item ? "light" : "dark"}
                                style={[
                                    styles.categoryIcon,
                                    selectedCategory === item && styles.selectedCategoryIcon
                                ]}
                            >
                                <Ionicons
                                    name={getCategoryIcon(item)}
                                    size={28}
                                    color={selectedCategory === item ? '#000' : '#FFF'}
                                />
                            </BlurView>
                        ) : (
                            <View
                                style={[
                                    styles.categoryIcon,
                                    selectedCategory === item && styles.selectedCategoryIcon,
                                    { backgroundColor: selectedCategory === item ? '#FF6B35' : 'rgba(255, 255, 255, 0.15)' }
                                ]}
                            >
                                <Ionicons
                                    name={getCategoryIcon(item)}
                                    size={28}
                                    color={selectedCategory === item ? '#000' : '#FFF'}
                                />
                            </View>
                        )}
                        <CustomText
                            style={[
                                styles.categoryText,
                                selectedCategory === item && styles.selectedCategoryText,
                            ]}
                        >
                            {item ? t(`categories.${item}`) : t('home.all')}
                        </CustomText>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
    );

    return (
        <View style={{ flex: 1, backgroundColor: COLORS.background }}>
            <ScreenContainer withPadding={false} scrollable={false}>
                <FlatList
                    ListHeaderComponent={renderHeader}
                    data={filteredItems}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <MenuCard
                            item={item}
                            onPress={() => navigation.navigate('Detail', { item })}
                        />
                    )}
                    numColumns={2}
                    columnWrapperStyle={styles.columnWrapper}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                />
            </ScreenContainer>
            {itemCount > 0 && (
                <TouchableOpacity
                    style={styles.floatingCart}
                    onPress={() => navigation.navigate('Cart')}
                    activeOpacity={0.9}
                >
                    <View style={styles.floatingCartContent}>
                        <View style={styles.floatingItemCount}>
                            <CustomText style={styles.floatingItemText}>{itemCount}</CustomText>
                        </View>
                        <CustomText style={styles.floatingCartTitle}>{t('home.view_bag')}</CustomText>
                        <CustomText style={styles.floatingCartTotal}>${total.toFixed(2)}</CustomText>
                    </View>
                </TouchableOpacity>
            )}
        </View>
    );
};

const getCategoryIcon = (category: string | null): any => {
    switch (category) {
        case 'Hibachi': return 'flame-outline';
        case 'Sushi': return 'fish-outline';
        case 'Entradas': return 'restaurant-outline';
        case 'Bebidas': return 'beer-outline';
        case 'Postres': return 'ice-cream-outline';
        default: return 'apps-outline';
    }
};

const styles = StyleSheet.create({
    header: {
        paddingHorizontal: 20,
        paddingTop: 20,
    },
    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    headerActions: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    cartHeaderButton: {
        marginRight: 15,
        backgroundColor: '#1A1A1A',
        padding: 10,
        borderRadius: 12,
        position: 'relative',
    },
    badge: {
        position: 'absolute',
        top: -8,
        right: -8,
        backgroundColor: '#FF6B35',
        borderRadius: 11,
        minWidth: 22,
        height: 22,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 4,
        borderWidth: 2,
        borderColor: '#1A1A1A',
    },
    badgeText: {
        color: '#000',
        fontSize: 10,
        fontWeight: 'bold' as any,
    },
    greeting: {
        color: 'rgba(255, 255, 255, 0.6)',
        fontSize: 16,
        marginBottom: 4,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold' as any,
        color: '#FFF',
        lineHeight: 34,
        maxWidth: 200,
    },
    profileButton: {
        width: 50,
        height: 50,
        borderRadius: 15,
        overflow: 'hidden',
        borderWidth: 2,
        borderColor: '#FF6B35',
    },
    profileImage: {
        width: '100%',
        height: '100%',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: 22,
        paddingHorizontal: 16,
        height: 60,
        marginBottom: 28,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    searchInput: {
        flex: 1,
        color: '#FFF',
        marginLeft: 10,
        fontSize: 14,
    },
    filterButton: {
        backgroundColor: '#FF6B35',
        padding: 8,
        borderRadius: 12,
    },
    categoryList: {
        marginBottom: 20,
    },
    categoryItem: {
        alignItems: 'center',
        marginRight: 20,
        minWidth: 60,
    },
    selectedCategory: {
        transform: [{ scale: 1.05 }],
    },
    categoryIcon: {
        width: 68,
        height: 68,
        borderRadius: 24,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        overflow: 'hidden',
    },
    selectedCategoryIcon: {
        backgroundColor: '#FF6B35',
        borderColor: '#FF6B35',
    },
    categoryText: {
        fontSize: 13,
        color: 'rgba(255, 255, 255, 0.5)',
        fontWeight: '500' as any,
    },
    selectedCategoryText: {
        color: '#FF6B35',
        fontWeight: 'bold' as any,
    },
    listContent: {
        paddingBottom: 20,
    },
    columnWrapper: {
        justifyContent: 'space-between',
        paddingHorizontal: 20,
    },
    floatingCart: {
        position: 'absolute',
        bottom: 30,
        left: 20,
        right: 20,
        backgroundColor: '#FF6B35',
        borderRadius: 20,
        height: 60,
        ...SHADOWS.glass,
        justifyContent: 'center',
        paddingHorizontal: 20,
    },
    floatingCartContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    floatingItemCount: {
        backgroundColor: 'rgba(0,0,0,0.2)',
        borderRadius: 10,
        width: 30,
        height: 30,
        justifyContent: 'center',
        alignItems: 'center',
    },
    floatingItemText: {
        color: '#000',
        fontWeight: 'bold' as any,
    },
    floatingCartTitle: {
        flex: 1,
        marginLeft: 15,
        color: '#000',
        fontWeight: 'bold' as any,
        fontSize: 16,
    },
    floatingCartTotal: {
        color: '#000',
        fontWeight: 'bold' as any,
        fontSize: 16,
    },
});

export default HomeScreen;
