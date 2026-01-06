import React from 'react';
import {
    View,
    StyleSheet,
    StatusBar,
    ScrollView,
    ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../../constants';

interface ScreenContainerProps {
    children: React.ReactNode;
    style?: ViewStyle;
    scrollable?: boolean;
    withPadding?: boolean;
}

const ScreenContainer: React.FC<ScreenContainerProps> = ({
    children,
    style,
    scrollable = true,
    withPadding = true,
}) => {
    const content = (
        <View style={[styles.inner, withPadding && styles.padding, style]}>
            {children}
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={COLORS.background} translucent />
            {scrollable ? (
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    {content}
                </ScrollView>
            ) : (
                content
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    scrollContent: {
        flexGrow: 1,
    },
    inner: {
        flex: 1,
    },
    padding: {
        paddingHorizontal: 20,
        paddingTop: 10,
    },
});

export default ScreenContainer;
