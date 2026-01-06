import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ImageBackground, Dimensions, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useAuth } from '../../contexts/AuthContext';
import { ScreenContainer, CustomText, Input, Button } from '../../components/common';
import { COLORS, SHADOWS } from '../../constants';
import Toast from 'react-native-toast-message';
import { BlurView } from 'expo-blur';

const { height } = Dimensions.get('window');

const RegisterScreen = ({ navigation }: any) => {
    const { register } = useAuth();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleRegister = async () => {
        if (!name || !email || !password || !confirmPassword) {
            Toast.show({
                type: 'error',
                text1: 'Error',
                text2: 'Please fill in all fields.',
            });
            return;
        }

        if (password !== confirmPassword) {
            Toast.show({
                type: 'error',
                text1: 'Error',
                text2: 'Passwords do not match.',
            });
            return;
        }

        setLoading(true);
        try {
            await register(email, password, name);
            Toast.show({
                type: 'success',
                text1: 'Welcome!',
                text2: 'Account created successfully.',
            });
        } catch (error: any) {
            Toast.show({
                type: 'error',
                text1: 'Registration Failed',
                text2: error.message || 'Unable to create account.',
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <ImageBackground
            source={{ uri: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=2070&auto=format&fit=crop' }}
            style={styles.background}
        >
            <View style={styles.overlay}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={{ flex: 1 }}
                >
                    <ScreenContainer scrollable={true} withPadding={true} style={styles.container}>
                        <View style={styles.header}>
                            <CustomText style={styles.logo}>YASUMI</CustomText>
                            <CustomText style={styles.subtitle}>HOUSE V2</CustomText>
                        </View>

                        <BlurView intensity={30} tint="dark" style={styles.card}>
                            <CustomText variant="h2" style={styles.cardTitle}>Create Account</CustomText>
                            <Input
                                label="Full Name"
                                placeholder="John Doe"
                                value={name}
                                onChangeText={setName}
                                icon="person-outline"
                                containerStyle={styles.input}
                            />
                            <Input
                                label="Email Address"
                                placeholder="name@example.com"
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                autoCapitalize="none"
                                icon="mail-outline"
                                containerStyle={styles.input}
                            />
                            <Input
                                label="Password"
                                placeholder="••••••••"
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry
                                icon="lock-closed-outline"
                                containerStyle={styles.input}
                            />
                            <Input
                                label="Confirm Password"
                                placeholder="••••••••"
                                value={confirmPassword}
                                onChangeText={setConfirmPassword}
                                secureTextEntry
                                icon="lock-closed-outline"
                                containerStyle={styles.input}
                            />

                            <Button
                                title="Create Account"
                                onPress={handleRegister}
                                loading={loading}
                                size="large"
                                style={styles.registerBtn}
                            />

                            <View style={styles.footer}>
                                <CustomText style={styles.footerText}>Already have an account? </CustomText>
                                <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                                    <CustomText style={styles.linkText}>Sign In</CustomText>
                                </TouchableOpacity>
                            </View>
                        </BlurView>
                    </ScreenContainer>
                </KeyboardAvoidingView>
            </View>
        </ImageBackground>
    );
};

const styles = StyleSheet.create({
    background: {
        flex: 1,
        width: '100%',
        height: '100%',
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.6)',
    },
    container: {
        justifyContent: 'center',
        backgroundColor: 'transparent',
    },
    header: {
        alignItems: 'center',
        marginBottom: height * 0.03,
        marginTop: height * 0.05,
    },
    logo: {
        letterSpacing: 8,
        fontSize: 40,
        color: '#FF6B35',
        fontWeight: 'bold' as any,
    },
    subtitle: {
        color: '#FFF',
        letterSpacing: 4,
        fontSize: 12,
        marginTop: 4,
    },
    card: {
        borderRadius: 32,
        padding: 30,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.15)',
        overflow: 'hidden',
        ...SHADOWS.glass,
        marginBottom: 40,
    },
    cardTitle: {
        marginBottom: 24,
        textAlign: 'center',
        color: '#FFF',
        fontSize: 24,
        fontWeight: 'bold' as any,
    },
    input: {
        marginBottom: 16,
    },
    registerBtn: {
        marginTop: 10,
        marginBottom: 24,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
    },
    footerText: {
        color: 'rgba(255, 255, 255, 0.6)',
    },
    linkText: {
        color: '#FF6B35',
        fontWeight: 'bold' as any,
    },
});

export default RegisterScreen;
