import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ImageBackground, Dimensions, KeyboardAvoidingView, Platform } from 'react-native';
import { useAuth } from '../../contexts/AuthContext';
import { ScreenContainer, CustomText, Input, Button } from '../../components/common';
import { COLORS, SHADOWS } from '../../constants';
import Toast from 'react-native-toast-message';
import { BlurView } from 'expo-blur';

const { height } = Dimensions.get('window');

const LoginScreen = ({ navigation }: any) => {
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        if (!email || !password) {
            Toast.show({
                type: 'error',
                text1: 'Error',
                text2: 'Please enter your email and password.',
            });
            return;
        }

        setLoading(true);
        try {
            await login(email, password);
            Toast.show({
                type: 'success',
                text1: 'Welcome Back!',
                text2: 'Login successful.',
            });
        } catch (error: any) {
            Toast.show({
                type: 'error',
                text1: 'Authentication Failed',
                text2: error.message || 'Check your credentials.',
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
                    <ScreenContainer scrollable={false} withPadding={true} style={styles.container}>
                        <View style={styles.header}>
                            <CustomText style={styles.logo}>YASUMI</CustomText>
                            <CustomText style={styles.subtitle}>HOUSE V2</CustomText>
                        </View>

                        <BlurView intensity={30} tint="dark" style={styles.loginCard}>
                            <CustomText variant="h2" style={styles.cardTitle}>Login</CustomText>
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

                            <TouchableOpacity style={styles.forgotPass}>
                                <CustomText style={styles.forgotText}>Forgot Password?</CustomText>
                            </TouchableOpacity>

                            <Button
                                title="Sign In"
                                onPress={handleLogin}
                                loading={loading}
                                size="large"
                                style={styles.loginBtn}
                            />

                            <View style={styles.footer}>
                                <CustomText style={styles.footerText}>New to Yasumi? </CustomText>
                                <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                                    <CustomText style={styles.linkText}>Create Account</CustomText>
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
        marginBottom: height * 0.05,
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
    loginCard: {
        borderRadius: 32,
        padding: 30,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.15)',
        overflow: 'hidden',
        ...SHADOWS.glass,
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
    forgotPass: {
        alignSelf: 'flex-end',
        marginBottom: 24,
    },
    forgotText: {
        color: 'rgba(255, 255, 255, 0.6)',
        fontSize: 14,
    },
    loginBtn: {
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

export default LoginScreen;
