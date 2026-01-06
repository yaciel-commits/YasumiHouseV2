export const COLORS = {
    background: '#000000',
    surface: '#0A0A0A',
    surfaceLight: '#1A1A1A',
    primary: '#FF6B35', // Premium Orange from reference
    secondary: '#FFB800',
    text: '#FFFFFF',
    textSecondary: 'rgba(255, 255, 255, 0.6)',
    textTertiary: 'rgba(255, 255, 255, 0.4)',
    error: '#FF5252',
    success: '#4CAF50',
    divider: 'rgba(255, 255, 255, 0.1)',
    glass: 'rgba(255, 255, 255, 0.08)',
    glassBorder: 'rgba(255, 255, 255, 0.25)',
    glassDark: 'rgba(0, 0, 0, 0.6)',
    glassDeep: 'rgba(20, 20, 20, 0.4)', // Ficha de contraste
    white: '#FFFFFF',
    black: '#000000',
};

export const GLOWS = {
    primary: {
        shadowColor: '#FF6B35',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 10,
        elevation: 8,
    },
    white: {
        shadowColor: '#FFFFFF',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.2,
        shadowRadius: 10,
    }
};

export const SPACING = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
};

export const TYPOGRAPHY = {
    // Legacy support to fix crashes
    size: {
        xs: 10,
        sm: 12,
        md: 16,
        lg: 20,
        xl: 24,
        xxl: 32,
        title: 40,
    },
    weight: {
        normal: 'normal' as any,
        bold: 'bold' as any,
    },
    h1: {
        fontSize: 32,
        fontWeight: 'bold' as any,
    },
    h2: {
        fontSize: 24,
        fontWeight: 'bold' as any,
    },
    h3: {
        fontSize: 20,
        fontWeight: 'bold' as any,
    },
    body: {
        fontSize: 16,
        fontWeight: 'normal' as any,
    },
    caption: {
        fontSize: 14,
        fontWeight: 'normal' as any,
    },
    small: {
        fontSize: 12,
        fontWeight: 'normal' as any,
    },
};

export const SHADOWS = {
    light: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    medium: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 5,
    },
    glass: {
        shadowColor: 'rgba(255, 107, 53, 0.2)', // Subtle orange glow
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.5,
        shadowRadius: 15,
        elevation: 10,
    }
};

export default {
    colors: COLORS,
    spacing: SPACING,
    typography: TYPOGRAPHY,
    shadows: SHADOWS,
};
