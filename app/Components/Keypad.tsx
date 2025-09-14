import React from 'react';
import { View, StyleSheet } from 'react-native';
import Button from './UI/Button';
import { Theme } from '@/Utils/Colors';

interface KeypadProps {
    onButtonPress: (type: string, value?: string) => void;
    theme?: Theme;
}

const Keypad: React.FC<KeypadProps> = ({ onButtonPress, theme = 'light' }) => {
    return (
        <View style={[styles.keypad, { backgroundColor: theme === 'light' ? '#ffffff' : '#000000' }]}>
            <View style={styles.row}>
                <Button title="C" type="top" onPress={() => onButtonPress('clear')} theme={theme} />
                <Button title="⌫" type="top" onPress={() => onButtonPress('backspace')} theme={theme} />
                <Button title="%" type="top" onPress={() => onButtonPress('percentage')} theme={theme} />
                <Button title="/" type="right" onPress={() => onButtonPress('operator', '/')} theme={theme} />
            </View>

            <View style={styles.row}>
                <Button title="7" type="number" onPress={() => onButtonPress('number', '7')} theme={theme} />
                <Button title="8" type="number" onPress={() => onButtonPress('number', '8')} theme={theme} />
                <Button title="9" type="number" onPress={() => onButtonPress('number', '9')} theme={theme} />
                <Button title="X" type="right" onPress={() => onButtonPress('operator', '*')} theme={theme} />
            </View>

            <View style={styles.row}>
                <Button title="4" type="number" onPress={() => onButtonPress('number', '4')} theme={theme} />
                <Button title="5" type="number" onPress={() => onButtonPress('number', '5')} theme={theme} />
                <Button title="6" type="number" onPress={() => onButtonPress('number', '6')} theme={theme} />
                <Button title="-" type="right" onPress={() => onButtonPress('operator', '-')} theme={theme} />
            </View>

            <View style={styles.row}>
                <Button title="1" type="number" onPress={() => onButtonPress('number', '1')} theme={theme} />
                <Button title="2" type="number" onPress={() => onButtonPress('number', '2')} theme={theme} />
                <Button title="3" type="number" onPress={() => onButtonPress('number', '3')} theme={theme} />
                <Button title="+" type="right" onPress={() => onButtonPress('operator', '+')} theme={theme} />
            </View>

            <View style={styles.row}>
                <Button title="±" type="number" onPress={() => onButtonPress('toggleSign')} theme={theme} />
                <Button title="0" type="number" onPress={() => onButtonPress('number', '0')} theme={theme} />
                <Button title="." type="number" onPress={() => onButtonPress('decimal')} theme={theme} />
                <Button title="=" type="equals" onPress={() => onButtonPress('calculate')} theme={theme} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    keypad: {
        padding: 16,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
});

export default Keypad;