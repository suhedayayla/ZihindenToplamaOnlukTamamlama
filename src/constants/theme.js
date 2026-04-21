import { Platform } from 'react-native';

export const FONT_FAMILY = Platform.select({
    ios: 'Avenir Next',
    android: 'sans-serif-medium',
    default: '"Nunito", "Quicksand", sans-serif',
});

export const COLORS = {
    background: '#FFFFFF',
    windowBg: '#FFFFFF',
    text: '#2D3436',
    textMuted: '#8395A7',
    textSubtle: '#636E72',
    textVeryMuted: '#B2BEC3',
    primary: '#0984E3',
    primaryLight: '#E0F2FE',
    primaryBorder: '#BAE6FD',
    primaryGlow: '#74B9FF',
    success: '#00B894',
    accent: '#E17055',
    wrong: '#D63031',
    wrongBg: '#FFF0F0',
    wrongBorder: '#FF7675',
    tenGreen: '#A7F3D0',
    tenGreenText: '#059669',
    white: '#FFFFFF',
    lineDim: '#DFE6E9',
    lineFaded: '#D1D8DC',
    boxBg: '#EAECEE',
    shadow: '#A3B1C6',
};

export const makeScales = (uiWidth, level) => {
    const BASE = 1.1;
    const lvl = level === 2 ? 0.85 : 1;

    const KEY_SIZE = Math.max(Math.min(uiWidth * 0.20, 85), 44) * BASE * lvl;
    const BOX_SIZE = Math.max(Math.min(uiWidth * 0.15, 60), 35) * BASE * lvl;
    const NUM_FONT = Math.min(uiWidth * 0.15, 70) * BASE * lvl;
    const OP_FONT = Math.min(uiWidth * 0.11, 55) * BASE * lvl;
    const BOX_FONT = Math.min(uiWidth * 0.07, 30) * BASE * lvl;
    const KEY_FONT = Math.min(uiWidth * 0.08, 38) * BASE * lvl;
    const TUTO_FONT = Math.min(uiWidth * 0.04, 20) * BASE;
    const OVL_FONT = Math.min(uiWidth * 0.12, 60) * BASE;
    const OVL_BTN = Math.min(uiWidth * 0.05, 24) * BASE;

    return { KEY_SIZE, BOX_SIZE, NUM_FONT, OP_FONT, BOX_FONT, KEY_FONT, TUTO_FONT, OVL_FONT, OVL_BTN, lvlScale: lvl };
};
