import React from 'react';
import { View, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { COLORS } from '../../constants';
import { CartItem } from '../../utils/types';
import CustomText from '../common/CustomText';
import { Ionicons } from '@expo/vector-icons';

interface CartItemCardProps {
    item: CartItem;
    onUpdateQuantity: (quantity: number) => void;
    onRemove: () => void;
}

const CartItemCard: React.FC<CartItemCardProps> = ({ item, onUpdateQuantity, onRemove }) => {
    return (
        <View style={styles.container}>
            <Image source={{ uri: item.image }} style={styles.image} />

            <View style={styles.content}>
                <View style={styles.header}>
                    <CustomText style={styles.name} numberOfLines={1}>
                        {item.name}
                    </CustomText>
                    <TouchableOpacity onPress={onRemove} style={styles.removeBtn}>
                        <Ionicons name="close-circle-outline" size={24} color="rgba(255, 255, 255, 0.3)" />
                    </TouchableOpacity>
                </View>

                <CustomText style={styles.price}>
                    ${(item.price * item.quantity).toFixed(2)}
                </CustomText>

                <View style={styles.footer}>
                    <View style={styles.quantityContainer}>
                        <TouchableOpacity
                            onPress={() => onUpdateQuantity(Math.max(1, item.quantity - 1))}
                            style={styles.quantityBtn}
                        >
                            <Ionicons name="remove" size={16} color="#FFF" />
                        </TouchableOpacity>
                        <CustomText style={styles.quantityText}>{item.quantity}</CustomText>
                        <TouchableOpacity
                            onPress={() => onUpdateQuantity(item.quantity + 1)}
                            style={styles.quantityBtn}
                        >
                            <Ionicons name="add" size={16} color="#000" />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: 'rgba(255, 255, 255, 0.04)', // Glass base
        borderRadius: 24,
        marginBottom: 16,
        padding: 14,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.12)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 3,
    },
    image: {
        width: 100,
        height: 100,
        borderRadius: 20,
        resizeMode: 'cover',
    },
    content: {
        flex: 1,
        marginLeft: 18,
        justifyContent: 'center',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 6,
    },
    name: {
        fontWeight: '800' as any, // Premium bold
        fontSize: 17,
        color: '#FFF',
        flex: 1,
        marginRight: 8,
    },
    removeBtn: {
        marginTop: -2,
        padding: 4,
    },
    price: {
        color: '#FF6B35',
        fontWeight: '700' as any,
        fontSize: 16,
        marginBottom: 10,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    quantityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
        borderRadius: 14,
        padding: 4,
    },
    quantityBtn: {
        width: 30,
        height: 30,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.12)',
    },
    quantityText: {
        color: '#FFF',
        fontSize: 15,
        marginHorizontal: 14,
        fontWeight: '800' as any,
    },
});

export default CartItemCard;
