import React, { useState } from 'react';
import { View, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { useCart } from '../../contexts/CartContext';
import { ScreenContainer, CustomText, Input, Button } from '../../components/common';
import { COLORS } from '../../constants';
import Toast from 'react-native-toast-message';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';

const CheckoutScreen = ({ navigation }: any) => {
    const { total, clearCart } = useCart();
    const [address, setAddress] = useState('');
    const [phone, setPhone] = useState('');
    const [loading, setLoading] = useState(false);

    const handlePlaceOrder = () => {
        if (!address || !phone) {
            Toast.show({
                type: 'error',
                text1: 'Missing Information',
                text2: 'Please fill in your address and phone number.',
            });
            return;
        }

        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            Alert.alert(
                "Order Placed! 🎉",
                "Your delicious meal is on its way. Thank you for choosing Yasumi House!",
                [{
                    text: "Great!", onPress: () => {
                        clearCart();
                        navigation.popToTop();
                    }
                }]
            );
        }, 2000);
    };

    return (
        <ScreenContainer withPadding={false} style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <Ionicons name="chevron-back" size={24} color="#FFF" />
                </TouchableOpacity>
                <CustomText variant="h1" style={styles.title}>Review & Checkout</CustomText>
            </View>

            <View style={styles.content}>
                <CustomText variant="h3" style={styles.sectionTitle}>Delivery Information</CustomText>
                <Input
                    label="Delivery Address"
                    placeholder="Street, City, Zip Code"
                    value={address}
                    onChangeText={setAddress}
                    icon="location-outline"
                    containerStyle={styles.input}
                />
                <Input
                    label="Phone Number"
                    placeholder="(000) 000-0000"
                    value={phone}
                    onChangeText={setPhone}
                    icon="call-outline"
                    keyboardType="phone-pad"
                    containerStyle={styles.input}
                />

                <View style={styles.paymentSection}>
                    <CustomText variant="h3" style={styles.sectionTitle}>Payment Method</CustomText>
                    <View style={styles.paymentCard}>
                        <Ionicons name="card-outline" size={24} color="#FF6B35" />
                        <CustomText style={styles.paymentText}>Cash on Delivery</CustomText>
                        <Ionicons name="checkmark-circle" size={24} color="#FF6B35" style={styles.check} />
                    </View>
                </View>
            </View>

            <BlurView intensity={90} tint="dark" style={styles.footer}>
                <View style={styles.totalRow}>
                    <CustomText style={styles.totalLabel}>Amount to pay</CustomText>
                    <CustomText variant="h1" style={styles.totalValue}>${total.toFixed(2)}</CustomText>
                </View>
                <Button
                    title="Pay and Confirm Order"
                    onPress={handlePlaceOrder}
                    loading={loading}
                    variant="primary"
                    size="large"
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
        paddingHorizontal: 20,
        paddingTop: 20,
        marginBottom: 30,
    },
    backBtn: {
        marginBottom: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold' as any,
        color: '#FFF',
    },
    content: {
        paddingHorizontal: 20,
    },
    sectionTitle: {
        marginBottom: 16,
        fontSize: 18,
        fontWeight: 'bold' as any,
        color: '#FFF',
    },
    input: {
        marginBottom: 20,
    },
    paymentSection: {
        marginTop: 20,
    },
    paymentCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1A1A1A',
        padding: 20,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#FF6B35',
    },
    paymentText: {
        flex: 1,
        marginLeft: 12,
        fontWeight: 'bold' as any,
        color: '#FFF',
    },
    check: {
        marginLeft: 'auto',
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 24,
        paddingBottom: 40,
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.15)',
        overflow: 'hidden',
    },
    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    totalLabel: {
        color: 'rgba(255, 255, 255, 0.6)',
    },
    totalValue: {
        color: '#FFF',
        fontSize: 32,
        fontWeight: 'bold' as any,
    },
});

export default CheckoutScreen;
