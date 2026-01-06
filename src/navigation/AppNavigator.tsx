import React from 'react';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { useAuth } from '../contexts/AuthContext';
import AuthStack from './AuthStack';
import MainStack from './MainStack';
import { LoadingSpinner } from '../components/common';

const AppNavigator = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return <LoadingSpinner overlay />;
    }

    const theme = {
        ...DarkTheme,
        colors: {
            ...DarkTheme.colors,
            background: '#000000',
        },
    };

    return (
        <NavigationContainer theme={theme}>
            {user ? <MainStack /> : <AuthStack />}
        </NavigationContainer>
    );
};

export default AppNavigator;
