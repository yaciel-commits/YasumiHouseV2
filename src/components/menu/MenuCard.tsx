import React from 'react';
import {
    View,
    StyleSheet,
    Image,
    TouchableOpacity,
    Dimensions,
    Platform,
} from 'react-native';
import { COLORS, SHADOWS, GLOWS } from '../../constants/theme';
import { MenuItem } from '../../utils/types';
import CustomText from '../common/CustomText';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { useTranslation } from 'react-i18next';
import Animated, { FadeInDown } from 'react-native-reanimated';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.44;

interface MenuCardProps {
    item: MenuItem;
    onPress: () => void;
}

const MenuCard: React.FC<MenuCardProps> = ({ item, onPress }) => {
    const { t } = useTranslation();
    return (
        <Animated.View entering={FadeInDown.duration(400).delay(100)}>
            <TouchableOpacity
                onPress={onPress}
                activeOpacity={0.9}
                style={styles.container}
            >
                <View style={styles.imageContainer}>
                    <Animated.Image
                        source={{ uri: item.image }}
                        style={styles.image}
                        {...({ sharedTransitionTag: `item-image-${item.id}` } as any)}
                    />
                    {Platform.OS === 'ios' ? (
                        <BlurView intensity={80} tint="dark" style={styles.priceTag}>
                            <CustomText style={styles.priceText}>
                                ${item.price.toFixed(2)}
                            </CustomText>
                        </BlurView>
                    ) : (
                        <View style={[styles.priceTag, { backgroundColor: 'rgba(0,0,0,0.7)' }]}>
                            <CustomText style={styles.priceText}>
                                ${item.price.toFixed(2)}
                            </CustomText>
                        </View>
                    )}
                </View>

                <View style={styles.content}>
                    <CustomText style={styles.name} numberOfLines={1}>
                        {item.name}
                    </CustomText>
                    <View style={styles.footer}>
                        {Platform.OS === 'ios' ? (
                            <BlurView intensity={40} tint="light" style={styles.categoryBadge}>
                                <CustomText style={styles.categoryText}>{t(`categories.${item.category}`)}</CustomText>
                            </BlurView>
                        ) : (
                            <View style={[styles.categoryBadge, { backgroundColor: 'rgba(255, 255, 255, 0.15)' }]}>
                                <CustomText style={styles.categoryText}>{t(`categories.${item.category}`)}</CustomText>
                            </View>
                        )}
                        <View style={[styles.addButton, GLOWS.primary]}>
                            <Ionicons name="add" size={18} color="#000" />
                        </View>
                    </View>
                </View>
            </TouchableOpacity>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: CARD_WIDTH,
        backgroundColor: 'rgba(26, 26, 26, 0.8)',
        borderRadius: 28,
        marginBottom: 20,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        ...SHADOWS.medium,
    },
    imageContainer: {
        width: '100%',
        height: 140,
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
        opacity: 0.85, // Slightly dim image to help overlays pop
    },
    priceTag: {
        position: 'absolute',
        top: 12,
        right: 12,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
        overflow: 'hidden',
    },
    priceText: {
        color: '#FF6B35',
        fontSize: 12,
        fontWeight: 'bold' as any,
    },
    content: {
        padding: 12,
    },
    name: {
        fontWeight: 'bold' as any,
        fontSize: 14,
        color: '#FFF',
        marginBottom: 8,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    categoryBadge: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 10,
        overflow: 'hidden',
    },
    categoryText: {
        color: 'rgba(255, 255, 255, 0.8)',
        fontSize: 11,
        fontWeight: '600' as any,
    },
    addButton: {
        backgroundColor: '#FF6B35',
        borderRadius: 10,
        padding: 6,
    },
});

export default MenuCard;
