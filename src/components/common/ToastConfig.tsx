import React from 'react';
import { View, StyleSheet, Dimensions, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { CustomText } from './index';
import { COLORS, GLOWS } from '../../constants/theme';

const { width } = Dimensions.get('window');

const BaseToast = ({ text1, text2, type }: any) => {
    const isSuccess = type === 'success';
    const iconName = isSuccess ? 'checkmark-circle' : 'alert-circle';
    const accentColor = isSuccess ? '#4CAF50' : '#FF5252';

    const Content = (
        <View style={styles.container}>
            <View style={[styles.indicator, { backgroundColor: accentColor }]} />
            <View style={styles.iconContainer}>
                <Ionicons name={iconName} size={24} color={accentColor} />
            </View>
            <View style={styles.textContainer}>
                <CustomText style={styles.text1}>{text1}</CustomText>
                {text2 && <CustomText style={styles.text2}>{text2}</CustomText>}
            </View>
        </View>
    );

    if (Platform.OS === 'ios') {
        return (
            <BlurView intensity={80} tint="dark" style={styles.blurContainer}>
                {Content}
            </BlurView>
        );
    }

    return (
        <View style={[styles.blurContainer, styles.androidFallback]}>
            {Content}
        </View>
    );
};

export const toastConfig = {
    success: (props: any) => <BaseToast {...props} type="success" />,
    error: (props: any) => <BaseToast {...props} type="error" />,
};

const styles = StyleSheet.create({
    blurContainer: {
        width: width * 0.9,
        borderRadius: 20,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
        marginTop: 10,
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 10 },
                shadowOpacity: 0.3,
                shadowRadius: 20,
            },
            android: {
                elevation: 10,
            },
        }),
    },
    androidFallback: {
        backgroundColor: 'rgba(20, 20, 20, 0.9)',
    },
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
    },
    indicator: {
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: 4,
    },
    iconContainer: {
        marginRight: 12,
    },
    textContainer: {
        flex: 1,
    },
    text1: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold' as any,
        marginBottom: 2,
    },
    text2: {
        color: 'rgba(255, 255, 255, 0.6)',
        fontSize: 13,
    },
});
