import React from 'react';
import {
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
    ViewStyle,
    TextStyle,
    View,
} from 'react-native';
import { COLORS, SPACING, SHADOWS } from '../../constants';
import CustomText from './CustomText';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

interface ButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'small' | 'medium' | 'large';
    loading?: boolean;
    disabled?: boolean;
    style?: ViewStyle;
    textStyle?: TextStyle;
    icon?: keyof typeof Ionicons.glyphMap;
}

const Button: React.FC<ButtonProps> = ({
    title,
    onPress,
    variant = 'primary',
    size = 'medium',
    loading = false,
    disabled = false,
    style,
    textStyle,
    icon,
}) => {
    const isPrimary = variant === 'primary';

    const handlePress = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress();
    };

    return (
        <TouchableOpacity
            onPress={handlePress}
            disabled={disabled || loading}
            activeOpacity={0.8}
            style={[
                styles.button,
                styles[variant],
                styles[size],
                (disabled || loading) && styles.disabled,
                style,
            ]}
        >
            {loading ? (
                <ActivityIndicator color={isPrimary ? '#000' : COLORS.primary} />
            ) : (
                <View style={styles.content}>
                    {!!icon && (
                        <Ionicons
                            name={icon}
                            size={size === 'small' ? 18 : 22}
                            color={isPrimary ? '#000000' : COLORS.primary}
                            style={styles.icon}
                        />
                    )}
                    <CustomText
                        variant="body"
                        style={[
                            styles.text,
                            isPrimary ? styles.textPrimary : styles.textSecondary,
                            size === 'large' && styles.textLarge,
                            textStyle,
                        ]}
                    >
                        {title}
                    </CustomText>
                </View>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        borderRadius: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    icon: {
        marginRight: 8,
    },
    small: {
        paddingVertical: 10,
        paddingHorizontal: 20,
    },
    medium: {
        paddingVertical: 16,
        paddingHorizontal: 32,
    },
    large: {
        paddingVertical: 20,
        paddingHorizontal: 40,
        width: '100%',
    },
    primary: {
        backgroundColor: COLORS.primary,
        ...SHADOWS.glass,
    },
    secondary: {
        backgroundColor: COLORS.surfaceLight,
    },
    outline: {
        backgroundColor: 'transparent',
        borderWidth: 1.5,
        borderColor: COLORS.primary,
    },
    ghost: {
        backgroundColor: 'transparent',
    },
    text: {
        fontWeight: 'bold' as any,
        textAlign: 'center',
    },
    textPrimary: {
        color: '#000000',
    },
    textSecondary: {
        color: COLORS.primary,
    },
    textLarge: {
        fontSize: 18,
    },
    disabled: {
        opacity: 0.5,
    },
});

export default Button;
