import React from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useCart } from '../../contexts/CartContext';
import { ScreenContainer, CustomText, Button } from '../../components/common';
import { COLORS } from '../../constants';
import CartItemCard from '../../components/cart/CartItemCard';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';

const CartScreen = ({ navigation }: any) => {
    const { items, updateQuantity, removeItem, subtotal, tax, total, clearCart } = useCart();

    if (items.length === 0) {
        return (
            <ScreenContainer style={styles.emptyContainer} withPadding={true}>
                <View style={styles.emptyContent}>
                    <View style={styles.emptyIconContainer}>
                        <Ionicons name="cart-outline" size={80} color="rgba(255, 255, 255, 0.1)" />
                    </View>
                    <CustomText variant="h2" style={styles.emptyTitle}>Your Bag is Empty</CustomText>
                    <CustomText variant="body" style={styles.emptySubtitle}>
                        Looks like you haven't added anything to your bag yet.
                    </CustomText>
                    <Button
                        title="Start Shopping"
                        onPress={() => navigation.navigate('Home')}
                        variant="primary"
                        size="large"
                        style={styles.startBtn}
                    />
                </View>
            </ScreenContainer>
        );
    }

    return (
        <ScreenContainer withPadding={false} style={styles.container} scrollable={false}>
            <View style={styles.header}>
                <CustomText variant="h1" style={styles.title}>Your Bag</CustomText>
                <TouchableOpacity onPress={clearCart}>
                    <CustomText style={styles.clearText}>Clear All</CustomText>
                </TouchableOpacity>
            </View>

            <FlatList
                data={items}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <CartItemCard
                        item={item}
                        onUpdateQuantity={(q) => updateQuantity(item.id, q)}
                        onRemove={() => removeItem(item.id)}
                    />
                )}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />

            <BlurView intensity={90} tint="dark" style={styles.summaryCard}>
                <View style={styles.summaryRow}>
                    <CustomText style={styles.summaryLabel}>Subtotal</CustomText>
                    <CustomText style={styles.summaryValue}>${subtotal.toFixed(2)}</CustomText>
                </View>
                <View style={styles.summaryRow}>
                    <CustomText style={styles.summaryLabel}>Tax (8.25%)</CustomText>
                    <CustomText style={styles.summaryValue}>${tax.toFixed(2)}</CustomText>
                </View>
                <View style={styles.divider} />
                <View style={[styles.summaryRow, styles.totalRow]}>
                    <CustomText style={styles.totalLabel}>Total</CustomText>
                    <CustomText style={styles.totalValue}>${total.toFixed(2)}</CustomText>
                </View>
                <Button
                    title="Checkout"
                    onPress={() => navigation.navigate('Checkout')}
                    variant="primary"
                    size="large"
                    style={styles.checkoutBtn}
                    icon="arrow-forward"
                />
            </BlurView>
        </ScreenContainer>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        paddingHorizontal: 20,
        paddingTop: 20,
        marginBottom: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold' as any,
        color: '#FFF',
    },
    clearText: {
        color: '#FF6B35',
        fontWeight: 'bold' as any,
        marginBottom: 6,
    },
    listContent: {
        paddingHorizontal: 20,
        paddingBottom: 300, // Increased to ensure visibility above summary card
    },
    summaryCard: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 24,
        paddingBottom: 40,
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
        borderWidth: 1.5,
        borderColor: 'rgba(255,255,255,0.2)',
        backgroundColor: 'rgba(10, 10, 10, 0.85)', // Darker background for better contrast
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -10 },
        shadowOpacity: 0.5,
        shadowRadius: 20,
        elevation: 20,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    summaryLabel: {
        color: 'rgba(255, 255, 255, 0.8)', // Brighter label
        fontSize: 15,
    },
    summaryValue: {
        color: '#FFF',
        fontWeight: 'bold' as any,
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(255,255,255,0.1)',
        marginVertical: 16,
    },
    totalRow: {
        marginBottom: 24,
    },
    totalLabel: {
        fontSize: 26,
        fontWeight: '800' as any, // Heavier weight
        color: '#FFF',
    },
    totalValue: {
        fontSize: 26,
        color: '#FF6B35',
        fontWeight: '900' as any, // Heavier weight
    },
    checkoutBtn: {
        borderRadius: 20,
    },
    emptyContainer: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyContent: {
        alignItems: 'center',
        width: '100%',
    },
    emptyIconContainer: {
        width: 150,
        height: 150,
        borderRadius: 75,
        backgroundColor: '#1A1A1A',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    emptyTitle: {
        marginBottom: 8,
        color: '#FFF',
        fontSize: 24,
        fontWeight: 'bold' as any,
    },
    emptySubtitle: {
        color: 'rgba(255, 255, 255, 0.6)',
        textAlign: 'center',
        marginBottom: 32,
        paddingHorizontal: 40,
    },
    startBtn: {
        width: '80%',
    },
});

export default CartScreen;
