import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, Theme } from '@/Utils/Colors';
// import Icon from 'react-native-vector-icons/MaterialIcons'; // Make sure to install react-native-vector-icons

interface DisplayProps {
    expression: string;
    currentValue: string;
    theme?: Theme;
    onToggleTheme?: () => void;
}

const Display: React.FC<DisplayProps> = ({
    expression,
    currentValue,
    theme = 'light',
    onToggleTheme
}) => {
    const themeColors = Colors[theme];

    return (
        <View style={[styles.display, { backgroundColor: themeColors.surface }]}>
            {/* Header bar with theme toggle button */}
            <View style={styles.header}>
                {/* <Text style={[styles.title, { color: themeColors.text }]}>Calculator</Text> */}
                <TouchableOpacity
                    onPress={onToggleTheme}
                    style={styles.themeToggle}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                    <Text style={{ fontSize: 24, color: themeColors.primary }}>
                        {theme === 'light' ? '🌙' : '☀️'}
                    </Text>
                </TouchableOpacity>
            </View>

            <Text
                style={[styles.expressionText, { color: themeColors.textSecondary }]}
                numberOfLines={1}
                adjustsFontSizeToFit
            >
                {expression}
            </Text>
            <Text
                style={[styles.valueText, { color: themeColors.text }]}
                numberOfLines={1}
                adjustsFontSizeToFit
            >
                {currentValue}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    display: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'flex-end',
        padding: 24,
        paddingBottom: 32,
    },
    header: {
        position: 'absolute',
        top: 16,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
    },
    themeToggle: {
        padding: 8,
        borderRadius: 20,
    },
    expressionText: {
        fontSize: 24,
        fontWeight: '300',
        marginBottom: 8,
        opacity: 0.7,
    },
    valueText: {
        fontSize: 64,
        fontWeight: '300',
        includeFontPadding: false,
    },
});

export default Display;
