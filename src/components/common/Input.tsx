import React from 'react';
import {
    View,
    TextInput,
    StyleSheet,
    TextInputProps,
    ViewStyle,
    TouchableOpacity,
} from 'react-native';
import { COLORS } from '../../constants';
import CustomText from './CustomText';
import { Ionicons } from '@expo/vector-icons';

interface InputProps extends TextInputProps {
    label?: string;
    error?: string;
    icon?: keyof typeof Ionicons.glyphMap;
    containerStyle?: ViewStyle;
    onIconPress?: () => void;
}

const Input: React.FC<InputProps> = ({
    label,
    error,
    icon,
    containerStyle,
    style,
    onIconPress,
    ...props
}) => {
    return (
        <View style={[styles.container, containerStyle]}>
            {!!label && (
                <CustomText variant="caption" style={styles.label}>
                    {label}
                </CustomText>
            )}
            <View
                style={[
                    styles.inputContainer,
                    !!error && styles.inputError,
                    style,
                ]}
            >
                {!!icon && (
                    <Ionicons
                        name={icon}
                        size={20}
                        color="rgba(255, 255, 255, 0.4)"
                        style={styles.icon}
                    />
                )}
                <TextInput
                    style={styles.input}
                    placeholderTextColor="rgba(255, 255, 255, 0.4)"
                    {...props}
                />
                {!!onIconPress && (
                    <TouchableOpacity onPress={onIconPress}>
                        <Ionicons name="eye-outline" size={20} color="rgba(255, 255, 255, 0.4)" />
                    </TouchableOpacity>
                )}
            </View>
            {!!error && (
                <CustomText variant="small" style={styles.errorText}>
                    {error}
                </CustomText>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    label: {
        color: 'rgba(255, 255, 255, 0.6)',
        marginBottom: 8,
        marginLeft: 4,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1A1A1A',
        borderRadius: 18,
        paddingHorizontal: 16,
        height: 56,
        borderWidth: 1.5,
        borderColor: 'transparent',
    },
    inputError: {
        borderColor: COLORS.error,
    },
    icon: {
        marginRight: 12,
    },
    input: {
        flex: 1,
        color: '#FFFFFF',
        fontSize: 15,
    },
    errorText: {
        color: COLORS.error,
        marginTop: 6,
        marginLeft: 4,
        fontSize: 12,
    },
});

export default Input;
