import React from 'react';
import { Text as RNText, TextProps, StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY } from '../../constants';

interface CustomTextProps extends TextProps {
    variant?: 'h1' | 'h2' | 'h3' | 'body' | 'caption' | 'small' | 'bold';
    color?: string;
    align?: 'left' | 'center' | 'right';
}

const CustomText: React.FC<CustomTextProps> = ({
    children,
    variant = 'body',
    color = COLORS.text,
    align = 'left',
    style,
    ...props
}) => {
    const getStyle = () => {
        switch (variant) {
            case 'h1':
                return styles.h1;
            case 'h2':
                return styles.h2;
            case 'h3':
                return styles.h3;
            case 'bold':
                return styles.bold;
            case 'caption':
                return styles.caption;
            case 'small':
                return styles.small;
            default:
                return styles.body;
        }
    };

    return (
        <RNText
            style={[getStyle(), { color, textAlign: align }, style]}
            {...props}
        >
            {children}
        </RNText>
    );
};

const styles = StyleSheet.create({
    h1: {
        ...TYPOGRAPHY.h1,
    },
    h2: {
        ...TYPOGRAPHY.h2,
    },
    h3: {
        ...TYPOGRAPHY.h3,
    },
    body: {
        ...TYPOGRAPHY.body,
    },
    bold: {
        fontSize: TYPOGRAPHY.body.fontSize,
        fontWeight: 'bold' as any,
    },
    caption: {
        ...TYPOGRAPHY.caption,
    },
    small: {
        ...TYPOGRAPHY.small,
    },
});

export default CustomText;
