import { useState, useEffect } from 'react';

// ============================================
// Theme Utilities
// Custom hook for Dark/Light mode toggle + localStorage
// ============================================

const THEME_KEY = 'shajar-theme';

export const THEMES = {
    light: {
        name: 'light',
        icon: '🌙',
        label: 'Switch to Dark Mode'
    },
    dark: {
        name: 'dark',
        icon: '☀️',
        label: 'Switch to Light Mode'
    }
};

export const useTheme = () => {
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem(THEME_KEY) || 'light';
    });

    useEffect(() => {
        const html = document.documentElement;
        if (theme === 'dark') {
            html.classList.add('dark');
        } else {
            html.classList.remove('dark');
        }
        localStorage.setItem(THEME_KEY, theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    return { theme, toggleTheme, themeConfig: THEMES[theme] };
};
