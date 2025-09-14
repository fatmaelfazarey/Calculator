// export const Colors = {
//     light: '#FBFBFB',
//     dark: '#0c263b',
//     btnLight: '#F6F5F2',
//     btnDark: '#09122C',
//     btnRight: '#7743DB',
//     black: '#171617',
//     white: '#fefeff',
//     gray: '#f2f2f4',
// }

// Utils/Colors.ts
export const Colors = {
    light: {
        background: '#ffffff',
        surface: '#f8f9fa',
        primary: '#007AFF',
        secondary: '#6c757d',
        text: '#000000',
        textSecondary: '#6c757d',
        border: '#dee2e6',
        error: '#dc3545',
        success: '#28a745',
        warning: '#ffc107',
        info: '#17a2b8',
    },
    dark: {
        background: '#121212',
        surface: '#1e1e1e',
        primary: '#0A84FF',
        secondary: '#8e8e93',
        text: '#ffffff',
        textSecondary: '#8e8e93',
        border: '#2c2c2e',
        error: '#ff453a',
        success: '#30d158',
        warning: '#ff9f0a',
        info: '#5ac8fa',
    },
};

export type Theme = 'light' | 'dark';