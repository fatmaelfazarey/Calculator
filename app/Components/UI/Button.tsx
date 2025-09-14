import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { Colors, Theme } from '@/Utils/Colors';

interface ButtonProps {
    title: string;
    type: 'top' | 'right' | 'number' | 'equals';
    onPress: () => void;
    theme?: Theme;
    style?: ViewStyle;
}

const Button: React.FC<ButtonProps> = ({ title, type, onPress, theme = 'light', style }) => {
    const themeColors = Colors[theme];

    const getButtonStyle = (): ViewStyle => {
        switch (type) {
            case 'top':
                return { backgroundColor: theme === 'light' ? '#d1d1d6' : '#3a3a3c' };
            case 'right':
                return { backgroundColor: themeColors.primary };
            case 'equals':
                return { backgroundColor: themeColors.success };
            case 'number':
            default:
                return { backgroundColor: theme === 'light' ? '#f2f2f7' : '#2c2c2e' };
        }
    };

    const getTextStyle = (): TextStyle => {
        switch (type) {
            case 'top':
                return { color: themeColors.text };
            case 'right':
            case 'equals':
                return { color: '#ffffff' };
            case 'number':
            default:
                return { color: themeColors.text };
        }
    };

    return (
        <TouchableOpacity
            onPress={onPress}
            style={[styles.button, getButtonStyle(), style]}
            activeOpacity={0.7}
        >
            <Text style={[styles.buttonText, getTextStyle()]}>{title}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        width: 70,
        height: 70,
        borderRadius: 35,
        alignItems: 'center',
        justifyContent: 'center',
        margin: 8,
    },
    buttonText: {
        fontSize: 30,
        fontWeight: '500',
    },
});

export default Button;