import React from 'react';
import { View, StyleSheet, ViewStyle, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { COLORS, SHADOWS } from '../../constants';

interface CardProps {
    children: React.ReactNode;
    style?: ViewStyle;
    variant?: 'elevated' | 'flat' | 'outline' | 'glass';
}

const Card: React.FC<CardProps> = ({ children, style, variant = 'glass' }) => {
    const isGlass = variant === 'glass';

    if (isGlass) {
        return (
            <View style={[styles.glassWrapper, style]}>
                <BlurView intensity={60} tint="dark" style={styles.blur}>
                    {children}
                </BlurView>
            </View>
        );
    }

    return (
        <View style={[styles.card, styles[variant], style]}>
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    glassWrapper: {
        borderRadius: 24,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)', // More visible border
        backgroundColor: 'rgba(255, 255, 255, 0.05)', // Subtle base for glass
        ...SHADOWS.glass,
    },
    blur: {
        padding: 16,
        backgroundColor: 'rgba(0, 0, 0, 0.1)', // Help contrast if blur is weak
    },
    card: {
        backgroundColor: COLORS.surface,
        borderRadius: 20,
        padding: 16,
    },
    elevated: {
        ...SHADOWS.medium,
    },
    flat: {
        borderWidth: 0,
    },
    outline: {
        borderWidth: 1,
        borderColor: COLORS.divider,
        backgroundColor: 'transparent',
    },
    glass: {
        // Handled by glassWrapper
    },
});

export default Card;
