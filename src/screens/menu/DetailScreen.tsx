import React, { useState } from 'react';
import {
    View,
    StyleSheet,
    Image,
    TouchableOpacity,
    Dimensions,
    ScrollView,
    Platform,
} from 'react-native';
import { CustomText, Button } from '../../components/common';
import { COLORS, SHADOWS, GLOWS } from '../../constants/theme';
import { useCart } from '../../contexts/CartContext';
import { Ionicons } from '@expo/vector-icons';
import Toast from 'react-native-toast-message';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useTranslation } from 'react-i18next';
import * as Haptics from 'expo-haptics';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';

const { height, width } = Dimensions.get('window');

const DetailScreen = ({ route, navigation }: any) => {
    const { t } = useTranslation();
    const { item } = route.params;
    const { addItem, updateQuantity, items, itemCount } = useCart();
    const [quantity, setQuantity] = useState(1);

    const handleAddToCart = () => {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        const existing = items.find((i) => i.id === item.id);
        if (existing) {
            updateQuantity(item.id, existing.quantity + quantity);
        } else {
            // Add multiple times or update addItem to accept quantity
            for (let i = 0; i < quantity; i++) {
                addItem(item);
            }
        }

        Toast.show({
            type: 'success',
            text1: t('detail.added_to_cart'),
            text2: t('detail.added_success', { count: quantity, name: item.name }),
            position: 'bottom',
        });
    };

    const renderDetailContent = () => (
        <>
            <View style={styles.header}>
                <View style={styles.badgeCategory}>
                    <CustomText style={styles.badgeCategoryText}>{t(`categories.${item.category}`)}</CustomText>
                </View>
                <CustomText style={styles.name}>{item.name}</CustomText>
                <CustomText style={styles.price}>${item.price.toFixed(2)}</CustomText>
            </View>

            <CustomText style={styles.description}>
                {item.description}
            </CustomText>

            <View style={styles.statsRow}>
                {Platform.OS === 'ios' ? (
                    <BlurView intensity={20} tint="light" style={styles.statBadge}>
                        <Ionicons name="time-outline" size={18} color="#FF6B35" />
                        <CustomText style={styles.statText}>{t('detail.prep_time')}</CustomText>
                    </BlurView>
                ) : (
                    <View style={styles.statBadge}>
                        <Ionicons name="time-outline" size={18} color="#FF6B35" />
                        <CustomText style={styles.statText}>{t('detail.prep_time')}</CustomText>
                    </View>
                )}
                {Platform.OS === 'ios' ? (
                    <BlurView intensity={20} tint="light" style={styles.statBadge}>
                        <Ionicons name="flame-outline" size={18} color="#FF6B35" />
                        <CustomText style={styles.statText}>{t('detail.fresh')}</CustomText>
                    </BlurView>
                ) : (
                    <View style={styles.statBadge}>
                        <Ionicons name="flame-outline" size={18} color="#FF6B35" />
                        <CustomText style={styles.statText}>{t('detail.fresh')}</CustomText>
                    </View>
                )}
            </View>

            <View style={styles.footer}>
                <View style={styles.quantityContainer}>
                    <TouchableOpacity
                        onPress={() => setQuantity(Math.max(1, quantity - 1))}
                        style={styles.quantityButton}
                    >
                        <Ionicons name="remove" size={20} color="#FFF" />
                    </TouchableOpacity>
                    <CustomText style={styles.quantityText}>{quantity}</CustomText>
                    <TouchableOpacity
                        onPress={() => {
                            Haptics.selectionAsync();
                            setQuantity(quantity + 1);
                        }}
                        style={styles.quantityButton}
                    >
                        <Ionicons name="add" size={20} color="#000" />
                    </TouchableOpacity>
                </View>

                <TouchableOpacity
                    style={styles.heroButtonContainer}
                    onPress={handleAddToCart}
                    activeOpacity={0.8}
                >
                    <LinearGradient
                        colors={['#FF8C61', '#FF6B35']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.addBtn}
                    >
                        <CustomText style={styles.addBtnText}>{t('detail.add_to_cart')}</CustomText>
                    </LinearGradient>
                </TouchableOpacity>
            </View>
        </>
    );

    return (
        <View style={styles.container}>
            <View style={styles.imageContainer}>
                <Animated.Image
                    source={{ uri: item.image }}
                    style={styles.backgroundImage}
                    {...({ sharedTransitionTag: `item-image-${item.id}` } as any)}
                />
                <LinearGradient
                    colors={['transparent', 'rgba(0,0,0,0.3)', 'rgba(0,0,0,0.7)', '#000000']}
                    style={styles.gradient}
                />
            </View>

            <View style={styles.topActions}>
                <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => navigation.goBack()}
                >
                    <BlurView intensity={20} tint="dark" style={styles.iconBlur}>
                        <Ionicons name="chevron-back" size={24} color="#FFF" />
                    </BlurView>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => navigation.navigate('Cart')}
                >
                    <BlurView intensity={20} tint="dark" style={styles.iconBlur}>
                        <Ionicons name="bag-outline" size={24} color="#FFF" />
                        {itemCount > 0 && (
                            <View style={styles.badge}>
                                <CustomText style={styles.badgeText}>{itemCount}</CustomText>
                            </View>
                        )}
                    </BlurView>
                </TouchableOpacity>
            </View>

            <ScrollView
                style={styles.scroll}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.spacer} />

                {Platform.OS === 'ios' ? (
                    <BlurView intensity={90} tint="dark" style={styles.contentCard}>
                        {renderDetailContent()}
                    </BlurView>
                ) : (
                    <View style={styles.contentCard}>
                        {renderDetailContent()}
                    </View>
                )}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    imageContainer: {
        position: 'absolute',
        width: width,
        height: height * 0.6,
        top: 0,
    },
    backgroundImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    gradient: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '80%', // Increased from 60%
    },
    topActions: {
        position: 'absolute',
        top: 50,
        left: 20,
        right: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        zIndex: 10,
    },
    actionButton: {
        zIndex: 10,
    },
    iconBlur: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
        position: 'relative',
    },
    badge: {
        position: 'absolute',
        top: 5,
        right: 5,
        backgroundColor: '#FF6B35',
        borderRadius: 8,
        minWidth: 16,
        height: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    badgeText: {
        color: '#000',
        fontSize: 9,
        fontWeight: 'bold' as any,
    },
    scroll: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 40,
    },
    spacer: {
        height: height * 0.45,
    },
    contentCard: {
        marginHorizontal: 12,
        borderRadius: 40,
        padding: 28,
        borderWidth: 1.5,
        borderColor: 'rgba(255,255,255,0.25)',
        backgroundColor: 'rgba(10, 10, 10, 0.75)',
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.5,
        shadowRadius: 20,
        elevation: 10,
    },
    badgeCategory: {
        backgroundColor: 'rgba(255, 107, 53, 0.2)',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
        alignSelf: 'flex-start',
        marginBottom: 12,
    },
    badgeCategoryText: {
        color: '#FF6B35',
        fontWeight: 'bold' as any,
        fontSize: 12,
    },
    header: {
        marginBottom: 20,
    },
    name: {
        fontSize: 28,
        fontWeight: 'bold' as any,
        marginBottom: 8,
        color: '#FFF',
    },
    price: {
        fontSize: 24,
        color: '#FF6B35',
        fontWeight: 'bold' as any,
    },
    description: {
        color: 'rgba(255, 255, 255, 0.6)',
        lineHeight: 24,
        marginBottom: 24,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 32,
    },
    statBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.08)',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        overflow: 'hidden',
        flex: 0.47,
    },
    statText: {
        color: '#FFF',
        fontSize: 13,
        marginLeft: 8,
        fontWeight: '500' as any,
    },
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    quantityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 15,
        padding: 4,
    },
    quantityButton: {
        width: 32,
        height: 32,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    quantityText: {
        color: '#FFF',
        fontSize: 16,
        marginHorizontal: 15,
        fontWeight: 'bold' as any,
    },
    heroButtonContainer: {
        flex: 1,
        marginLeft: 20,
        shadowColor: '#FF6B35',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
        elevation: 10,
    },
    addBtn: {
        height: 60,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
    },
    addBtnText: {
        color: '#000',
        fontSize: 18,
        fontWeight: 'bold' as any,
    },
});

export default DetailScreen;
