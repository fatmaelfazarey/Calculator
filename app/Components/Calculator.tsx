import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Display from './Display';
import Keypad from './Keypad';
import { Theme } from '@/Utils/Colors';

const Calculator: React.FC = () => {
    const [currentValue, setCurrentValue] = useState('0');
    const [expression, setExpression] = useState('');
    const [previousValue, setPreviousValue] = useState('');
    const [operator, setOperator] = useState('');
    const [isNewCalculation, setIsNewCalculation] = useState(true);
    const [theme, setTheme] = useState<Theme>('light');


    const toggleTheme = () => {
        setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
    };

    const handleButtonPress = (type: string, value?: string) => {
        switch (type) {
            case 'number':
                handleNumberInput(value!);
                break;
            case 'operator':
                handleOperatorInput(value!);
                break;
            case 'clear':
                handleClear();
                break;
            case 'backspace':
                handleBackspace();
                break;
            case 'percentage':
                handlePercentage();
                break;
            case 'toggleSign':
                handleToggleSign();
                break;
            case 'decimal':
                handleDecimal();
                break;
            case 'calculate':
                handleCalculate();
                break;
        }
    };

    const handleNumberInput = (num: string) => {
        if (isNewCalculation) {
            setCurrentValue(num === '.' ? '0.' : num);
            setIsNewCalculation(false);
        } else {
            // prevent multiple decimal points
            if (num === '.' && currentValue.includes('.')) return;

            // prevent numbers like 0005
            if (num === '0' && currentValue === '0') return;
            if (num !== '.' && currentValue === '0') {
                setCurrentValue(num);
            } else {
                setCurrentValue(currentValue + num);
            }
        }
    };

    const handleOperatorInput = (op: string) => {
        if (currentValue === 'Error') return;

        if (previousValue && operator && !isNewCalculation) {
            // if operator is pressed after calculation, continue with result
            handleCalculate();
        }

        setOperator(op);
        setPreviousValue(currentValue);
        setExpression(`${currentValue} ${op}`);
        setIsNewCalculation(true);
    };

    const handleCalculate = () => {
        if (!previousValue || !operator || currentValue === 'Error') return;

        const num1 = parseFloat(previousValue);
        const num2 = parseFloat(currentValue);

        let result: number;

        try {
            switch (operator) {
                case '+':
                    result = num1 + num2;
                    break;
                case '-':
                    result = num1 - num2;
                    break;
                case '*':
                    result = num1 * num2;
                    break;
                case '/':
                    if (num2 === 0) throw new Error('Division by zero');
                    result = num1 / num2;
                    break;
                case '%':
                    result = num1 % num2;
                    break;
                default:
                    return;
            }

            // format result to avoid long decimal numbers
            setCurrentValue(formatResult(result));
            setExpression(`${previousValue} ${operator} ${currentValue} =`);
            setPreviousValue('');
            setOperator('');
            setIsNewCalculation(true);
        } catch (error) {
            setCurrentValue('Error');
            setPreviousValue('');
            setOperator('');
        }
    };

    const formatResult = (result: number): string => {
        // convert to string and avoid scientific notation
        let resultStr = result.toString();

        // if decimal, limit to 10 decimal places
        if (resultStr.includes('.')) {
            const parts = resultStr.split('.');
            if (parts[1].length > 10) {
                resultStr = result.toFixed(10);
                // remove trailing zeros
                resultStr = resultStr.replace(/\.?0+$/, '');
            }
        }

        // handle very large numbers
        if (resultStr.length > 12) {
            return result.toExponential(8);
        }

        return resultStr;
    };

    const handleClear = () => {
        setOperator('');
        setPreviousValue('');
        setCurrentValue('0');
        setExpression('');
        setIsNewCalculation(true);
    };

    const handleBackspace = () => {
        if (currentValue === 'Error') {
            setCurrentValue('0');
            return;
        }

        if (currentValue.length === 1 || (currentValue.length === 2 && currentValue.startsWith('-'))) {
            setCurrentValue('0');
            setIsNewCalculation(true);
        } else {
            setCurrentValue(currentValue.slice(0, -1));
        }
    };

    const handlePercentage = () => {
        if (currentValue === 'Error') return;

        const value = parseFloat(currentValue);
        setCurrentValue((value / 100).toString());
    };

    const handleToggleSign = () => {
        if (currentValue === 'Error') return;

        if (currentValue.startsWith('-')) {
            setCurrentValue(currentValue.slice(1));
        } else {
            setCurrentValue('-' + currentValue);
        }
    };

    const handleDecimal = () => {
        if (currentValue === 'Error') return;

        if (!currentValue.includes('.')) {
            setCurrentValue(currentValue + '.');
        }
    };

    return (
        <View style={[styles.container, { backgroundColor: theme === 'light' ? '#ffffff' : '#000000' }]}>
            <Display
                expression={expression}
                currentValue={currentValue}
                theme={theme}
                onToggleTheme={toggleTheme}
            />
            <Keypad onButtonPress={handleButtonPress} theme={theme} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-end',
    },
});

export default Calculator;
