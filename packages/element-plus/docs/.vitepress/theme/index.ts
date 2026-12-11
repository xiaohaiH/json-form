import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import 'virtual:uno.css';

const theme: Theme = {
    ...DefaultTheme,
};

export default theme;
